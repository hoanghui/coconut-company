const hits = new Map<string, number[]>()

/**
 * Tiny in-memory sliding-window limiter. Good enough for a demo / single instance;
 * on serverless each instance has its own memory, so swap for Redis/Upstash in production.
 */
export function rateLimit(key: string, { limit, windowMs }: { limit: number; windowMs: number }): boolean {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
  if (recent.length >= limit) {
    hits.set(key, recent)
    return false
  }
  recent.push(now)
  hits.set(key, recent)
  return true
}
