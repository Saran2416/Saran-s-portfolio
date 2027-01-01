import { NextRequest, NextResponse } from 'next/server';
import nodemailer, { type Transporter } from 'nodemailer';
import {
  ADMIN_SESSION_COOKIE,
  isAdminConfigured,
  isValidAdminSession,
} from '../../../lib/admin-auth';
import connectDB from '../../../lib/mongodb';
import {
  addFallbackContact,
  getFallbackContacts,
  type ContactPayload,
} from '../../../lib/fallback-store';
import Contact from '../../../lib/models/Contact';
import { createRateLimiter, getClientKey } from '../../../lib/rate-limit';
import { EMAIL_REGEX } from '../../../lib/validation';

// Spam guard: 5 submissions per 10 minutes per client. Per-instance state —
// see lib/rate-limit.ts for the caveat and the upgrade path.
const submitLimiter = createRateLimiter(5, 10 * 60 * 1000);

// Transporters pool SMTP connections and are meant to be reused, so one is
// built per configuration and kept. The fingerprint rebuilds it if the email
// environment ever changes within a process lifetime.
let cachedTransporter: { key: string; instance: Transporter } | null = null;

const getTransporter = (
  host: string,
  port: number,
  user: string,
  pass: string
): Transporter => {
  const key = `${host}:${port}:${user}:${pass}`;
  if (!cachedTransporter || cachedTransporter.key !== key) {
    cachedTransporter = {
      key,
      instance: nodemailer.createTransport({
        host,
        port,
        secure: port === 465, // true for 465, false for other ports
        auth: { user, pass },
      }),
    };
  }
  return cachedTransporter.instance;
};

/** Escape user input before interpolating it into the notification email's HTML. */
const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const sendNotificationEmail = async (payload: ContactPayload) => {
  const {
    EMAIL_HOST,
    EMAIL_PORT,
    EMAIL_USER,
    EMAIL_PASS,
    EMAIL_TO,
    EMAIL_FROM,
  } = process.env;

  if (!EMAIL_HOST || !EMAIL_PORT || !EMAIL_USER || !EMAIL_PASS || !EMAIL_TO) {
    console.warn('Email config is missing; skipping notification email.');
    return;
  }

  const transporter = getTransporter(
    EMAIL_HOST,
    Number(EMAIL_PORT),
    EMAIL_USER,
    EMAIL_PASS
  );

  const mailOptions = {
    from: EMAIL_FROM || EMAIL_USER,
    to: EMAIL_TO,
    subject: `New message from ${payload.name} via portfolio contact form`,
    html: `
      <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
      <p><strong>Email:</strong> <a href="mailto:${escapeHtml(payload.email)}">${escapeHtml(payload.email)}</a></p>
      <p><strong>Submitted:</strong> ${escapeHtml(payload.createdAt)}</p>
      <hr />
      <p><strong>Message:</strong></p>
      <p style="white-space: pre-wrap">${escapeHtml(payload.message)}</p>
    `,
  };

  await transporter.sendMail(mailOptions);
};

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254; // RFC 5321 path limit
const MAX_MESSAGE_LENGTH = 5000;

export async function POST(request: NextRequest) {
  const limit = submitLimiter.check(getClientKey(request));
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many submissions. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }

  const { name, email, message } = (body ?? {}) as Record<string, unknown>;

  // Validation
  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof message !== 'string' ||
    !name ||
    !email ||
    !message
  ) {
    return NextResponse.json(
      { error: 'Please provide all required fields' },
      { status: 400 }
    );
  }

  const trimmedName = name.trim();
  const trimmedMessage = message.trim();

  if (trimmedName.length < 2) {
    return NextResponse.json(
      { error: 'Name must be at least 2 characters' },
      { status: 400 }
    );
  }

  if (trimmedMessage.length < 10) {
    return NextResponse.json(
      { error: 'Message must be at least 10 characters' },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email.toLowerCase())) {
    return NextResponse.json(
      { error: 'Please provide a valid email' },
      { status: 400 }
    );
  }

  if (trimmedName.length > MAX_NAME_LENGTH) {
    return NextResponse.json(
      { error: `Name must be at most ${MAX_NAME_LENGTH} characters` },
      { status: 400 }
    );
  }

  if (email.length > MAX_EMAIL_LENGTH) {
    return NextResponse.json(
      { error: `Email must be at most ${MAX_EMAIL_LENGTH} characters` },
      { status: 400 }
    );
  }

  if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json(
      { error: `Message must be at most ${MAX_MESSAGE_LENGTH} characters` },
      { status: 400 }
    );
  }

  const contactPayload = {
    name: trimmedName,
    email: email.trim().toLowerCase(),
    message: trimmedMessage,
    createdAt: new Date().toISOString(),
  };

  // A failing notification email must not fail the submission, and must not
  // cause it to be stored twice: log and move on.
  const notifySafely = async () => {
    try {
      await sendNotificationEmail(contactPayload);
    } catch (emailError) {
      console.error('Contact notification email failed:', emailError);
    }
  };

  if (!process.env.MONGODB_URI) {
    // Fallback storage when MongoDB isn't configured
    addFallbackContact(contactPayload);

    await notifySafely();

    return NextResponse.json(
      {
        message: 'Message received (stored locally).',
        warning: 'MongoDB is not configured; messages are stored in-memory.',
        data: contactPayload,
      },
      { status: 200 }
    );
  }

  try {
    await connectDB();

    // Create contact
    const contact = await Contact.create(contactPayload);

    // Send notification email (if configured)
    await notifySafely();

    return NextResponse.json(
      {
        message: 'Message sent successfully!',
        data: contact,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Contact form error:', error);

    // Store in fallback buffer so submissions aren't lost
    addFallbackContact(contactPayload);

    // Send notification email even if Mongo fails
    await notifySafely();

    return NextResponse.json(
      {
        message: 'Message received (stored locally).',
        warning: 'Could not connect to MongoDB; saved locally for now.',
        data: contactPayload,
      },
      { status: 200 }
    );
  }
}


export async function GET(request: NextRequest) {
  // Contact submissions are private: only an authenticated admin may list
  // them. Unconfigured means the admin surface is disabled, not open.
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: 'Admin access is not configured. Set ADMIN_PASSWORD in .env.local.' },
      { status: 503 }
    );
  }

  if (!isValidAdminSession(request.cookies.get(ADMIN_SESSION_COOKIE)?.value)) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  if (!process.env.MONGODB_URI) {
    console.warn('MONGODB_URI is not configured. Returning empty list.');
    return NextResponse.json(
      { data: [], warning: 'MONGODB_URI is not configured' },
      { status: 200 }
    );
  }

  try {
    await connectDB();
    const contacts = await Contact.find().sort({ createdAt: -1 });

    return NextResponse.json(
      {
        data: contacts,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Fetch contacts error:', error);
    return NextResponse.json(
      {
        data: getFallbackContacts(),
        warning: 'Could not fetch contacts from MongoDB. Using local cache.',
      },
      { status: 200 }
    );
  }
}
