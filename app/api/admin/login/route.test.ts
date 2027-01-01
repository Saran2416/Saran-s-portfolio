import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_MAX_AGE_SECONDS,
  createAdminSessionToken,
} from '../../../../lib/admin-auth';

const PASSWORD = 'correct-horse-battery-staple';

function loginRequest(body: unknown, ip = '127.0.0.1'): NextRequest {
  return new NextRequest('http://localhost/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-forwarded-for': ip },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

async function loadLoginRoute() {
  vi.resetModules();
  return import('./route');
}

beforeEach(() => {
  vi.stubEnv('ADMIN_PASSWORD', PASSWORD);
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('POST /api/admin/login', () => {
  it('returns 503 when ADMIN_PASSWORD is not configured', async () => {
    vi.stubEnv('ADMIN_PASSWORD', undefined);
    const { POST } = await loadLoginRoute();
    const res = await POST(loginRequest({ password: PASSWORD }));

    expect(res.status).toBe(503);
  });

  it('rejects a malformed JSON body with 400', async () => {
    const { POST } = await loadLoginRoute();
    const res = await POST(loginRequest('{not valid json'));

    expect(res.status).toBe(400);
  });

  it('rejects a missing or non-string password with 400', async () => {
    const { POST } = await loadLoginRoute();

    expect((await POST(loginRequest({}))).status).toBe(400);
    expect((await POST(loginRequest({ password: 12345 }))).status).toBe(400);
    expect((await POST(loginRequest(null))).status).toBe(400);
  });

  it('rejects a wrong password with 401 and no cookie', async () => {
    const { POST } = await loadLoginRoute();
    const res = await POST(loginRequest({ password: 'wrong-password' }));

    expect(res.status).toBe(401);
    expect(res.headers.get('set-cookie')).toBeNull();
  });

  it('sets an httpOnly session cookie on success', async () => {
    const { POST } = await loadLoginRoute();
    const res = await POST(loginRequest({ password: PASSWORD }));

    expect(res.status).toBe(200);
    const setCookie = res.headers.get('set-cookie') ?? '';
    expect(setCookie).toContain(
      `${ADMIN_SESSION_COOKIE}=${createAdminSessionToken(PASSWORD)}`
    );
    expect(setCookie.toLowerCase()).toContain('httponly');
    expect(setCookie.toLowerCase()).toContain('samesite=lax');
    expect(setCookie).toContain('Path=/');
    expect(setCookie).toContain(`Max-Age=${ADMIN_SESSION_MAX_AGE_SECONDS}`);
  });

  it('rate-limits repeated attempts per client', async () => {
    const { POST } = await loadLoginRoute();
    for (let i = 0; i < 10; i++) {
      expect((await POST(loginRequest({ password: 'wrong' }))).status).toBe(401);
    }

    const blocked = await POST(loginRequest({ password: 'wrong' }));
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get('Retry-After')).toBeTruthy();

    // A different client is unaffected.
    const other = await POST(loginRequest({ password: PASSWORD }, '5.6.7.8'));
    expect(other.status).toBe(200);
  });
});