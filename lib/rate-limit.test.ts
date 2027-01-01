import { afterEach, describe, expect, it, vi } from 'vitest';
import { createRateLimiter } from './rate-limit';

afterEach(() => {
  vi.useRealTimers();
});

describe('createRateLimiter', () => {
  it('allows up to the limit, then blocks with a retry-after', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
    const limiter = createRateLimiter(3, 60_000);

    expect(limiter.check('a')).toEqual({ allowed: true, retryAfterSeconds: 0 });
    expect(limiter.check('a')).toEqual({ allowed: true, retryAfterSeconds: 0 });
    expect(limiter.check('a')).toEqual({ allowed: true, retryAfterSeconds: 0 });

    const blocked = limiter.check('a');
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBe(60);
  });

  it('tracks each key independently', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
    const limiter = createRateLimiter(1, 60_000);

    expect(limiter.check('a').allowed).toBe(true);
    expect(limiter.check('a').allowed).toBe(false);
    expect(limiter.check('b').allowed).toBe(true);
  });

  it('allows requests again once the window has passed', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
    const limiter = createRateLimiter(2, 60_000);

    expect(limiter.check('a').allowed).toBe(true);
    expect(limiter.check('a').allowed).toBe(true);
    expect(limiter.check('a').allowed).toBe(false);

    vi.advanceTimersByTime(60_000 + 1);
    expect(limiter.check('a')).toEqual({ allowed: true, retryAfterSeconds: 0 });
  });

  it('shrinks the retry-after as the window drains', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
    const limiter = createRateLimiter(1, 60_000);

    limiter.check('a');
    expect(limiter.check('a').retryAfterSeconds).toBe(60);

    vi.advanceTimersByTime(30_000);
    expect(limiter.check('a').retryAfterSeconds).toBe(30);
  });
});