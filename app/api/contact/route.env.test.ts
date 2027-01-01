import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { createAdminSessionToken } from '../../../lib/admin-auth';

/**
 * This suite deliberately does NOT mock lib/mongodb: the behaviour under test
 * is that file's module-scope side effects. Without MONGODB_URI the route
 * module must still load, and POST must serve the documented in-memory
 * fallback instead of failing.
 */

const VALID_CONTACT = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  message: 'Hello there, this is a test message.',
};

function postRequest(body: unknown): NextRequest {
  return new NextRequest('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

beforeEach(() => {
  vi.stubEnv('MONGODB_URI', undefined);
  vi.stubEnv('EMAIL_HOST', undefined);
  vi.stubEnv('EMAIL_PORT', undefined);
  vi.stubEnv('EMAIL_USER', undefined);
  vi.stubEnv('EMAIL_PASS', undefined);
  vi.stubEnv('EMAIL_TO', undefined);
  vi.spyOn(console, 'warn').mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe('contact API with MONGODB_URI unset', () => {
  it('loads the route module without throwing', async () => {
    vi.resetModules();
    await expect(import('./route')).resolves.toBeDefined();
  });

  it('serves the in-memory fallback for valid submissions', async () => {
    vi.resetModules();
    const { POST } = await import('./route');
    const res = await POST(postRequest(VALID_CONTACT));

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.message).toBe('Message received (stored locally).');
    expect(body.warning).toBe('MongoDB is not configured; messages are stored in-memory.');
    expect(body.data).toMatchObject(VALID_CONTACT);
  });

  it('returns an empty list from GET for an authenticated admin', async () => {
    vi.stubEnv('ADMIN_PASSWORD', 'env-test-password');
    vi.resetModules();
    const { GET } = await import('./route');
    const res = await GET(
      new NextRequest('http://localhost/api/contact', {
        headers: {
          cookie: `admin_session=${createAdminSessionToken('env-test-password')}`,
        },
      })
    );

    expect(res.status).toBe(200);
    await expect(res.json()).resolves.toEqual({
      data: [],
      warning: 'MONGODB_URI is not configured',
    });
  });
});