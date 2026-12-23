/**
 * Small fixed-window rate limiter, in memory.
 * Good enough for one server instance. On serverless/multi-instance hosting each instance keeps its
 * own window, so swap this for a shared store (e.g. Upstash Redis) if spam becomes a problem — see README.
 */
const WINDOW_MS = 15 * 60 * 1000;
const MAX = 5;
const hits = new Map<string, { count: number; reset: number }>();

export function rateLimit(key: string, now: number): { ok: boolean } {
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
  }
  const entry = hits.get(key);
  if (!entry || entry.reset < now) {
    hits.set(key, { count: 1, reset: now + WINDOW_MS });
    return { ok: true };
  }
  entry.count += 1;
  return { ok: entry.count <= MAX };
}
