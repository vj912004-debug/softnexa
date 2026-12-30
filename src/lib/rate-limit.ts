import "server-only";

const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const MAX_KEYS = 5000;
const hits = new Map<string, number[]>();

/**
 * Allows five messages per visitor every ten minutes. The count lives in this
 * server's memory, so on serverless hosting each instance keeps its own. For a
 * strict limit, back this function with a shared store such as Redis.
 */
export function allowRequest(key: string, now = Date.now()) {
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= LIMIT) return false;
  hits.delete(key);
  hits.set(key, [...recent, now]);
  if (hits.size > MAX_KEYS) hits.delete(hits.keys().next().value!);
  return true;
}
