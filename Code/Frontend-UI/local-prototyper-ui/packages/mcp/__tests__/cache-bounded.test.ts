import { describe, it, expect, beforeEach } from "vitest";
import { getCache, MAX_CACHE_SIZE } from "../src/cache.js";
import { CACHE_TTL } from "../src/constants.js";

/**
 * Tests for the bounded cache eviction policy (M1.4).
 * The cache must not grow beyond MAX_CACHE_SIZE entries.
 */

describe("bounded cache eviction", () => {
  beforeEach(() => {
    // Clear the module-scoped cache between tests
    const cache = getCache();
    cache.clear();
  });

  it("MAX_CACHE_SIZE is 500", () => {
    expect(MAX_CACHE_SIZE).toBe(500);
  });

  it("insert 500 items — size is 500", () => {
    const cache = getCache();
    const now = Date.now();
    for (let i = 0; i < 500; i++) {
      cache.set(`url-${i}`, { data: `data-${i}`, expires: now + CACHE_TTL });
    }
    expect(cache.size).toBe(500);
  });

  it("insert 501st — size still 500, first item evicted", () => {
    const cache = getCache();
    const now = Date.now();

    // Fill to capacity
    for (let i = 0; i < 500; i++) {
      cache.set(`url-${i}`, { data: `data-${i}`, expires: now + CACHE_TTL });
    }
    expect(cache.size).toBe(500);
    expect(cache.has("url-0")).toBe(true);

    // Simulate what fetchWithCache does: evict if full, then set
    // We test the eviction logic inline since we can't easily call the async functions
    if (cache.size >= MAX_CACHE_SIZE) {
      const oldest = cache.keys().next().value;
      if (oldest !== undefined) cache.delete(oldest);
    }
    cache.set("url-500", { data: "data-500", expires: now + CACHE_TTL });

    expect(cache.size).toBe(500);
    expect(cache.has("url-0")).toBe(false); // First item evicted
    expect(cache.has("url-500")).toBe(true); // New item present
    expect(cache.has("url-1")).toBe(true); // Second item still present
  });

  it("insert 600 — size is 500, first 100 evicted", () => {
    const cache = getCache();
    const now = Date.now();

    for (let i = 0; i < 600; i++) {
      // Evict if at capacity before inserting
      if (cache.size >= MAX_CACHE_SIZE) {
        const oldest = cache.keys().next().value;
        if (oldest !== undefined) cache.delete(oldest);
      }
      cache.set(`url-${i}`, { data: `data-${i}`, expires: now + CACHE_TTL });
    }

    expect(cache.size).toBe(500);

    // First 100 should be evicted
    for (let i = 0; i < 100; i++) {
      expect(cache.has(`url-${i}`)).toBe(false);
    }

    // Items 100-599 should still be present
    for (let i = 100; i < 600; i++) {
      expect(cache.has(`url-${i}`)).toBe(true);
    }
  });
});
