export interface RateLimitResult {
  allowed: boolean;
  retryAfterSec: number;
}

export interface RateLimiter {
  hit(key: string): Promise<RateLimitResult>;
}

/**
 * Fixed-window limiter held in process memory. Only meaningful for tests and
 * local dev: serverless instances don't share memory. Production uses the
 * control plane (Mongo) plus a Vercel WAF rate-limit rule.
 */
export function createMemoryRateLimiter(opts: {
  limit: number;
  windowMs: number;
  now?: () => number;
}): RateLimiter {
  const now = opts.now ?? Date.now;
  const windows = new Map<string, { start: number; count: number }>();
  return {
    async hit(key) {
      const t = now();
      const w = windows.get(key);
      if (!w || t - w.start >= opts.windowMs) {
        windows.set(key, { start: t, count: 1 });
        return { allowed: true, retryAfterSec: 0 };
      }
      w.count += 1;
      if (w.count > opts.limit) {
        return {
          allowed: false,
          retryAfterSec: Math.ceil((w.start + opts.windowMs - t) / 1000),
        };
      }
      return { allowed: true, retryAfterSec: 0 };
    },
  };
}
