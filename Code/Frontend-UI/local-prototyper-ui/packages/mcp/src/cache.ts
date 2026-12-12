import { CACHE_TTL } from "./constants.js";
import { fetchText, fetchJSON } from "./fetch.js";

/** Maximum number of entries in the cache. */
export const MAX_CACHE_SIZE = 500;

// Module-scoped TTL cache
const cache = new Map<string, { data: unknown; expires: number }>();

/**
 * Expose the underlying cache map for testing.
 * Not intended for production use outside this module.
 */
export function getCache(): Map<string, { data: unknown; expires: number }> {
  return cache;
}

/** Evict the oldest entry if the cache is at capacity. */
function evictIfFull() {
  if (cache.size >= MAX_CACHE_SIZE) {
    const oldest = cache.keys().next().value;
    if (oldest !== undefined) {
      cache.delete(oldest);
    }
  }
}

export async function fetchWithCache(url: string): Promise<string> {
  const now = Date.now();
  const cached = cache.get(url);
  if (cached && cached.expires > now) return cached.data as string;

  const data = await fetchText(url);
  evictIfFull();
  cache.set(url, { data, expires: now + CACHE_TTL });
  return data;
}

export async function fetchJSONWithCache<T>(url: string): Promise<T> {
  const now = Date.now();
  const cached = cache.get(url);
  if (cached && cached.expires > now) return cached.data as T;

  const data = await fetchJSON<T>(url);
  evictIfFull();
  cache.set(url, { data, expires: now + CACHE_TTL });
  return data;
}
