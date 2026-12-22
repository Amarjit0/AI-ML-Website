/*
 * A small sliding-window rate limiter kept in memory.
 * It is per server instance: on a multi-instance host, swap it for a shared
 * store (such as Redis) with the same interface. In development, editing this
 * file resets the counts.
 */
const hits = new Map<string, number[]>();
const MAX_KEYS = 10_000;

/** Records a hit and returns false if `key` has used up `limit` hits in `windowMs`. */
export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > MAX_KEYS) {
    const oldest = hits.keys().next().value;
    if (oldest !== undefined) hits.delete(oldest);
  }
  return true;
}

/** The caller's address, as reported by the hosting proxy. */
export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "local";
}
