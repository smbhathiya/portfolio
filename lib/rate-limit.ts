/**
 * Small in-memory limiter. Each server instance keeps its own counts, so this
 * slows down casual abuse; use a shared store or a firewall rule for a hard cap.
 */
const hits = new Map<string, number[]>();
const MAX_KEYS = 5000;

export function isRateLimited(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return true;
  }

  recent.push(now);
  hits.delete(key);
  hits.set(key, recent);

  // Drop the least recently used key so memory stays bounded.
  if (hits.size > MAX_KEYS) {
    const oldest = hits.keys().next().value;
    if (oldest !== undefined) hits.delete(oldest);
  }
  return false;
}
