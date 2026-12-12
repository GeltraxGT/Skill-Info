import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import {
  BASE_URL,
  VERSION,
  detectPackageManager,
  addCommand,
  formatNetworkError,
  fuzzyMatch,
  banner,
} from "./utils.js";
import { checkForUpdate } from "./version-check.js";
import { scaffoldComposeEndpoint } from "./compose.js";
import { isSafeTarget } from "./safe-path.js";
import { loadConfig, type ProjectConfig } from "./config.js";
import { transformIcons } from "./transformers/transform-icons.js";
import { DEFAULT_ICON_LIBRARY } from "./icons/index.js";
import { updateCatalogFile } from "./catalog.js";
import { generateWrapper } from "./compose/wrapper-generator.js";
import {
  mergeCatalogFile as mergeComposeCatalog,
  type CatalogEntry as ComposeCatalogEntry,
} from "./compose/catalog-merger.js";
import { maybeUpdateSkills } from "./skills.js";
import { parseRegistryItem } from "./registry-schema.js";
import { readManifest, writeManifest, computeHash } from "./manifest.js";
import { verbose } from "./verbose.js";
import {
  fetchIndex as fetchRegistryIndex,
  type IndexItem as RegistryIndexItem,
} from "./registry/registry-fetcher.js";
import { getInstalledComponents } from "./installed.js";
import {
  PrototyperError,
  ComponentNotFoundError,
  FetchError,
} from "./errors.js";
import { preFlightAdd } from "./preflights/preflight-add.js";
import { dryRunAdd } from "./dry-run.js";
import { isMonorepoRoot, getMonorepoTargets } from "./monorepo.js";
import { formatDryRun, formatDryRunJson } from "./dry-run-formatter.js";
import {
  resolveComponents,
  clearRegistryCache,
  type RegistryResolvedTree,
} from "./registry/index.js";
import { isRichTerminal } from "./ui/renderer.js";
import { renderHeader } from "./ui/widgets/header.js";
import {
  renderComponentList,
  type ComponentListItem,
} from "./ui/widgets/component-list.js";

/** Validate that a component name is safe (kebab-case, no path traversal) */
const COMPONENT_NAME_RE = /^[a-z][a-z0-9-]*$/;
function isValidComponentName(name: string): boolean {
  return COMPONENT_NAME_RE.test(name) && name.length <= 100;
}

