import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { getCache } from "../src/cache.js";
import { CACHE_TTL } from "../src/constants.js";

/**
 * Tests for the cache logic used in the MCP server.
 *
 * The module-scoped cache in cache.ts uses fetchText/fetchJSON internally
 * (which depend on global fetch). For unit-testing the caching pattern in
 * isolation (with injected fetchers), we keep the createCacheSystem helper.
 *
 * We also verify the real module exports work correctly.
 */

describe("module cache exports", () => {
  it("getCache returns a Map instance", () => {
    const cache = getCache();
    expect(cache).toBeInstanceOf(Map);
  });

  it("CACHE_TTL is 5 minutes in milliseconds", () => {
    expect(CACHE_TTL).toBe(5 * 60 * 1000);
  });
});

describe("fetchWithCache pattern", () => {
  function createCacheSystem() {
    const cache = new Map<string, { data: unknown; expires: number }>();

    async function fetchWithCache(
      url: string,
      fetcher: () => Promise<string>,
    ): Promise<string> {
      const now = Date.now();
      const cached = cache.get(url);
      if (cached && cached.expires > now) return cached.data as string;

      const data = await fetcher();
      cache.set(url, { data, expires: now + CACHE_TTL });
      return data;
    }

    async function fetchJSONWithCache<T>(
      url: string,
      fetcher: () => Promise<T>,
    ): Promise<T> {
      const now = Date.now();
      const cached = cache.get(url);
      if (cached && cached.expires > now) return cached.data as T;

      const data = await fetcher();
      cache.set(url, { data, expires: now + CACHE_TTL });
      return data;
    }

    return { cache, fetchWithCache, fetchJSONWithCache };
  }

  it("caches text response and returns it on subsequent calls", async () => {
    const { fetchWithCache } = createCacheSystem();
    const fetcher = vi.fn().mockResolvedValue("response text");

    const first = await fetchWithCache("https://example.com/a", fetcher);
    const second = await fetchWithCache("https://example.com/a", fetcher);

    expect(first).toBe("response text");
    expect(second).toBe("response text");
    expect(fetcher).toHaveBeenCalledTimes(1); // Only fetched once
  });

  it("caches JSON response", async () => {
    const { fetchJSONWithCache } = createCacheSystem();
    const data = { components: ["button", "input"] };
    const fetcher = vi.fn().mockResolvedValue(data);

    const first = await fetchJSONWithCache("https://example.com/b", fetcher);
    const second = await fetchJSONWithCache("https://example.com/b", fetcher);

    expect(first).toEqual(data);
    expect(second).toEqual(data);
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("refetches after TTL expires", async () => {
    const { cache, fetchWithCache } = createCacheSystem();
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce("old")
      .mockResolvedValueOnce("new");

    const first = await fetchWithCache("https://example.com/c", fetcher);
    expect(first).toBe("old");

    // Manually expire the cache
    const entry = cache.get("https://example.com/c")!;
    entry.expires = Date.now() - 1;

    const second = await fetchWithCache("https://example.com/c", fetcher);
    expect(second).toBe("new");
    expect(fetcher).toHaveBeenCalledTimes(2);
  });

  it("isolates cache by URL", async () => {
    const { fetchWithCache } = createCacheSystem();
    const fetcherA = vi.fn().mockResolvedValue("A");
    const fetcherB = vi.fn().mockResolvedValue("B");

    const a = await fetchWithCache("https://example.com/a", fetcherA);
    const b = await fetchWithCache("https://example.com/b", fetcherB);

    expect(a).toBe("A");
    expect(b).toBe("B");
    expect(fetcherA).toHaveBeenCalledTimes(1);
    expect(fetcherB).toHaveBeenCalledTimes(1);
  });

  it("propagates fetch errors (no caching on failure)", async () => {
    const { fetchWithCache } = createCacheSystem();
    const fetcher = vi.fn().mockRejectedValue(new Error("Network error"));

    await expect(
      fetchWithCache("https://example.com/d", fetcher),
    ).rejects.toThrow("Network error");
  });

  it("valid cache entry has correct TTL", async () => {
    const { cache, fetchWithCache } = createCacheSystem();
    const fetcher = vi.fn().mockResolvedValue("data");

    const before = Date.now();
    await fetchWithCache("https://example.com/e", fetcher);
    const after = Date.now();

    const entry = cache.get("https://example.com/e")!;
    expect(entry.expires).toBeGreaterThanOrEqual(before + CACHE_TTL);
    expect(entry.expires).toBeLessThanOrEqual(after + CACHE_TTL);
  });
});
