import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { createAdminSessionToken } from '../../../lib/admin-auth';

// Mock state is hoisted so the vi.mock factories below can reference it.
const mocks = vi.hoisted(() => ({
  connectDB: vi.fn(),
  create: vi.fn(),
  find: vi.fn(),
  sendMail: vi.fn(),
}));

vi.mock('../../../lib/mongodb', () => ({ default: mocks.connectDB }));
vi.mock('../../../lib/models/Contact', () => ({
  default: { create: mocks.create, find: mocks.find },
}));
vi.mock('nodemailer', () => ({
  default: {
    createTransport: vi.fn(() => ({ sendMail: mocks.sendMail })),
  },
}));

const VALID_CONTACT = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  message: 'Hello there, this is a test message.',
};

const CREATED_DOC = { _id: 'doc1', ...VALID_CONTACT, createdAt: '2026-01-01T00:00:00.000Z' };

const ADMIN_PASSWORD = 'test-admin-password';

/** A GET request carrying a valid admin session cookie. */
function authedGetRequest(): NextRequest {
  return new NextRequest('http://localhost/api/contact', {
    headers: { cookie: `admin_session=${createAdminSessionToken(ADMIN_PASSWORD)}` },
  });
}

function postRequest(body: unknown): NextRequest {
  return new NextRequest('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

/**
 * The route module keeps per-instance state (the in-memory fallback buffer),
 * so each test loads a freshly evaluated copy.
 */
async function loadRoute() {
  vi.resetModules();
  return import('./route');
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv('MONGODB_URI', 'mongodb://127.0.0.1:27017/portfolio-test');

  mocks.connectDB.mockResolvedValue(undefined);
  mocks.create.mockResolvedValue(CREATED_DOC);
  mocks.find.mockImplementation(() => ({
    sort: vi.fn().mockResolvedValue([{ _id: 'm1' }]),
  }));
  mocks.sendMail.mockResolvedValue({ messageId: 'test-message-id' });

  // The route logs warnings/errors on fallback paths; keep test output clean.
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe('POST /api/contact — validation', () => {
  it('rejects a payload missing required fields', async () => {
    const { POST } = await loadRoute();
    const res = await POST(postRequest({}));

    expect(res.status).toBe(400);
    await expect(res.json()).resolves.toEqual({ error: 'Please provide all required fields' });
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it('rejects a name shorter than 2 characters', async () => {
    const { POST } = await loadRoute();
    const res = await POST(postRequest({ ...VALID_CONTACT, name: 'A' }));

    expect(res.status).toBe(400);
    await expect(res.json()).resolves.toEqual({ error: 'Name must be at least 2 characters' });
  });

  it('rejects a message shorter than 10 characters', async () => {
    const { POST } = await loadRoute();
    const res = await POST(postRequest({ ...VALID_CONTACT, message: 'short' }));

    expect(res.status).toBe(400);
    await expect(res.json()).resolves.toEqual({ error: 'Message must be at least 10 characters' });
  });

  it('rejects an invalid email', async () => {
    const { POST } = await loadRoute();
    const res = await POST(postRequest({ ...VALID_CONTACT, email: 'not-an-email' }));

    expect(res.status).toBe(400);
    await expect(res.json()).resolves.toEqual({ error: 'Please provide a valid email' });
  });

  it('trims and lowercases accepted values before saving', async () => {
    const { POST } = await loadRoute();
    const res = await POST(
      postRequest({
        name: '  Ada Lovelace  ',
        email: 'ADA@Example.COM',
        message: `  ${VALID_CONTACT.message}  `,
      })
    );

    expect(res.status).toBe(201);
    expect(mocks.create).toHaveBeenCalledTimes(1);
    const saved = mocks.create.mock.calls[0][0];
    expect(saved).toMatchObject({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      message: VALID_CONTACT.message,
    });
    expect(saved.createdAt).toMatch(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/
    );
  });
});

describe('POST /api/contact — malformed input', () => {
  function rawPost(body: string): NextRequest {
    return new NextRequest('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    });
  }

  it('rejects a malformed JSON body with 400 instead of crashing', async () => {
    const { POST } = await loadRoute();
    const res = await POST(rawPost('{not valid json'));

    expect(res.status).toBe(400);
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it('rejects non-string fields with 400 instead of crashing', async () => {
    const { POST } = await loadRoute();
    const res = await POST(
      postRequest({
        name: 12345,
        email: 'ada@example.com',
        message: 'Hello there, this is a test message.',
      })
    );

    expect(res.status).toBe(400);
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it('rejects a null body with 400', async () => {
    const { POST } = await loadRoute();
    const res = await POST(rawPost('null'));

    expect(res.status).toBe(400);
  });

  it('rejects an oversized name with 400', async () => {
    const { POST } = await loadRoute();
    const res = await POST(postRequest({ ...VALID_CONTACT, name: 'a'.repeat(101) }));

    expect(res.status).toBe(400);
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it('rejects an oversized message with 400', async () => {
    const { POST } = await loadRoute();
    const res = await POST(postRequest({ ...VALID_CONTACT, message: 'a'.repeat(5001) }));

    expect(res.status).toBe(400);
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it('rejects an oversized email with 400', async () => {
    const { POST } = await loadRoute();
    // Syntactically valid, but longer than the 254-character limit.
    const res = await POST(
      postRequest({ ...VALID_CONTACT, email: `${'a'.repeat(250)}@example.com` })
    );

    expect(res.status).toBe(400);
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it('accepts values at the length limits', async () => {
    const { POST } = await loadRoute();
    const res = await POST(
      postRequest({
        ...VALID_CONTACT,
        name: 'a'.repeat(100),
        message: 'a'.repeat(5000),
      })
    );

    expect(res.status).toBe(201);
  });
});

describe('POST /api/contact — rate limiting', () => {
  function postFrom(ip: string, body: unknown): NextRequest {
    return new NextRequest('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': ip },
      body: JSON.stringify(body),
    });
  }

  it('returns 429 with Retry-After once the per-client limit is exceeded', async () => {
    const { POST } = await loadRoute();
    for (let i = 0; i < 5; i++) {
      expect((await POST(postFrom('1.2.3.4', VALID_CONTACT))).status).toBe(201);
    }

    const blocked = await POST(postFrom('1.2.3.4', VALID_CONTACT));
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get('Retry-After')).toBeTruthy();
    // The rejected request never reached storage.
    expect(mocks.create).toHaveBeenCalledTimes(5);
  });

  it('counts each client IP separately', async () => {
    const { POST } = await loadRoute();
    for (let i = 0; i < 5; i++) {
      await POST(postFrom('1.2.3.4', VALID_CONTACT));
    }

    const other = await POST(postFrom('5.6.7.8', VALID_CONTACT));
    expect(other.status).toBe(201);
  });

  it('allows submissions again after the window resets', async () => {
    const { POST } = await loadRoute();
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
    try {
      for (let i = 0; i < 5; i++) {
        await POST(postFrom('1.2.3.4', VALID_CONTACT));
      }
      expect((await POST(postFrom('1.2.3.4', VALID_CONTACT))).status).toBe(429);

      vi.advanceTimersByTime(10 * 60 * 1000 + 1_000);
      expect((await POST(postFrom('1.2.3.4', VALID_CONTACT))).status).toBe(201);
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('POST /api/contact — storage', () => {
  it('saves the contact and returns 201 when MongoDB is configured', async () => {
    const { POST } = await loadRoute();
    const res = await POST(postRequest(VALID_CONTACT));

    expect(res.status).toBe(201);
    await expect(res.json()).resolves.toEqual({
      message: 'Message sent successfully!',
      data: CREATED_DOC,
    });
    expect(mocks.connectDB).toHaveBeenCalledOnce();
    expect(mocks.create).toHaveBeenCalledOnce();
  });

  it('stores in memory when MONGODB_URI is not configured', async () => {
    vi.stubEnv('MONGODB_URI', undefined);
    const { POST } = await loadRoute();
    const res = await POST(postRequest(VALID_CONTACT));

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.message).toBe('Message received (stored locally).');
    expect(body.warning).toBe('MongoDB is not configured; messages are stored in-memory.');
    expect(body.data).toMatchObject(VALID_CONTACT);
    expect(mocks.connectDB).not.toHaveBeenCalled();
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it('falls back to memory when the database write fails', async () => {
    mocks.create.mockRejectedValue(new Error('mongo down'));
    const { POST } = await loadRoute();
    const res = await POST(postRequest(VALID_CONTACT));

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.message).toBe('Message received (stored locally).');
    expect(body.warning).toBe('Could not connect to MongoDB; saved locally for now.');
    expect(body.data).toMatchObject(VALID_CONTACT);
  });

  it('falls back to memory when connecting fails', async () => {
    mocks.connectDB.mockRejectedValue(new Error('cannot connect'));
    const { POST } = await loadRoute();
    const res = await POST(postRequest(VALID_CONTACT));

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.warning).toBe('Could not connect to MongoDB; saved locally for now.');
    expect(mocks.create).not.toHaveBeenCalled();
  });
});

describe('POST /api/contact — email notification', () => {
  const EMAIL_ENV = {
    EMAIL_HOST: 'smtp.example.com',
    EMAIL_PORT: '587',
    EMAIL_USER: 'sender@example.com',
    EMAIL_PASS: 'app-password',
    EMAIL_TO: 'owner@example.com',
  };

  it('sends a notification email when email is configured', async () => {
    for (const [key, value] of Object.entries(EMAIL_ENV)) vi.stubEnv(key, value);
    vi.stubEnv('EMAIL_FROM', 'Portfolio <sender@example.com>');

    const { POST } = await loadRoute();
    const res = await POST(postRequest(VALID_CONTACT));

    expect(res.status).toBe(201);
    expect(mocks.sendMail).toHaveBeenCalledOnce();

    const mail = mocks.sendMail.mock.calls[0][0];
    expect(mail.from).toBe('Portfolio <sender@example.com>');
    expect(mail.to).toBe('owner@example.com');
    expect(mail.subject).toBe(
      `New message from ${VALID_CONTACT.name} via portfolio contact form`
    );
    expect(mail.html).toContain(VALID_CONTACT.name);
    expect(mail.html).toContain(VALID_CONTACT.email);
    expect(mail.html).toContain(VALID_CONTACT.message);
  });

  it('falls back to EMAIL_USER as the sender when EMAIL_FROM is missing', async () => {
    for (const [key, value] of Object.entries(EMAIL_ENV)) vi.stubEnv(key, value);

    const { POST } = await loadRoute();
    await POST(postRequest(VALID_CONTACT));

    expect(mocks.sendMail).toHaveBeenCalledOnce();
    expect(mocks.sendMail.mock.calls[0][0].from).toBe('sender@example.com');
  });

  it('still returns 201 when the notification email fails after a successful save', async () => {
    for (const [key, value] of Object.entries(EMAIL_ENV)) vi.stubEnv(key, value);
    mocks.sendMail.mockRejectedValue(new Error('smtp down'));

    const { POST } = await loadRoute();
    const res = await POST(postRequest(VALID_CONTACT));

    // The save succeeded, so the response must say so — and the email must be
    // attempted exactly once (no retry loop, no misleading "stored locally").
    expect(res.status).toBe(201);
    expect(mocks.sendMail).toHaveBeenCalledOnce();
    expect(console.error).toHaveBeenCalled();
  });

  it('does not duplicate the submission into the fallback buffer when only the email fails', async () => {
    for (const [key, value] of Object.entries(EMAIL_ENV)) vi.stubEnv(key, value);
    vi.stubEnv('ADMIN_PASSWORD', ADMIN_PASSWORD);
    mocks.sendMail.mockRejectedValue(new Error('smtp down'));

    const { POST, GET } = await loadRoute();
    const postRes = await POST(postRequest(VALID_CONTACT));
    expect(postRes.status).toBe(201);

    // A later read that fails must show an empty buffer: the message was
    // saved to the database, not re-buffered.
    mocks.find.mockImplementation(() => ({
      sort: vi.fn().mockRejectedValue(new Error('mongo down')),
    }));
    const res = await GET(authedGetRequest());
    const body = await res.json();
    expect(body.data).toHaveLength(0);
  });

  it('returns the in-memory fallback when the email also fails and Mongo is not configured', async () => {
    vi.stubEnv('MONGODB_URI', undefined);
    for (const [key, value] of Object.entries(EMAIL_ENV)) vi.stubEnv(key, value);
    mocks.sendMail.mockRejectedValue(new Error('smtp down'));

    const { POST } = await loadRoute();
    const res = await POST(postRequest(VALID_CONTACT));

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.warning).toBe('MongoDB is not configured; messages are stored in-memory.');
  });

  it('escapes HTML special characters from user input in the email body', async () => {
    for (const [key, value] of Object.entries(EMAIL_ENV)) vi.stubEnv(key, value);

    const { POST } = await loadRoute();
    const res = await POST(
      postRequest({
        name: '<b>Saran</b>',
        email: 'ada@example.com',
        message: 'Hello, <script>alert("xss")</script> & "quotes" \'single\'',
      })
    );

    expect(res.status).toBe(201);
    const mail = mocks.sendMail.mock.calls[0][0];
    expect(mail.html).not.toContain('<script>');
    expect(mail.html).not.toContain('<b>Saran</b>');
    expect(mail.html).toContain('&lt;script&gt;');
    expect(mail.html).toContain('&lt;b&gt;Saran&lt;/b&gt;');
    expect(mail.html).toContain('&amp;');
    expect(mail.html).toContain('&quot;');
  });

  it('cannot be broken out of the mailto href via a quoted local part', async () => {
    for (const [key, value] of Object.entries(EMAIL_ENV)) vi.stubEnv(key, value);

    const { POST } = await loadRoute();
    // The validation regex permits quoted local parts, so the email can
    // contain characters that would end an HTML attribute.
    const res = await POST(
      postRequest({
        ...VALID_CONTACT,
        email: '"<img src=x onerror=alert(1)>"@example.com',
      })
    );

    expect(res.status).toBe(201);
    const mail = mocks.sendMail.mock.calls[0][0];
    expect(mail.html).not.toContain('<img');
    expect(mail.html).toContain('&lt;img');
    expect(mail.html).toContain('&quot;');
  });

  it('skips the email when configuration is incomplete', async () => {
    // EMAIL_PASS deliberately missing.
    const { EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_TO } = EMAIL_ENV;
    vi.stubEnv('EMAIL_HOST', EMAIL_HOST);
    vi.stubEnv('EMAIL_PORT', EMAIL_PORT);
    vi.stubEnv('EMAIL_USER', EMAIL_USER);
    vi.stubEnv('EMAIL_TO', EMAIL_TO);

    const { POST } = await loadRoute();
    const res = await POST(postRequest(VALID_CONTACT));

    expect(res.status).toBe(201);
    expect(mocks.sendMail).not.toHaveBeenCalled();
    expect(console.warn).toHaveBeenCalledWith(
      'Email config is missing; skipping notification email.'
    );
  });
});

describe('GET /api/contact — authentication', () => {
  it('returns 503 when ADMIN_PASSWORD is not configured', async () => {
    vi.stubEnv('ADMIN_PASSWORD', undefined);
    const { GET } = await loadRoute();
    const res = await GET(authedGetRequest());

    expect(res.status).toBe(503);
    expect(mocks.find).not.toHaveBeenCalled();
  });

  it('returns 401 without a session cookie', async () => {
    vi.stubEnv('ADMIN_PASSWORD', ADMIN_PASSWORD);
    const { GET } = await loadRoute();
    const res = await GET(
      new NextRequest('http://localhost/api/contact', { method: 'GET' })
    );

    expect(res.status).toBe(401);
    expect(mocks.find).not.toHaveBeenCalled();
  });

  it('returns 401 for a forged session cookie', async () => {
    vi.stubEnv('ADMIN_PASSWORD', ADMIN_PASSWORD);
    const { GET } = await loadRoute();
    const res = await GET(
      new NextRequest('http://localhost/api/contact', {
        headers: { cookie: 'admin_session=forged-token' },
      })
    );

    expect(res.status).toBe(401);
    expect(mocks.find).not.toHaveBeenCalled();
  });
});

describe('GET /api/contact', () => {
  beforeEach(() => {
    vi.stubEnv('ADMIN_PASSWORD', ADMIN_PASSWORD);
  });

  it('returns an empty list when MONGODB_URI is not configured', async () => {
    vi.stubEnv('MONGODB_URI', undefined);
    const { GET } = await loadRoute();
    const res = await GET(authedGetRequest());

    expect(res.status).toBe(200);
    await expect(res.json()).resolves.toEqual({
      data: [],
      warning: 'MONGODB_URI is not configured',
    });
  });

  it('returns contacts from the database', async () => {
    const docs = [{ _id: 'm1', ...VALID_CONTACT }, { _id: 'm2', ...VALID_CONTACT }];
    mocks.find.mockImplementation(() => ({
      sort: vi.fn().mockResolvedValue(docs),
    }));

    const { GET } = await loadRoute();
    const res = await GET(authedGetRequest());

    expect(res.status).toBe(200);
    await expect(res.json()).resolves.toEqual({ data: docs });
  });

  it('returns the in-memory buffer when the database is unreachable', async () => {
    const { POST, GET } = await loadRoute();

    // A submission that could not be persisted lands in the fallback buffer.
    mocks.create.mockRejectedValue(new Error('mongo down'));
    const postRes = await POST(postRequest(VALID_CONTACT));
    expect(postRes.status).toBe(200);

    // A later read that also fails must surface the buffered submission.
    mocks.find.mockImplementation(() => ({
      sort: vi.fn().mockRejectedValue(new Error('mongo down')),
    }));
    const res = await GET(authedGetRequest());

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.warning).toBe('Could not fetch contacts from MongoDB. Using local cache.');
    expect(body.data).toHaveLength(1);
    expect(body.data[0]).toMatchObject(VALID_CONTACT);
  });
});