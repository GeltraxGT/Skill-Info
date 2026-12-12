import pc from "picocolors";
import { loadConfig } from "./config.js";
import { BUILTIN_REGISTRIES } from "./config-schema.js";
import { getRegistryConfig, buildAuthHeaders } from "./registry/auth.js";
import { parseName } from "./registry/parser.js";
import { logger } from "./logger.js";
import { levenshtein } from "./utils.js";

interface IndexEntry {
  name: string;
  type: string;
  description: string;
  category: string;
  dependencies: string[];
  registryDependencies: string[];
}

interface SearchResult {
  name: string;
  description: string;
  category: string;
  registry: string;
  installed: boolean;
  score: number;
}

/**
 * Fetch the component index from a registry.
 */
async function fetchIndex(
  registryUrl: string,
  headers?: Record<string, string>,
): Promise<IndexEntry[]> {
  // Replace {name} with "index" to get the index URL
  const url = registryUrl.replace(/\{name\}/g, "index");

  const res = await fetch(url, {
    signal: AbortSignal.timeout(10_000),
    ...(headers && Object.keys(headers).length > 0 ? { headers } : {}),
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch registry index: HTTP ${res.status}`);
  }

  return (await res.json()) as IndexEntry[];
}

/**
 * Score a search result against a query.
 * Lower score = better match. Returns -1 for no match.
 */
function scoreMatch(entry: IndexEntry, query: string): number {
  const q = query.toLowerCase();
  const name = entry.name.toLowerCase();
  const desc = (entry.description ?? "").toLowerCase();

  // Exact name match
  if (name === q) return 0;
  // Name starts with query
  if (name.startsWith(q)) return 1;
  // Name contains query
  if (name.includes(q)) return 2;
  // Description contains query
  if (desc.includes(q)) return 3;
  // Fuzzy match on name
  const dist = levenshtein(q, name);
  if (dist <= 3) return 4 + dist;

  return -1; // no match
}

/**
 * Search for components across registries.
 */
export async function search(
  queryArgs: string[],
  options: { all?: boolean; json?: boolean },
): Promise<void> {
  const config = loadConfig(process.cwd());
  const userRegistries = config?.raw.registries ?? {};

  // Parse query args: if first arg starts with @, it's a registry filter
  let targetRegistry: string | null = null;
  let query: string;

  if (queryArgs.length === 0) {
    if (!options.json) {
      logger.error("Please provide a search query.");
    } else {
      console.log(
        JSON.stringify({ error: "No search query provided", results: [] }),
      );
    }
    process.exitCode = 1;
    return;
  }

  if (queryArgs[0].startsWith("@") && !queryArgs[0].includes("/")) {
    targetRegistry = queryArgs[0];
    query = queryArgs.slice(1).join(" ");
  } else {
    query = queryArgs.join(" ");
  }

  if (!query) {
    if (!options.json) {
      logger.error("Please provide a search query.");
    } else {
      console.log(
        JSON.stringify({ error: "No search query provided", results: [] }),
      );
    }
    process.exitCode = 1;
    return;
  }

  // Determine which registries to search
  const registriesToSearch: Array<{
    namespace: string;
    url: string;
    headers?: Record<string, string>;
  }> = [];

  if (targetRegistry) {
    // Search a specific registry
    try {
      const regConfig = getRegistryConfig(targetRegistry, userRegistries);
      registriesToSearch.push({
        namespace: targetRegistry,
        url: regConfig.url,
        headers: regConfig.headers,
      });
    } catch {
      if (!options.json) {
        logger.error(`Registry ${pc.cyan(targetRegistry)} is not configured.`);
      } else {
        console.log(
          JSON.stringify({
            error: `Registry "${targetRegistry}" is not configured`,
            results: [],
          }),
        );
      }
      process.exitCode = 1;
      return;
    }
  } else if (options.all) {
    // Search all registries
    const allRegistries: Record<
      string,
      string | { url: string; headers?: Record<string, string> }
    > = {
      ...BUILTIN_REGISTRIES,
      ...userRegistries,
    };
    for (const [ns, entry] of Object.entries(allRegistries)) {
      const url = typeof entry === "string" ? entry : entry.url;
      const headers =
        typeof entry === "object" && entry !== null && "headers" in entry
          ? (entry as { headers?: Record<string, string> }).headers
          : undefined;
      registriesToSearch.push({ namespace: ns, url, headers });
    }
  } else {
    // Default: search @prototyper
    const regConfig = getRegistryConfig("@prototyper", userRegistries);
    registriesToSearch.push({
      namespace: "@prototyper",
      url: regConfig.url,
      headers: regConfig.headers,
    });
  }

  // Determine installed components
  const installedSet = new Set<string>();
  // TODO: In the future, scan the components directory for installed components

  // Search each registry
  const results: SearchResult[] = [];

  for (const reg of registriesToSearch) {
    try {
      const authHeaders = reg.headers
        ? buildAuthHeaders({ url: reg.url, headers: reg.headers })
        : {};
      const index = await fetchIndex(reg.url, authHeaders);

      for (const entry of index) {
        const score = scoreMatch(entry, query);
        if (score >= 0) {
          results.push({
            name: entry.name,
            description: entry.description ?? "",
            category: entry.category ?? "",
            registry: reg.namespace,
            installed: installedSet.has(entry.name),
            score,
          });
        }
      }
    } catch (err) {
      if (!options.json) {
        logger.warn(
          `Failed to search ${pc.cyan(reg.namespace)}: ${err instanceof Error ? err.message : String(err)}`,
        );
      }
    }
  }

  // Sort by score (lower is better)
  results.sort((a, b) => a.score - b.score);

  if (options.json) {
    console.log(JSON.stringify({ query, results }, null, 2));
    return;
  }

  if (results.length === 0) {
    logger.info(`No results found for "${query}".`);
    return;
  }

  logger.log(pc.bold(`\nSearch results for "${query}":\n`));

  for (const r of results) {
    const tags: string[] = [];
    if (r.installed) tags.push(pc.green("[installed]"));
    if (r.category) tags.push(pc.dim(`[${r.category}]`));
    if (registriesToSearch.length > 1) tags.push(pc.dim(r.registry));

    const nameDisplay =
      r.registry === "@prototyper"
        ? pc.cyan(r.name)
        : pc.cyan(`${r.registry}/${r.name}`);

    logger.log(`  ${nameDisplay} ${tags.join(" ")}`);
    if (r.description) {
      logger.log(`    ${pc.dim(r.description)}`);
    }
  }

  logger.log(
    `\n${pc.dim(`${results.length} result${results.length === 1 ? "" : "s"} found`)}`,
  );
}
