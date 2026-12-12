import { BASE_URL } from "../utils.js";
import { BUILTIN_REGISTRIES } from "../config-schema.js";
import { fetchRegistryItem, type FetchRegistryItemOptions } from "./fetcher.js";
import { parseName } from "./parser.js";
import {
  getRegistryConfig,
  buildAuthHeaders,
  buildRegistryUrl,
} from "./auth.js";
import { RegistryNotConfiguredError } from "./errors.js";
import type { RegistryResolvedItem } from "./schema.js";

export interface ResolveOptions extends FetchRegistryItemOptions {
  /** Base URL for the registry (defaults to BASE_URL from utils). */
  baseUrl?: string;
  /** Configured registries map from prototyper.json. */
  registries?: Record<
    string,
    string | { url: string; headers?: Record<string, string> }
  >;
}

/**
 * Resolve a list of component names/URLs into a flat list of all
 * needed registry items, including transitive registryDependencies.
 *
 * Uses a visited set to prevent cycles from causing infinite recursion.
 * Supports multi-registry resolution: bare names resolve from @prototyper,
 * @namespace/name resolves from the named registry, and URLs resolve directly.
 */
export async function resolveRegistryTree(
  names: string[],
  options?: ResolveOptions,
): Promise<{ items: RegistryResolvedItem[]; warnings: string[] }> {
  const baseUrl = options?.baseUrl ?? BASE_URL;
  const registries = options?.registries ?? {};
  const visited = new Set<string>();
  const items = new Map<string, RegistryResolvedItem>();
  const warnings: string[] = [];

  /**
   * Resolve a single component, optionally inheriting a parent's registry
   * for bare dependency names.
   */
  async function resolve(
    nameOrUrl: string,
    parentRegistry?: string,
  ): Promise<void> {
    const parsed = parseName(nameOrUrl);

    // Cache key includes registry to distinguish @acme/button from @other/button
    const cacheKey =
      parsed.type === "url"
        ? parsed.item
        : parsed.registry
          ? `${parsed.registry}/${parsed.item}`
          : parsed.item;

    if (visited.has(cacheKey)) return;
    visited.add(cacheKey);

    let url: string;
    let headers: Record<string, string> = {};
    let resolvedRegistry: string | null = parsed.registry;

    if (parsed.type === "url") {
      // Direct URL — no registry lookup needed
      url = parsed.item;
    } else {
      // Use the parsed registry, or inherit from parent for bare deps
      const namespace = parsed.registry ?? parentRegistry ?? "@prototyper";
      resolvedRegistry = namespace;

      // Check if we have a baseUrl override and this is the default registry
      if (namespace === "@prototyper" && baseUrl !== BASE_URL) {
        // Use the legacy baseUrl for backwards compatibility (tests, etc.)
        url = `${baseUrl}/r/${parsed.item}.json`;
      } else {
        // Multi-registry path: look up in registries config
        try {
          const config = getRegistryConfig(namespace, registries);
          headers = buildAuthHeaders(config);
          url = buildRegistryUrl(config, parsed.item);
        } catch {
          throw new RegistryNotConfiguredError(namespace);
        }
      }
    }

    const item = await fetchRegistryItem(url, parsed.item, {
      useCache: options?.useCache,
      timeoutMs: options?.timeoutMs,
      headers: Object.keys(headers).length > 0 ? headers : undefined,
    });

    items.set(cacheKey, item);

    // Recursively resolve registryDependencies
    for (const dep of item.registryDependencies) {
      // If dep starts with @namespace/, resolve from that registry
      // Otherwise, inherit the parent's registry
      const depParsed = parseName(dep);
      const depCacheKey =
        depParsed.type === "url"
          ? depParsed.item
          : depParsed.registry
            ? `${depParsed.registry}/${depParsed.item}`
            : resolvedRegistry
              ? `${resolvedRegistry}/${depParsed.item}`
              : depParsed.item;

      if (!visited.has(depCacheKey)) {
        await resolve(dep, resolvedRegistry ?? undefined);
      }
    }
  }

  for (const name of names) {
    await resolve(name);
  }

  return { items: [...items.values()], warnings };
}
