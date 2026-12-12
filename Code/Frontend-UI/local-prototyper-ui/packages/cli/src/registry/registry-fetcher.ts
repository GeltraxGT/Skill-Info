/**
 * Unified registry index fetcher — fetches index.json (the primary listing format)
 * with caching, size limits, and local-file fallback.
 *
 * Replaces the old manifest-fetcher.ts which fetched components-manifest.json.
 */

import { BASE_URL } from "../utils.js";
import { verbose } from "../verbose.js";

// ---------------------------------------------------------------------------
// Shared types
// ---------------------------------------------------------------------------

/** Shape of a single entry in index.json */
export interface IndexItem {
  name: string;
  type?: string;
  description?: string;
  category?: string;
  dependencies?: string[];
  registryDependencies?: string[];
  examples?: string[];
}

// ---------------------------------------------------------------------------
// Internal state
// ---------------------------------------------------------------------------

/** Cached index — fetched once per CLI invocation. */
let cachedIndex: IndexItem[] | null | undefined;

/** Maximum index size in bytes (10 MB). */
const MAX_SIZE = 10 * 1024 * 1024;

/** URLs to try in order (local dev → production). */
const INDEX_URLS = [
  "http://localhost:3333/r/index.json",
  "https://prototyper-ui.com/r/index.json",
];

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export interface FetchIndexOptions {
  /** Whether to use the in-memory cache (default: true). */
  cache?: boolean;
  /** Maximum allowed response size in bytes (default: 10 MB). */
  maxSize?: number;
}

/**
 * Fetch the registry index.json.
 *
 * Resolution order:
 * 1. In-memory cache (if enabled)
 * 2. PROTOTYPER_UI_BASE_URL env override
 * 3. Local file (monorepo: apps/docs/public/r/index.json)
 * 4. URL list (localhost:3333 → prototyper-ui.com)
 * 5. BASE_URL fallback
 */
export async function fetchIndex(
  options?: FetchIndexOptions,
): Promise<IndexItem[] | null> {
  const useCache = options?.cache ?? true;
  const maxSize = options?.maxSize ?? MAX_SIZE;

  if (useCache && cachedIndex !== undefined) return cachedIndex;

  const result = await doFetchIndex(maxSize);

  if (useCache) {
    cachedIndex = result;
  }

  return result;
}

/** Reset the cached index (for testing). */
export function _resetCache(): void {
  cachedIndex = undefined;
}

// ---------------------------------------------------------------------------
// Internal
// ---------------------------------------------------------------------------

async function doFetchIndex(maxSize: number): Promise<IndexItem[] | null> {
  // 1. Env override
  const envUrl = process.env["PROTOTYPER_UI_BASE_URL"];
  if (envUrl) {
    const result = await fetchFromUrl(`${envUrl}/r/index.json`, maxSize);
    if (result) return result;
  }

  // 2. Local file (monorepo)
  const localResult = tryLocalFile();
  if (localResult) return localResult;

  // 3. URL list (localhost → production)
  for (const url of INDEX_URLS) {
    const result = await fetchFromUrl(url, maxSize);
    if (result) return result;
  }

  // 4. Fallback to BASE_URL (may be same as production, but respects env override)
  const baseUrlResult = await fetchFromUrl(`${BASE_URL}/r/index.json`, maxSize);
  if (baseUrlResult) return baseUrlResult;

  verbose("fetch", "Index not available from any source");
  return null;
}

async function fetchFromUrl(
  url: string,
  maxSize: number,
): Promise<IndexItem[] | null> {
  try {
    verbose("fetch", `GET ${url}`);
    const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) {
      verbose("fetch", `Index not available (HTTP ${res.status})`);
      return null;
    }

    const contentLength = Number(res.headers.get("content-length") || "0");
    if (contentLength > maxSize) {
      verbose("fetch", `Index too large (${contentLength} bytes), skipping`);
      return null;
    }

    const text = await res.text();
    if (text.length > maxSize) {
      verbose("fetch", `Index body too large (${text.length} bytes), skipping`);
      return null;
    }

    const items = JSON.parse(text) as IndexItem[];
    verbose("fetch", `Index loaded (${items.length} items)`);
    return items;
  } catch (err) {
    verbose(
      "fetch",
      `Index fetch failed: ${err instanceof Error ? err.message : String(err)}`,
    );
    return null;
  }
}

function tryLocalFile(): IndexItem[] | null {
  try {
    const fs = require("node:fs") as typeof import("node:fs");
    const path = require("node:path") as typeof import("node:path");
    let dir = process.cwd();
    for (let i = 0; i < 5; i++) {
      const candidate = path.join(dir, "apps/docs/public/r/index.json");
      if (fs.existsSync(candidate)) {
        verbose("fetch", `Index loaded from local file: ${candidate}`);
        return JSON.parse(fs.readFileSync(candidate, "utf-8"));
      }
      const parent = path.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  } catch {
    // Not in a monorepo or fs not available
  }
  return null;
}