/** Convert kebab-case to PascalCase: "number-field" → "NumberField" */
function toPascalCase(name: string): string {
  return name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

interface RegistryFile {
  path: string;
  type: string;
  content: string;
  target?: string;
}

interface CatalogData {
  props: Record<string, unknown>;
  events: string[];
  slots: string[];
  example: Record<string, unknown>;
}

interface RegistryItem {
  name: string;
  type: string;
  description?: string;
  dependencies: string[];
  devDependencies: string[];
  registryDependencies: string[];
  files: RegistryFile[];
  catalog?: CatalogData;
}

interface IndexItem {
  name: string;
  description?: string;
  category?: string;
}

// Re-export _resetCache for existing consumers.
export { _resetCache } from "./registry/registry-fetcher.js";

/**
 * Generate Compose wrapper files and merge catalog entries for components
 * that have catalog metadata. Only called when config.compose is set.
 */
function writeComposeBridge(
  config: ProjectConfig,
  cwd: string,
  catalogEntries: Array<{
    name: string;
    description?: string;
    catalog: CatalogData;
  }>,
): string[] {
  const importAlias = config.raw.aliases.proto;
  const wrapperDir = path.join(config.libDir, "compose", "wrappers");
  const written: string[] = [];

  for (const entry of catalogEntries) {
    const pascalName = toPascalCase(entry.name);
    const importPath = `${importAlias}/${entry.name}`;

    // Generate wrapper component
    const wrapperCode = generateWrapper({
      componentName: pascalName,
      importPath,
      catalog: entry.catalog,
    });

    // Write wrapper file
    const wrapperPath = path.join(wrapperDir, `${entry.name}-wrapper.tsx`);

    try {
      if (!fs.existsSync(wrapperDir)) {
        fs.mkdirSync(wrapperDir, { recursive: true });
      }
      fs.writeFileSync(wrapperPath, wrapperCode, "utf-8");
      written.push(path.relative(cwd, wrapperPath));
      verbose("compose", `Wrote wrapper: ${path.relative(cwd, wrapperPath)}`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      verbose("compose", `Failed to write wrapper: ${msg}`);
      continue;
    }

    // Merge into compose catalog
    const composeCatalogPath = config.catalogPath;
    const composeCatalogEntry: ComposeCatalogEntry = {
      componentName: pascalName,
      description: entry.description ?? `${pascalName} component`,
      props: entry.catalog.props,
      events: entry.catalog.events,
      slots: entry.catalog.slots,
      example: entry.catalog.example,
    };

    try {
      const existingContent = fs.existsSync(composeCatalogPath)
        ? fs.readFileSync(composeCatalogPath, "utf-8")
        : "";
      const merged = mergeComposeCatalog(existingContent, composeCatalogEntry);
      const dir = path.dirname(composeCatalogPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(composeCatalogPath, merged, "utf-8");
      verbose("compose", `Merged catalog entry: ${pascalName}`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      verbose("compose", `Failed to merge catalog for ${pascalName}: ${msg}`);
    }
  }

  return written;
}

interface AddOptions {
  dir?: string;
  all?: boolean;
  force?: boolean;
  dryRun?: boolean;
  install?: boolean;
  json?: boolean;
  provider?: string;
  silent?: boolean;
}

/** Detect the components directory — prefers src/components if src/ exists */
function resolveComponentsDir(cwd: string, override?: string): string {
  if (override) return path.resolve(cwd, override);
  if (fs.existsSync(path.join(cwd, "src"))) {
    return path.join(cwd, "src", "components");
  }
  return path.join(cwd, "components");
}

// getInstalledComponents is imported from ./installed.js

/** Get the directory to scan for installed components */
function getInstalledDir(
  config: ProjectConfig | null,
  componentsDir: string,
): string {
  if (config) return config.protoDir;
  return path.join(componentsDir, "ui");
}

/** Fetch a component's registry JSON by name or full URL */
async function fetchComponent(nameOrUrl: string): Promise<RegistryItem> {
  const url = nameOrUrl.startsWith("http")
    ? nameOrUrl
    : `${BASE_URL}/r/${nameOrUrl}.json`;
  verbose("fetch", `GET ${url}`);
  let res: Response;
  try {
    res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  } catch (err) {
    throw new FetchError(url, undefined, undefined, err);
  }
  if (!res.ok) {
    if (res.status === 404) {
      throw new ComponentNotFoundError(nameOrUrl, url);
    }
    throw new FetchError(
      url,
      res.status,
      `Component "${nameOrUrl}" fetch failed (HTTP ${res.status})`,
    );
  }
  const json = await res.json();
  const validated = parseRegistryItem(json, nameOrUrl);
  verbose("fetch", `Received ${nameOrUrl}`);
  return validated as RegistryItem;
}

/** Fetch the registry index for listing */
async function fetchIndex(): Promise<IndexItem[]> {
  const items = await fetchRegistryIndex();
  if (items) {
    verbose("fetch", `Using index (${items.length} items)`);
    return items.map((c) => ({
      name: c.name,
      description: c.description,
      category: c.category,
    }));
  }
  // Fallback: direct fetch
  const url = `${BASE_URL}/r/index.json`;
  verbose("fetch", `GET ${url} (fallback)`);
  let res: Response;
  try {
    res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  } catch (err) {
    throw new FetchError(
      url,
      undefined,
      "Failed to fetch component index",
      err,
    );
  }
  if (!res.ok) {
    throw new FetchError(url, res.status, "Failed to fetch component index");
  }
  return res.json() as Promise<IndexItem[]>;
}

/**
 * Resolve all transitive registryDependencies from the index.
 * Returns the full set of component names (including transitive deps).
 */
function resolveTransitiveDeps(
  names: string[],
  indexItems: RegistryIndexItem[],
): string[] {
  const itemMap = new Map(indexItems.map((i) => [i.name, i]));
  const all = new Set<string>();
  const queue = [...names];
  while (queue.length > 0) {
    const name = queue.pop()!;
    if (all.has(name)) continue;
    const entry = itemMap.get(name);
    if (!entry) continue; // unknown — will be fetched individually
    all.add(name);
    for (const dep of entry.registryDependencies ?? []) {
      if (!all.has(dep)) queue.push(dep);
    }
  }
  return [...all];
}

/** Resolve all registry dependencies recursively (accepts names or URLs) */
async function resolveAll(
  deps: string[],
  resolved: Map<string, RegistryItem>,
): Promise<void> {
  const indexItems = await fetchRegistryIndex();

  if (indexItems) {
    // Use index to resolve the full transitive dependency tree first,
    // then fetch individual component JSONs (for file content) in bulk.
    const bareNames = deps.filter((d) => !d.startsWith("http"));
    const urls = deps.filter((d) => d.startsWith("http"));

    // Resolve transitive deps from index
    const allNames = resolveTransitiveDeps(bareNames, indexItems);

    // Fetch each component's full JSON (with file content) — still needed
    for (const name of allNames) {
      if (resolved.has(name)) continue;
      const item = await fetchComponent(name);
      resolved.set(item.name, item);
    }

    // Handle URL deps the old way
    for (const url of urls) {
      const item = await fetchComponent(url);
      if (resolved.has(item.name)) continue;
      resolved.set(item.name, item);
      // URL deps may have further registryDependencies
      if (item.registryDependencies.length > 0) {
        await resolveAll(item.registryDependencies, resolved);
      }
    }
    return;
  }

  // Fallback: resolve one-by-one (original behavior)
  for (const dep of deps) {
    if (!dep.startsWith("http") && resolved.has(dep)) continue;

    const item = await fetchComponent(dep);

    if (resolved.has(item.name)) continue;
    resolved.set(item.name, item);

    if (item.registryDependencies.length > 0) {
      await resolveAll(item.registryDependencies, resolved);
    }
  }
}

/**
 * Alternative resolution path using the new registry module.
 * Resolves components into a topologically-sorted dependency tree.
 * Exposed for gradual migration — callers can opt in via this function.
 */
export async function resolveViaRegistryModule(
  names: string[],
  config: ProjectConfig,
  options?: { useCache?: boolean; baseUrl?: string },
): Promise<{ resolved: Map<string, RegistryItem>; warnings: string[] }> {
  clearRegistryCache();
  const tree = await resolveComponents(names, config, options);
  if (!tree) {
    return { resolved: new Map(), warnings: [] };
  }
  // Convert to the Map<string, RegistryItem> format add.ts expects
  const resolved = new Map<string, RegistryItem>();
  for (const item of tree.items) {
    resolved.set(item.name, item as RegistryItem);
  }
  return { resolved, warnings: tree.warnings };
}

/** Resolve a registry file's target path on disk */
function resolveFilePath(
  file: RegistryFile,
  config: ProjectConfig | null,
  cwd: string,
  componentsDir: string,
): string {
  if (config) {
    // Config-aware: derive target from config paths + filename
    const filename = path.basename(file.path);
    if (file.type === "registry:lib") {
      return path.join(config.libDir, filename);
    }
    // registry:ui and others → proto dir
    return path.join(config.protoDir, filename);
  }
  // No config (backward compat) — use componentsDir + file.path
  const filePath = file.target ?? file.path;
  return path.join(componentsDir, filePath);
}

/** Apply string-based transforms (e.g. icon library swap) to file content */
function applyContentTransforms(
  content: string,
  config: ProjectConfig | null,
): string {
  if (!config) return content;
  const iconLib = config.raw.iconLibrary;
  if (iconLib && iconLib !== DEFAULT_ICON_LIBRARY) {
    return transformIcons({ source: content, library: iconLib });
  }
  return content;
}

/** Extract export names from component source for import snippet */
function findExports(
  resolved: Map<string, RegistryItem>,
  components: string[],
): Array<{ component: string; names: string[] }> {
  const results: Array<{ component: string; names: string[] }> = [];

  for (const name of components) {
    const item = resolved.get(name);
    if (!item || !item.files[0]?.content) continue;

    const content = item.files[0].content;
    const matches = [
      ...content.matchAll(/export\s+(?:function|const)\s+(\w+)/g),
    ];
    if (matches.length === 0) continue;

    const names = matches.map((m) => m[1]);
    const display = names.length > 3 ? [...names.slice(0, 3), "..."] : names;
    results.push({ component: name, names: display });
  }

  return results;
}

/** Maximum number of concurrent registry fetches */
const MAX_CONCURRENCY = 6;

/**
 * Fetch multiple components in parallel with a concurrency limit.
 * Returns a map of successfully fetched items and an array of failures.
 */
export async function fetchComponentsParallel(
  names: string[],
  onProgress?: (completed: number, total: number) => void,
): Promise<{
  items: Map<string, RegistryItem>;
  failures: Array<{ name: string; error: string }>;
}> {
  const items = new Map<string, RegistryItem>();
  const failures: Array<{ name: string; error: string }> = [];
  let completed = 0;

  // Process in chunks of MAX_CONCURRENCY
  for (let i = 0; i < names.length; i += MAX_CONCURRENCY) {
    const chunk = names.slice(i, i + MAX_CONCURRENCY);
    const results = await Promise.allSettled(
      chunk.map(async (name) => {
        const item = await fetchComponent(name);
        return { name, item };
      }),
    );

    for (let j = 0; j < results.length; j++) {
      const result = results[j];
      completed++;
      if (result.status === "fulfilled") {
        items.set(result.value.item.name, result.value.item);
      } else {
        const errorMsg =
          result.reason instanceof Error
            ? result.reason.message
            : String(result.reason);
        failures.push({ name: chunk[j], error: errorMsg });
      }
      onProgress?.(completed, names.length);
    }
  }

  return { items, failures };
}

/**
 * Collect files that would conflict (already exist on disk) before writing.
 */
interface FileConflict {
  relPath: string;
  targetPath: string;
}

function collectConflicts(
  resolved: Map<string, RegistryItem>,
  config: ProjectConfig | null,
  cwd: string,
  componentsDir: string,
): FileConflict[] {
  const conflicts: FileConflict[] = [];

  for (const [, item] of resolved) {
    for (const file of item.files) {
      const rawPath = file.target ?? file.path;
      if (!isSafeTarget(rawPath, cwd)) continue;

      const targetPath = resolveFilePath(file, config, cwd, componentsDir);
      if (fs.existsSync(targetPath)) {
        const relPath = path.relative(cwd, targetPath);
        conflicts.push({ relPath, targetPath });
      }
    }
  }

  return conflicts;
}

/** Batch overwrite prompt — returns which action to take */
export type BatchOverwriteChoice =
  | "overwrite-all"
  | "skip-all"
  | "review-each"
  | "cancel";

export async function promptBatchOverwrite(
  conflicts: FileConflict[],
): Promise<BatchOverwriteChoice> {
  const fileList = conflicts.map((c) => c.relPath).join(", ");
  p.log.warn(
    `Found ${conflicts.length} existing file${conflicts.length === 1 ? "" : "s"} that would be overwritten:\n  ${fileList}`,
  );

  const choice = await p.select({
    message: "What would you like to do?",
    options: [
      { value: "overwrite-all" as const, label: "Overwrite all" },
      { value: "skip-all" as const, label: "Skip all existing" },
      { value: "review-each" as const, label: "Review each file" },
      { value: "cancel" as const, label: "Cancel" },
    ],
  });

  if (p.isCancel(choice)) return "cancel";
  return choice;
}

export async function add(
  componentsOrCwd: string[] | string,
  optionsOrComponents?: AddOptions | string[],
  maybeOptions?: AddOptions,
) {
  // Support both add(components, options) and add(cwd, components, options) signatures
  let cwd: string;
  let components: string[];
  let options: AddOptions;
  if (typeof componentsOrCwd === "string") {
    cwd = componentsOrCwd;
    components = (optionsOrComponents as string[]) ?? [];
    options = maybeOptions ?? {};
  } else {
    cwd = process.cwd();
    components = componentsOrCwd;
    options = (optionsOrComponents as AddOptions) ?? {};
  }

  verbose("config", `cwd: ${cwd}`);

  // --- Monorepo workspace selection ---
  if (!options.json && isMonorepoRoot(cwd)) {
    const targets = await getMonorepoTargets(cwd);
    const configured = targets.filter((t) => t.hasConfig);

    if (configured.length === 1) {
      // Auto-select the single configured workspace
      cwd = configured[0].path;
      verbose("monorepo", `Auto-selected workspace: ${configured[0].name}`);
    } else if (configured.length > 1) {
      const selected = await p.select({
        message: "Multiple configured workspaces found. Which one?",
        options: configured.map((t) => ({
          value: t.path,
          label: t.name,
        })),
      });
      if (p.isCancel(selected)) {
        p.cancel("Aborted.");
        return;
      }
      cwd = selected;
    } else if (targets.length > 0) {
      // No configured workspaces — suggest running init first
      p.log.error("No workspaces have prototyper.json configured.");
      p.log.info(
        `Run ${pc.cyan("bunx @prototyperco/cli init")} in a workspace first.`,
      );
      p.log.info(
        `Found workspaces: ${targets.map((t) => pc.dim(t.name)).join(", ")}`,
      );
      return;
    }
  }

  // --- Preflight checks ---
  if (!options.json) {
    const preflight = await preFlightAdd(cwd);
    if (preflight.errors.MISSING_DIR) {
      throw new PrototyperError(
        "No package.json found in this directory",
        "MISSING_DIR",
        { cwd },
        "Run `npm init` first, or change to a project directory.",
      );
    }
    if (preflight.errors.MISSING_CONFIG) {
      throw new PrototyperError(
        "No prototyper.json found",
        "MISSING_CONFIG",
        { cwd },
        "Run `bunx @prototyperco/cli init` first.",
      );
    }
    if (preflight.errors.INVALID_CONFIG) {
      throw new PrototyperError(
        "prototyper.json is invalid or cannot be parsed",
        "INVALID_CONFIG",
        { cwd },
        "Check prototyper.json for syntax errors, or run `bunx @prototyperco/cli init --force` to regenerate.",
      );
    }
  }

  // --- Load project config ---
  const config = loadConfig(cwd);
  verbose(
    "config",
    config
      ? `Loaded prototyper.json (format: ${config.format})`
      : "No config found",
  );

  // --- Special case: "compose" (or legacy "stream-ui") scaffolds a full compose integration ---
  const hasCompose =
    components.includes("compose") || components.includes("stream-ui");
  if (hasCompose) {
    components = components.filter((c) => c !== "compose" && c !== "stream-ui");
    await scaffoldComposeEndpoint({
      provider: options.provider,
      dryRun: options.dryRun,
      json: options.json,
    });
    // If compose was the only component, we're done
    if (components.length === 0) return;
  }

  // --- JSON mode ---
  if (options.json) {
    return addJson(cwd, components, options, config);
  }

  // Require config for interactive mode
  if (!config) {
    p.log.error(
      `No prototyper.json found. Run ${pc.cyan("bunx @prototyperco/cli init")} first.`,
    );
    return;
  }

  // --- --all: install everything ---
  if (options.all) {
    try {
      const index = await fetchIndex();
      components = index
        .filter((i) => i.name !== "utils" && i.name !== "index")
        .map((i) => i.name);
    } catch (err) {
      p.log.error(formatNetworkError(err));
      return;
    }
  }

  // --- Interactive picker or list mode ---
  if (components.length === 0) {
    let items: IndexItem[];
    try {
      const index = await fetchIndex();
      items = index.filter((i) => i.name !== "utils" && i.name !== "index");
    } catch (err) {
      p.log.error(formatNetworkError(err));
      p.log.info(`Browse at: ${pc.cyan("https://prototyper-ui.com/docs")}`);
      return;
    }

    const installedDir = getInstalledDir(config, resolveComponentsDir(cwd));
    const installed = getInstalledComponents(installedDir);

    // Non-interactive fallback (piped stdin)
    if (!process.stdin.isTTY) {
      p.intro(banner("Components"));
      const maxLen = Math.max(...items.map((i) => i.name.length));
      for (const item of items) {
        const marker = installed.has(item.name) ? pc.green("✓") : pc.dim("○");
        p.log.message(
          `${marker} ${pc.cyan(item.name.padEnd(maxLen + 2))}${pc.dim(item.description ?? "")}`,
        );
      }
      if (installed.size > 0) {
        p.log.info(
          `${installed.size} component${installed.size === 1 ? "" : "s"} installed`,
        );
      }
      p.log.info(
        `Usage: ${pc.cyan("prototyper-ui add <component> [component...]")}`,
      );
      return;
    }

    // Full TUI when running under Bun with a rich terminal
    const isBun = typeof (globalThis as any).Bun !== "undefined";
    if (isBun && isRichTerminal()) {
      const { launchTUI } = await import("./tui/app.js");
      const tuiItems = items.map((i) => ({
        name: i.name,
        description: i.description ?? "",
        installed: installed.has(i.name),
      }));
      const result = await launchTUI<{ selected?: string[] }>({
        initialRoute: { type: "add", items: tuiItems },
        standalone: true,
      });
      if (!result?.selected || result.selected.length === 0) {
        p.cancel("Cancelled.");
        return;
      }
      components = result.selected;
    } else {
      // Interactive: grouped multiselect if categories exist, flat otherwise
      p.intro(banner("Add Components"));

      const hasCategories = items.some((i) => i.category);

      if (hasCategories) {
        const groups: Record<
          string,
          Array<{ label: string; hint: string; value: string }>
        > = {};

        for (const item of items) {
          const cat = item.category || "Other";
          if (!groups[cat]) groups[cat] = [];
          groups[cat].push({
            label: item.name,
            hint: installed.has(item.name)
              ? "installed"
              : (item.description ?? ""),
            value: item.name,
          });
        }

        const selected = await p.groupMultiselect({
          message: "Which components would you like to add?",
          options: groups,
        });

        if (p.isCancel(selected)) {
          p.cancel("Cancelled.");
          return;
        }

        if ((selected as string[]).length === 0) {
          p.log.warn("No components selected.");
          return;
        }

        components = selected as string[];
      } else {
        const selected = await p.multiselect({
          message: "Which components would you like to add?",
          options: items.map((item) => ({
            label: item.name,
            hint: installed.has(item.name)
              ? "installed"
              : (item.description ?? ""),
            value: item.name,
          })),
        });

        if (p.isCancel(selected)) {
          p.cancel("Cancelled.");
          return;
        }

        if (selected.length === 0) {
          p.log.warn("No components selected.");
          return;
        }

        components = selected;
      }
    } // close non-Bun else block
  } else {
    p.intro(banner("Add Components"));
  }

  // --- Validate component names (URLs are allowed as-is) ---
  const invalidNames = components.filter(
    (c) => !c.startsWith("http") && !isValidComponentName(c),
  );
  if (invalidNames.length > 0) {
    p.log.error(
      `Invalid component name${invalidNames.length > 1 ? "s" : ""}: ${invalidNames.join(", ")}. Names must be lowercase kebab-case (e.g. "button", "number-field").`,
    );
    return;
  }

  // --- Resolve dependencies ---
  const resolved = new Map<string, RegistryItem>();

  const s = p.spinner();
  s.start("Resolving components");

  try {
    await resolveAll(components, resolved);
  } catch (err) {
    s.stop(pc.red("Failed"));
    const msg = formatNetworkError(err);
    p.log.error(msg);

    // Suggest fuzzy matches when a component is not found
    if (msg.includes("not found")) {
      try {
        const index = await fetchIndex();
        const names = index
          .filter((i) => i.name !== "utils" && i.name !== "index")
          .map((i) => i.name);
        for (const c of components) {
          if (c.startsWith("http")) continue;
          const suggestions = fuzzyMatch(c, names);
          if (suggestions.length > 0) {
            p.log.info(
              `Did you mean: ${suggestions.map((s) => pc.cyan(s)).join(", ")}?`,
            );
          }
        }
      } catch {
        // Cannot fetch index for suggestions — ignore
      }
    }
    return;
  }

  s.stop(
    `Resolved ${resolved.size} component${resolved.size === 1 ? "" : "s"}`,
  );

  // Report what will be installed
  const requested = new Set(components);
  const deps = [...resolved.keys()].filter((n) => !requested.has(n));
  if (deps.length > 0) {
    p.log.info(`Also installing dependencies: ${pc.dim(deps.join(", "))}`);
  }

  // Rich summary of resolved components
  if (isRichTerminal() && resolved.size > 0) {
    const listItems: ComponentListItem[] = [];
    const installedDir = getInstalledDir(
      config,
      resolveComponentsDir(cwd, options.dir),
    );
    const alreadyInstalled = getInstalledComponents(installedDir);
    for (const [name, item] of resolved) {
      listItems.push({
        name,
        description: item.description ?? "",
        category: (item as RegistryItem & { category?: string }).category ?? "",
        installed: alreadyInstalled.has(name),
      });
    }
    p.log.message(
      renderComponentList(listItems, {
        grouped: listItems.some((i) => i.category),
      }),
    );
  }

  // --- Dry-run mode: collect and display what would happen, then exit ---
  if (options.dryRun) {
    const result = dryRunAdd({ cwd, resolved, dir: options.dir });
    for (const line of formatDryRun(result)) {
      p.log.message(line);
    }
    p.outro("Dry-run complete.");
    return;
  }

  // --- Write files (with batch overwrite prompt) ---
  const componentsDir = resolveComponentsDir(cwd, options.dir);
  const allDeps = new Set<string>();
  const allDevDeps = new Set<string>();
  const written: string[] = [];
  const catalogEntries: Array<{
    name: string;
    description?: string;
    catalog: CatalogData;
  }> = [];

  // Batch overwrite: collect all conflicts upfront
  let skipSet = new Set<string>();
  let overwriteAll = options.force ?? false;

  if (!options.force) {
    const conflicts = collectConflicts(resolved, config, cwd, componentsDir);
    if (conflicts.length > 0) {
      const choice = await promptBatchOverwrite(conflicts);
      verbose("overwrite", `Batch choice: ${choice}`);

      switch (choice) {
        case "overwrite-all":
          overwriteAll = true;
          break;
        case "skip-all":
          skipSet = new Set(conflicts.map((c) => c.targetPath));
          break;
        case "review-each":
          // Will be handled per-file below
          break;
        case "cancel":
          p.cancel("Cancelled.");
          return;
      }
    }
  }

  for (const [, item] of resolved) {
    for (const dep of item.dependencies) allDeps.add(dep);
    for (const dep of item.devDependencies) allDevDeps.add(dep);

    for (const file of item.files) {
      const rawPath = file.target ?? file.path;

      // Safety check: reject paths that escape the project directory
      if (!isSafeTarget(rawPath, cwd)) {
        p.log.error(
          `Unsafe file path "${rawPath}" in component "${item.name}" — skipped`,
        );
        continue;
      }

      const targetPath = resolveFilePath(file, config, cwd, componentsDir);
      const relPath = path.relative(cwd, targetPath);

      verbose("write", `${relPath} → ${targetPath}`);

      // Handle existing files with batch or per-file logic
      if (fs.existsSync(targetPath) && !overwriteAll) {
        if (skipSet.has(targetPath)) {
          verbose("write", `Skipped (batch skip) ${relPath}`);
          p.log.warn(`Skipped ${relPath}`);
          continue;
        }

        // "review-each" mode: per-file prompt
        if (!options.force) {
          const overwrite = await p.confirm({
            message: `${relPath} already exists. Overwrite?`,
            initialValue: false,
          });
          if (p.isCancel(overwrite) || !overwrite) {
            p.log.warn(`Skipped ${relPath}`);
            continue;
          }
        }
      }

      try {
        const dir = path.dirname(targetPath);
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
        const transformedContent = applyContentTransforms(file.content, config);
        fs.writeFileSync(targetPath, transformedContent, "utf-8");
        p.log.success(`Created ${relPath}`);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        p.log.error(`Could not write to ${relPath}: ${msg}`);
        process.exitCode = 1;
        return;
      }
      written.push(relPath);
    }

    // Collect catalog entries
    if (item.catalog) {
      catalogEntries.push({
        name: item.name,
        description: item.description,
        catalog: item.catalog,
      });
    }
  }

  // --- Update local manifest ---
  if (config) {
    const manifest = readManifest(cwd);
    for (const [, item] of resolved) {
      if (item.type !== "registry:ui") continue;
      const mainFile = item.files[0];
      if (mainFile?.content) {
        manifest.installed[item.name] = {
          version: VERSION,
          hash: computeHash(mainFile.content),
          customized: false,
        };
      }
    }
    writeManifest(cwd, manifest);
  }

  // --- Update catalog ---
  if (catalogEntries.length > 0 && config?.compose?.catalog === "auto") {
    updateCatalogFile(config.catalogPath, catalogEntries);
    p.log.success(`Updated ${path.relative(cwd, config.catalogPath)}`);
  }

  // --- Compose bridge: generate wrappers + merge catalog ---
  if (catalogEntries.length > 0 && config?.compose) {
    const bridgeFiles = writeComposeBridge(config, cwd, catalogEntries);
    if (bridgeFiles.length > 0) {
      p.log.success(
        `Generated ${bridgeFiles.length} Compose wrapper${bridgeFiles.length === 1 ? "" : "s"}`,
      );
    }
  }

  // --- Install dependencies ---
  if (allDeps.size > 0 || allDevDeps.size > 0) {
    const pm = detectPackageManager(cwd);
    const sortedDeps = [...allDeps].sort();
    const sortedDevDeps = [...allDevDeps].sort();
    const depCmd =
      sortedDeps.length > 0 ? `${addCommand(pm)} ${sortedDeps.join(" ")}` : "";
    const devDepCmd =
      sortedDevDeps.length > 0
        ? `${addCommand(pm)} -D ${sortedDevDeps.join(" ")}`
        : "";

    verbose("deps", `Dependencies: ${sortedDeps.join(", ") || "none"}`);
    verbose("deps", `Dev dependencies: ${sortedDevDeps.join(", ") || "none"}`);

    // In no-install mode, just print the commands
    if (options.install === false) {
      if (depCmd) p.log.info(`Install dependencies: ${pc.cyan(depCmd)}`);
      if (devDepCmd)
        p.log.info(`Install dev dependencies: ${pc.cyan(devDepCmd)}`);
    } else {
      // Prompt to install (skip prompt if --force)
      let shouldInstall = options.force ?? false;
      if (!shouldInstall) {
        const confirm = await p.confirm({
          message: "Install dependencies?",
        });
        shouldInstall = !p.isCancel(confirm) && !!confirm;
      }

      if (shouldInstall) {
        const depSpinner = p.spinner();
        depSpinner.start(`Installing dependencies with ${pm}`);
        try {
          if (sortedDeps.length > 0) {
            execFileSync(pm, ["add", ...sortedDeps], { cwd, stdio: "pipe" });
          }
          if (sortedDevDeps.length > 0) {
            execFileSync(pm, ["add", "-D", ...sortedDevDeps], {
              cwd,
              stdio: "pipe",
            });
          }
          depSpinner.stop("Dependencies installed");
        } catch {
          depSpinner.stop(pc.yellow("Automatic install failed"));
          p.log.warn("Install manually:");
          if (depCmd) p.log.message(`  ${pc.cyan(depCmd)}`);
          if (devDepCmd) p.log.message(`  ${pc.cyan(devDepCmd)}`);
        }
      } else {
        p.log.info("Install dependencies manually:");
        if (depCmd) p.log.message(`  ${pc.cyan(depCmd)}`);
        if (devDepCmd) p.log.message(`  ${pc.cyan(devDepCmd)}`);
      }
    }
  }

  // --- Import snippet ---
  {
    const importAlias = config ? config.raw.aliases.proto : "@/components/ui";
    const exports = findExports(resolved, components);
    if (exports.length > 0) {
      p.note(
        exports
          .map(
            (e) =>
              `import { ${e.names.join(", ")} } from "${importAlias}/${e.component}"`,
          )
          .join("\n"),
        "Import",
      );
    }
  }

  // --- Silent skill refresh (non-blocking) ---
  maybeUpdateSkills().catch(() => {});

  // --- Version check ---
  const vc = await checkForUpdate();
  if (vc?.needsUpdate) {
    p.log.message(
      pc.dim(`Update available: ${vc.current} → ${pc.cyan(vc.latest)}`),
    );
  }

  p.outro("Done!");
}

// --- JSON mode ---

async function addJson(
  cwd: string,
  components: string[],
  options: AddOptions,
  config: ProjectConfig | null,
) {
  function handleJsonError(
    payload: Record<string, unknown> | Error,
  ): never | void {
    let errorPayload: Record<string, unknown>;

    if (payload instanceof Error) {
      errorPayload = { error: payload.message };
    } else {
      errorPayload = payload;
    }

    if (options.silent) {
      const message =
        typeof errorPayload.error === "string"
          ? errorPayload.error
          : "Add failed";
      throw new Error(message);
    }

    console.log(JSON.stringify(errorPayload));
  }

  const componentsDir = resolveComponentsDir(cwd, options.dir);

  // Require config — error if missing
  if (!config) {
    const err = new PrototyperError(
      "No prototyper.json found",
      "CONFIG_NOT_FOUND",
      { cwd },
      "Run `bunx @prototyperco/cli init` first",
    );
    return handleJsonError(err);
  }

  // --all in JSON mode
  if (options.all && components.length === 0) {
    try {
      const index = await fetchIndex();
      components = index
        .filter((i) => i.name !== "utils" && i.name !== "index")
        .map((i) => i.name);
    } catch (err) {
      return handleJsonError({ error: formatNetworkError(err) });
    }
  }

  // List mode: no components specified
  if (components.length === 0) {
    try {
      const index = await fetchIndex();
      const items = index.filter(
        (i) => i.name !== "utils" && i.name !== "index",
      );
      const installedDir = getInstalledDir(config, componentsDir);
      const installed = getInstalledComponents(installedDir);
      const result = items.map((item) => ({
        name: item.name,
        description: item.description ?? "",
        category: item.category ?? "",
        installed: installed.has(item.name),
      }));
      if (!options.silent) {
        console.log(JSON.stringify({ components: result }, null, 2));
      }
      return { components: result };
    } catch (err) {
      return handleJsonError({ error: formatNetworkError(err) });
    }
  }

  // Validate component names in JSON mode too (URLs are allowed as-is)
  const invalidJsonNames = components.filter(
    (c) => !c.startsWith("http") && !isValidComponentName(c),
  );
  if (invalidJsonNames.length > 0) {
    return handleJsonError({
      error: `Invalid component names: ${invalidJsonNames.join(", ")}`,
    });
  }

  // Install mode: use parallel fetching
  const resolved = new Map<string, RegistryItem>();
  try {
    const { items, failures } = await fetchComponentsParallel(components);

    if (failures.length > 0) {
      const failedNames = failures
        .map((f) => `${f.name}: ${f.error}`)
        .join("; ");
      if (items.size === 0) {
        return handleJsonError({ error: `All fetches failed: ${failedNames}` });
      }
      verbose("fetch", `Partial failures: ${failedNames}`);
    }

    for (const [name, item] of items) {
      resolved.set(name, item);
    }

    // Resolve transitive dependencies
    for (const [, item] of items) {
      if (item.registryDependencies.length > 0) {
        await resolveAll(item.registryDependencies, resolved);
      }
    }
  } catch (err) {
    return handleJsonError({ error: formatNetworkError(err) });
  }

  // --- Dry-run mode in JSON: use structured output ---
  if (options.dryRun) {
    const result = dryRunAdd({ cwd, resolved, dir: options.dir });
    if (!options.silent) {
      console.log(formatDryRunJson(result));
    }
    return result;
  }

  const allDeps = new Set<string>();
  const allDevDeps = new Set<string>();
  const installed: string[] = [];
  const catalogEntries: Array<{
    name: string;
    description?: string;
    catalog: CatalogData;
  }> = [];

  for (const [name, item] of resolved) {
    for (const dep of item.dependencies) allDeps.add(dep);
    for (const dep of item.devDependencies) allDevDeps.add(dep);

    for (const file of item.files) {
      const rawPath = file.target ?? file.path;

      // Safety check: reject paths that escape the project directory
      if (!isSafeTarget(rawPath, cwd)) {
        continue;
      }

      const targetPath = resolveFilePath(file, config, cwd, componentsDir);
      try {
        const dir = path.dirname(targetPath);
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
        const transformedContent = applyContentTransforms(file.content, config);
        fs.writeFileSync(targetPath, transformedContent, "utf-8");
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        const relPath = path.relative(cwd, targetPath);
        process.exitCode = 1;
        return handleJsonError({
          error: `Could not write to ${relPath}: ${msg}`,
        });
      }
    }

    // Collect catalog entries
    if (item.catalog) {
      catalogEntries.push({
        name: item.name,
        description: item.description,
        catalog: item.catalog,
      });
    }

    installed.push(name);
  }

  // Update local manifest in JSON mode
  if (config) {
    const manifest = readManifest(cwd);
    for (const [, item] of resolved) {
      if (item.type !== "registry:ui") continue;
      const mainFile = item.files[0];
      if (mainFile?.content) {
        manifest.installed[item.name] = {
          version: VERSION,
          hash: computeHash(mainFile.content),
          customized: false,
        };
      }
    }
    writeManifest(cwd, manifest);
  }

  // Update catalog if auto mode
  if (catalogEntries.length > 0 && config.compose?.catalog === "auto") {
    updateCatalogFile(config.catalogPath, catalogEntries);
  }

  // Compose bridge: generate wrappers + merge catalog (JSON mode)
  if (catalogEntries.length > 0 && config.compose) {
    writeComposeBridge(config, cwd, catalogEntries);
  }

  // Silent skill refresh (non-blocking)
  maybeUpdateSkills().catch(() => {});

  const result = {
    installed,
    dependencies: [...allDeps].sort(),
    devDependencies: [...allDevDeps].sort(),
  };

  if (!options.silent) {
    console.log(JSON.stringify(result, null, 2));
  }

  return result;
}
