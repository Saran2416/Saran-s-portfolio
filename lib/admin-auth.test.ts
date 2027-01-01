import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  createAdminSessionToken,
  isAdminConfigured,
  isValidAdminSession,
} from './admin-auth';

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('admin auth', () => {
  it('issues a stable token for a given password', () => {
    expect(createAdminSessionToken('pw')).toBe(createAdminSessionToken('pw'));
    expect(createAdminSessionToken('pw')).not.toBe(createAdminSessionToken('other'));
  });

  it('validates a session issued for the same password', () => {
    vi.stubEnv('ADMIN_PASSWORD', 'pw');
    expect(isValidAdminSession(createAdminSessionToken('pw'))).toBe(true);
  });

  it('rejects wrong, tampered, or missing tokens', () => {
    vi.stubEnv('ADMIN_PASSWORD', 'pw');
    expect(isValidAdminSession(createAdminSessionToken('other'))).toBe(false);
    expect(isValidAdminSession('deadbeef')).toBe(false);
    expect(isValidAdminSession(undefined)).toBe(false);
    expect(isValidAdminSession('')).toBe(false);
  });

  it('rejects every session when no password is configured', () => {
    vi.stubEnv('ADMIN_PASSWORD', undefined);
    expect(isAdminConfigured()).toBe(false);
    expect(isValidAdminSession(createAdminSessionToken('pw'))).toBe(false);
  });

  it('reports configuration state', () => {
    vi.stubEnv('ADMIN_PASSWORD', '');
    expect(isAdminConfigured()).toBe(false);
    vi.stubEnv('ADMIN_PASSWORD', 'pw');
    expect(isAdminConfigured()).toBe(true);
  });

  it('invalidates old sessions when the password rotates', () => {
    vi.stubEnv('ADMIN_PASSWORD', 'old');
    const token = createAdminSessionToken('old');
    vi.stubEnv('ADMIN_PASSWORD', 'new');
    expect(isValidAdminSession(token)).toBe(false);
  });
});