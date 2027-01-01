import type { NextRequest } from 'next/server';

/**
 * Minimal in-memory fixed-window rate limiter.
 *
 * Caveat: state lives in one server instance, so limits are per-instance and
 * reset on restart/redeploy. That still deters casual abuse and script spam
 * on typical deployments; for globally enforced limits, put a managed store
 * (e.g. Upstash Redis) or the platform firewall in front.
 */

export type RateLimitResult = {
  allowed: boolean;
  /** Whole seconds until the window resets (0 when allowed). */
  retryAfterSeconds: number;
};

export type RateLimiter = {
  check: (key: string) => RateLimitResult;
};

export function createRateLimiter(limit: number, windowMs: number): RateLimiter {
  const hits = new Map<string, { count: number; windowStart: number }>();

  return {
    check(key: string): RateLimitResult {
      const now = Date.now();

      // Opportunistic pruning keeps the map bounded on busy instances.
      if (hits.size > 10_000) {
        for (const [entryKey, entry] of hits) {
          if (now - entry.windowStart >= windowMs) hits.delete(entryKey);
        }
      }

      const entry = hits.get(key);
      if (!entry || now - entry.windowStart >= windowMs) {
        hits.set(key, { count: 1, windowStart: now });
        return { allowed: true, retryAfterSeconds: 0 };
      }

      if (entry.count >= limit) {
        const retryAfterSeconds = Math.max(
          1,
          Math.ceil((entry.windowStart + windowMs - now) / 1000)
        );
        return { allowed: false, retryAfterSeconds };
      }

      entry.count += 1;
      return { allowed: true, retryAfterSeconds: 0 };
    },
  };
}

/**
 * Best-effort client identifier. Platforms set x-forwarded-for; without it
 * (direct/local requests) everyone shares one bucket, which is fine for dev.
 */
export function getClientKey(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return request.headers.get('x-real-ip') ?? 'unknown';
}