import {
  RegistryNotFoundError,
  RegistryUnauthorizedError,
  RegistryParseError,
} from "./errors.js";
import type { RegistryResolvedItem } from "./schema.js";
import { parseRegistryItem } from "./schema.js";

/** Default fetch timeout in milliseconds. */
const DEFAULT_TIMEOUT_MS = 10_000;

/**
 * Promise-based cache that deduplicates in-flight requests.
 * Keyed by URL — stores the Promise itself, not the resolved value,
 * so concurrent callers share the same in-flight fetch.
 */
const cache = new Map<string, Promise<RegistryResolvedItem>>();

/**
 * Clear the registry fetch cache.
 * Useful for force-refresh scenarios and testing.
 */
export function clearRegistryCache(): void {
  cache.clear();
}

export interface FetchRegistryItemOptions {
  /** Use the in-memory cache (default: true). */
  useCache?: boolean;
  /** Fetch timeout in milliseconds (default: 10000). */
  timeoutMs?: number;
  /** Optional auth headers to send with the request. */
  headers?: Record<string, string>;
}

/**
 * Fetch a single registry item by URL.
 *
 * - Deduplicates concurrent requests to the same URL via promise cache.
 * - Throws RegistryNotFoundError on 404.
 * - Throws RegistryUnauthorizedError on 401.
 * - Throws RegistryParseError on invalid JSON.
 * - Times out via AbortSignal after `timeoutMs`.
 */
export async function fetchRegistryItem(
  url: string,
  name: string,
  options?: FetchRegistryItemOptions,
): Promise<RegistryResolvedItem> {
  const useCache = options?.useCache ?? true;
  const timeoutMs = options?.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  if (useCache) {
    const cached = cache.get(url);
    if (cached) return cached;
  }

  const promise = doFetch(url, name, timeoutMs, options?.headers);

  if (useCache) {
    cache.set(url, promise);
    // Remove from cache on failure so retries work
    promise.catch(() => {
      cache.delete(url);
    });
  }

  return promise;
}

async function doFetch(
  url: string,
  name: string,
  timeoutMs: number,
  headers?: Record<string, string>,
): Promise<RegistryResolvedItem> {
  let res: Response;
  try {
    res = await fetch(url, {
      signal: AbortSignal.timeout(timeoutMs),
      ...(headers && Object.keys(headers).length > 0 ? { headers } : {}),
    });
  } catch (err) {
    throw new RegistryParseError(url, err);
  }

  if (res.status === 404) {
    throw new RegistryNotFoundError(name, url);
  }

  if (res.status === 401) {
    throw new RegistryUnauthorizedError(url);
  }

  if (!res.ok) {
    throw new RegistryParseError(url, new Error(`HTTP ${res.status}`));
  }

  let json: unknown;
  try {
    json = await res.json();
  } catch (err) {
    throw new RegistryParseError(url, err);
  }

  const validated = parseRegistryItem(json, name);
  return validated as RegistryResolvedItem;
}
