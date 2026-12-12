/**
 * `prototyper-ui browse` — interactive component catalog browser.
 * Launches the React/OpenTUI shell when available.
 * Falls back to a plain list when not in a rich terminal.
 */

import * as p from "@clack/prompts";
import pc from "picocolors";
import { BASE_URL, banner, formatNetworkError } from "./utils.js";
import { loadConfig } from "./config.js";
import { isRichTerminal } from "./ui/renderer.js";
import { verbose } from "./verbose.js";
import {
  fetchIndex as fetchRegistryIndex,
  type IndexItem as RegistryIndexItem,
} from "./registry/registry-fetcher.js";
import { getInstalledComponents } from "./installed.js";

interface BrowseComponentInfo {
  name: string;
  description?: string;
  category?: string;
  installed?: boolean;
  registryDependencies?: string[];
  importPath?: string;
}

/** Convert index items to BrowseComponentInfo array. */
function indexToBrowseComponents(
  items: RegistryIndexItem[],
): BrowseComponentInfo[] {
  return items
    .filter((c) => c.name !== "utils" && c.name !== "index")
    .map((c) => ({
      name: c.name,
      description: c.description,
      category: c.category,
      registryDependencies: c.registryDependencies,
      importPath: `@/components/proto/${c.name}`,
    }));
}

/** Detect installed components by checking the proto directory. */
function getInstalledSet(cwd: string): Set<string> {
  const config = loadConfig(cwd);
  if (!config) return new Set();
  return getInstalledComponents(config.protoDir);
}

export async function browse(): Promise<void> {
  // Check for Bun + rich terminal for full TUI
  const isBun = typeof (globalThis as any).Bun !== "undefined";
  const canUseTUI = isBun && isRichTerminal();

  if (canUseTUI) {
    const { launchTUI } = await import("./tui/app.js");
    await launchTUI({ initialRoute: { type: "browse" }, standalone: true });
    return;
  }

  const cwd = process.cwd();

  // Fetch component data
  let components: BrowseComponentInfo[];

  const s = p.spinner();
  s.start("Fetching component catalog");

  try {
    const indexItems = await fetchRegistryIndex();
    if (indexItems) {
      components = indexToBrowseComponents(indexItems);
    } else {
      // Direct fallback
      const url = `${BASE_URL}/r/index.json`;
      verbose("browse", `GET ${url} (fallback)`);
      const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
      if (!res.ok)
        throw new Error(`Failed to fetch index (HTTP ${res.status})`);
      const index = (await res.json()) as RegistryIndexItem[];
      components = indexToBrowseComponents(index);
    }
  } catch (err) {
    s.stop(pc.red("Failed"));
    p.log.error(formatNetworkError(err));
    return;
  }

  // Mark installed components
  const installed = getInstalledSet(cwd);
  for (const c of components) {
    c.installed = installed.has(c.name);
  }

  s.stop(`Loaded ${components.length} components`);

  // Fallback: plain text list
  p.intro(banner("Component Browser"));

  const hasCategories = components.some((c) => c.category);
  if (hasCategories) {
    const groups = new Map<string, BrowseComponentInfo[]>();
    for (const c of components) {
      const cat = c.category || "Other";
      if (!groups.has(cat)) groups.set(cat, []);
      groups.get(cat)!.push(c);
    }

    for (const [category, items] of groups) {
      p.log.message(pc.bold(`\n  ${category}`));
      for (const item of items.sort((a, b) => a.name.localeCompare(b.name))) {
        const marker = item.installed ? pc.green("\u2713") : pc.dim("\u25CB");
        const desc = item.description
          ? pc.dim(` \u2014 ${item.description}`)
          : "";
        p.log.message(`  ${marker} ${pc.cyan(item.name)}${desc}`);
      }
    }
  } else {
    for (const item of components.sort((a, b) =>
      a.name.localeCompare(b.name),
    )) {
      const marker = item.installed ? pc.green("\u2713") : pc.dim("\u25CB");
      const desc = item.description
        ? pc.dim(` \u2014 ${item.description}`)
        : "";
      p.log.message(`  ${marker} ${pc.cyan(item.name)}${desc}`);
    }
  }

  p.log.info(
    `\n  ${installed.size} installed  |  ${components.length - installed.size} available`,
  );
  p.log.info(`  Install: ${pc.cyan("prototyper-ui add <component>")}`);
  p.log.info(`  Docs: ${pc.cyan("https://prototyper-ui.com/docs")}`);
  p.outro("");
}
