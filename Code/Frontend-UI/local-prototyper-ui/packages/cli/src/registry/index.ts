/**
 * Registry module — public API.
 *
 * Provides a single entry point for resolving component names into a
 * fully-resolved dependency tree in topological order.
 */
export { clearRegistryCache } from "./fetcher.js";
export {
  RegistryNotFoundError,
  RegistryUnauthorizedError,
  RegistryParseError,
  RegistryNotConfiguredError,
} from "./errors.js";
export type { RegistryResolvedItem, RegistryResolvedTree } from "./schema.js";
export {
  parseName,
  parseNames,
  type ParsedName,
  type ParsedNameType,
} from "./parser.js";
export {
  expandEnvVars,
  buildAuthHeaders,
  getRegistryConfig,
  buildRegistryUrl,
  type RegistryConfig,
} from "./auth.js";
export { topologicalSort } from "./sorter.js";
export { resolveRegistryTree } from "./resolver.js";
export { fetchRegistryItem } from "./fetcher.js";

import type { ProjectConfig } from "../config.js";
import type { RegistryResolvedTree } from "./schema.js";
import { resolveRegistryTree } from "./resolver.js";
import { topologicalSort } from "./sorter.js";

export interface ResolveComponentsOptions {
  /** Use the in-memory fetch cache (default: true). */
  useCache?: boolean;
  /** Base URL override for the registry. */
  baseUrl?: string;
  /** Fetch timeout in milliseconds. */
  timeoutMs?: number;
}

/**
 * Resolve component names into a fully-resolved, topologically-sorted tree.
 *
 * This is the main entry point for the registry module:
 * 1. Parses names (bare names, URLs)
 * 2. Fetches each item and its transitive registryDependencies
 * 3. Topologically sorts so dependencies come before dependents
 *
 * Returns null if no items could be resolved.
 */
export async function resolveComponents(
  names: string[],
  config: ProjectConfig,
  options?: ResolveComponentsOptions,
): Promise<RegistryResolvedTree | null> {
  if (names.length === 0) return null;

  const { items, warnings: resolveWarnings } = await resolveRegistryTree(
    names,
    {
      useCache: options?.useCache,
      baseUrl: options?.baseUrl,
      timeoutMs: options?.timeoutMs,
      registries: config.raw.registries,
    },
  );

  if (items.length === 0) return null;

  const { sorted, warnings: sortWarnings } = topologicalSort(items);

  // Determine which items are transitive deps (not directly requested)
  const requestedSet = new Set(names);
  const transitiveDeps = sorted
    .map((item) => item.name)
    .filter((name) => !requestedSet.has(name));

  return {
    items: sorted,
    transitiveDeps,
    warnings: [...resolveWarnings, ...sortWarnings],
  };
}
