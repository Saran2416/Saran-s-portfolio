import { createHmac, timingSafeEqual } from 'node:crypto';

/**
 * Minimal stateless authentication for the contact-message viewer.
 *
 * The session cookie value is an HMAC-SHA256 of a fixed message, keyed with
 * ADMIN_PASSWORD: nobody can mint a valid cookie without the password, and
 * rotating the password invalidates every existing session. There is no
 * session store — sessions live for ADMIN_SESSION_MAX_AGE_SECONDS and simply
 * expire. This is deliberately simple (a personal site has one admin); swap
 * it for a real identity provider if that ever changes.
 */

export const ADMIN_SESSION_COOKIE = 'admin_session';
export const ADMIN_SESSION_MAX_AGE_SECONDS = 60 * 60 * 24; // 24 hours

function sessionToken(password: string): string {
  return createHmac('sha256', password)
    .update('portfolio-admin-session')
    .digest('hex');
}

/** The cookie value a successful login sets for the given password. */
export function createAdminSessionToken(password: string): string {
  return sessionToken(password);
}

export function isAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD);
}

/** True when the cookie value is a valid session for the configured password. */
export function isValidAdminSession(cookieValue: string | undefined): boolean {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || !cookieValue) return false;

  const expected = Buffer.from(sessionToken(password), 'utf8');
  const received = Buffer.from(cookieValue, 'utf8');
  if (received.length !== expected.length) return false;
  return timingSafeEqual(received, expected);
}