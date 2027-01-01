import { NextRequest, NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_MAX_AGE_SECONDS,
  createAdminSessionToken,
} from '../../../../lib/admin-auth';
import { createRateLimiter, getClientKey } from '../../../../lib/rate-limit';

// Brute-force guard: 10 login attempts per 10 minutes per client.
const loginLimiter = createRateLimiter(10, 10 * 60 * 1000);

export async function POST(request: NextRequest) {
  const limit = loginLimiter.check(getClientKey(request));
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many login attempts. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    );
  }

  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    return NextResponse.json(
      { error: 'Admin access is not configured. Set ADMIN_PASSWORD in .env.local.' },
      { status: 503 }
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

  const { password } = (body ?? {}) as Record<string, unknown>;
  if (typeof password !== 'string' || !password) {
    return NextResponse.json(
      { error: 'Please provide a password' },
      { status: 400 }
    );
  }

  // Constant-time comparison; the length check only avoids a throwing API.
  const expected = Buffer.from(adminPassword, 'utf8');
  const received = Buffer.from(password, 'utf8');
  const passwordMatches =
    received.length === expected.length && timingSafeEqual(received, expected);

  if (!passwordMatches) {
    return NextResponse.json({ error: 'Incorrect password' }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(
    ADMIN_SESSION_COOKIE,
    createAdminSessionToken(adminPassword),
    {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: ADMIN_SESSION_MAX_AGE_SECONDS,
    }
  );
  return response;
}