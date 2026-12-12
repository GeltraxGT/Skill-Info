import fs from "node:fs";
import path from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { banner, BASE_URL, fuzzyMatch } from "./utils.js";
import { isRichTerminal, renderComponentCard } from "./ui/index.js";
import { isBunRuntime } from "./ui/renderer.js";

interface InspectOptions {
  json?: boolean;
}

interface RegistryItem {
  name: string;
  type: string;
  description?: string;
  category?: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files: { path: string; type: string }[];
}

interface InspectResult {
  name: string;
  description: string;
  category: string;
  sourcePath: string;
  installed: boolean;
  customized: boolean;
  variants: Record<string, string[]>;
  tokenDependencies: string[];
  baseUiPrimitive: string | null;
  exports: string[];
  usedBy: string[];
  dependencies: string[];
  registryDependencies: string[];
}

/** Fetch the registry index from the docs site or local public directory. */
async function fetchRegistry(): Promise<RegistryItem[]> {
  const res = await fetch(`${BASE_URL}/r/index.json`, {
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`Failed to fetch registry: ${res.status}`);
  return res.json() as Promise<RegistryItem[]>;
}

/** Fetch the full source code of a component from the registry. */
async function fetchComponentSource(name: string): Promise<string> {
  const res = await fetch(`${BASE_URL}/r/${name}.json`, {
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok)
    throw new Error(`Failed to fetch component ${name}: ${res.status}`);
  const data = (await res.json()) as { files?: { content?: string }[] };
  return data.files?.[0]?.content ?? "";
}

/** Parse CVA variant names and their options from component source. */
function parseCvaVariants(source: string): Record<string, string[]> {
  const variants: Record<string, string[]> = {};

  // Find the variants block inside cva(...)
  const cvaMatch = source.match(/cva\s*\(\s*\[?[\s\S]*?\]?\s*,\s*\{/);
  if (!cvaMatch) return variants;

  // Find the variants: { ... } block
  const variantsStart = source.indexOf("variants:", cvaMatch.index!);
  if (variantsStart === -1) return variants;

  // Extract the variants block by tracking braces
  let depth = 0;
  let started = false;
  let blockStart = 0;
  for (let i = variantsStart; i < source.length; i++) {
    if (source[i] === "{") {
      if (!started) {
        started = true;
        blockStart = i + 1;
      }
      depth++;
    } else if (source[i] === "}") {
      depth--;
      if (started && depth === 0) {
        const block = source.slice(blockStart, i);
        // Parse each variant group: name: { key1: ..., key2: ... }
        const variantGroupRe = /(\w[\w-]*)\s*:\s*\{/g;
        let groupMatch;
        while ((groupMatch = variantGroupRe.exec(block)) !== null) {
          const groupName = groupMatch[1];
          // Find keys inside this group
          let groupDepth = 1;
          let j = groupMatch.index! + groupMatch[0].length;
          const groupBlockStart = j;
          while (j < block.length && groupDepth > 0) {
            if (block[j] === "{") groupDepth++;
            else if (block[j] === "}") groupDepth--;
            j++;
          }
          const groupBlock = block.slice(groupBlockStart, j - 1);
          // Extract keys (variant option names)
          const keys: string[] = [];
          const keyRe = /(?:^|,)\s*"?([\w-]+)"?\s*:/gm;
          let keyMatch;
          while ((keyMatch = keyRe.exec(groupBlock)) !== null) {
            keys.push(keyMatch[1]);
          }
          if (keys.length > 0) {
            variants[groupName] = keys;
          }
        }
        break;
      }
    }
  }

  return variants;
}

/** Find CSS custom property references (--token-name) in source. */
function parseTokenDependencies(source: string): string[] {
  const tokens = new Set<string>();
  // Match var(--name) patterns
  const varRe = /var\(--([a-z][\w-]*)\)/g;
  let match;
  while ((match = varRe.exec(source)) !== null) {
    tokens.add(`--${match[1]}`);
  }
  // Match oklch(var(--name)) and similar patterns
  // Also match direct references like --primary in class names
  const classTokenRe = /(?:bg|text|border|ring|shadow|color)-(\w[\w-]*)/g;
  while ((match = classTokenRe.exec(source)) !== null) {
    // Map Tailwind utility classes to their token names
    const name = match[1];
    if (
      name.match(
        /^(primary|secondary|destructive|muted|accent|success|warning|info|surface|background|foreground|border|ring|card|popover|overlay|field)/,
      )
    ) {
      tokens.add(`--${name}`);
    }
  }
  return [...tokens].sort();
}

/** Find @base-ui/react imports. */
function parseBaseUiPrimitive(source: string): string | null {
  const importRe = /@base-ui\/react\/(\w[\w-]*)/g;
  const primitives: string[] = [];
  let match;
  while ((match = importRe.exec(source)) !== null) {
    primitives.push(match[1]);
  }
  if (primitives.length === 0) {
    // Try alternate import pattern
    const altRe = /from\s+["']@base-ui\/react["']/;
    if (altRe.test(source)) return "base-ui (barrel import)";
    return null;
  }
  return primitives
    .map((p) =>
      p
        .split("-")
        .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
        .join(""),
    )
    .join(", ");
}

/** Find export statements in source. */
function parseExports(source: string): string[] {
  const exports: string[] = [];
  // Named exports: export { Foo, Bar }
  const namedRe = /export\s*\{([^}]+)\}/g;
  let match;
  while ((match = namedRe.exec(source)) !== null) {
    const names = match[1].split(",").map((s) =>
      s
        .trim()
        .split(/\s+as\s+/)
        .pop()!
        .trim(),
    );
    exports.push(...names.filter(Boolean));
  }
  // Direct exports: export function Foo, export const Foo, export type Foo
  const directRe = /export\s+(?:function|const|let|type|interface)\s+(\w+)/g;
  while ((match = directRe.exec(source)) !== null) {
    exports.push(match[1]);
  }
  // Default export
  if (/export\s+default\s/.test(source)) {
    exports.push("default");
  }
  return [...new Set(exports)];
}

/** Detect if a component is installed locally. */
function detectInstallation(
  name: string,
  cwd: string,
): { installed: boolean; customized: boolean; localPath: string | null } {
  const candidates = [
    path.join(cwd, "components", "ui", `${name}.tsx`),
    path.join(cwd, "components", "proto", `${name}.tsx`),
    path.join(cwd, "src", "components", "ui", `${name}.tsx`),
    path.join(cwd, "src", "components", "proto", `${name}.tsx`),
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      // Check if it's customized (not just a re-export)
      const content = fs.readFileSync(candidate, "utf-8");
      const isReExport = /^export\s+\{.*\}\s+from\s+["']@prototyper/.test(
        content.trim(),
      );
      return {
        installed: true,
        customized: !isReExport,
        localPath: candidate,
      };
    }
  }

  return { installed: false, customized: false, localPath: null };
}

/** Find which other components depend on this one via registryDependencies. */
function findUsedBy(name: string, registry: RegistryItem[]): string[] {
  return registry
    .filter(
      (item) =>
        item.type === "registry:ui" &&
        item.registryDependencies?.includes(name),
    )
    .map((item) => item.name)
    .sort();
}

export async function inspect(
  nameArg: string,
  options: InspectOptions = {},
): Promise<void> {
  const name = nameArg?.trim().toLowerCase();

  if (!name) {
    if (!options.json) {
      p.log.error(
        "Please provide a component name. Usage: prototyper-ui inspect <name>",
      );
    } else {
      console.log(JSON.stringify({ error: "No component name provided" }));
    }
    return;
  }

  if (!options.json) {
    p.intro(banner("Inspect"));
  }

  // Fetch registry
  let registry: RegistryItem[];
  try {
    registry = await fetchRegistry();
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (options.json) {
      console.log(JSON.stringify({ error: msg }));
    } else {
      p.log.error(`Could not fetch registry: ${msg}`);
    }
    return;
  }

  const uiComponents = registry.filter((r) => r.type === "registry:ui");
  const item = uiComponents.find((r) => r.name === name);

  if (!item) {
    const allNames = uiComponents.map((r) => r.name);
    const suggestions = fuzzyMatch(name, allNames);
    const hint =
      suggestions.length > 0 ? ` Did you mean: ${suggestions.join(", ")}?` : "";
    if (options.json) {
      console.log(
        JSON.stringify({ error: `Component "${name}" not found.${hint}` }),
      );
    } else {
      p.log.error(`Component "${name}" not found.${hint}`);
    }
    return;
  }

  // Fetch source code
  let source: string;
  try {
    source = await fetchComponentSource(name);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (options.json) {
      console.log(JSON.stringify({ error: `Could not fetch source: ${msg}` }));
    } else {
      p.log.error(`Could not fetch source: ${msg}`);
    }
    return;
  }

  const cwd = process.cwd();
  const installation = detectInstallation(name, cwd);
  const variants = parseCvaVariants(source);
  const tokenDeps = parseTokenDependencies(source);
  const primitive = parseBaseUiPrimitive(source);
  const exports = parseExports(source);
  const usedBy = findUsedBy(name, registry);

  const result: InspectResult = {
    name: item.name,
    description: item.description ?? "",
    category: item.category ?? "Unknown",
    sourcePath: item.files[0]?.path ?? "",
    installed: installation.installed,
    customized: installation.customized,
    variants,
    tokenDependencies: tokenDeps,
    baseUiPrimitive: primitive,
    exports,
    usedBy,
    dependencies: item.dependencies ?? [],
    registryDependencies: item.registryDependencies ?? [],
  };

  if (options.json) {
    console.log(JSON.stringify(result, null, 2));
    return;
  }

  if (isRichTerminal()) {
    const importPath = `@/components/proto/${name}`;

    // Use full TUI when running under Bun
    if (isBunRuntime()) {
      const { launchTUI } = await import("./tui/app.js");
      await launchTUI({
        initialRoute: {
          type: "inspect",
          items: [
            {
              name: result.name,
              description: result.description,
              category: result.category,
              installed: result.installed,
              customized: result.customized,
              variants,
              tokenDependencies: tokenDeps,
              baseUiPrimitive: primitive,
              exports,
              usedBy,
              importPath,
              registryDependencies: result.registryDependencies,
            },
          ],
        },
        standalone: true,
      });
      return;
    }

    // Rich terminal: bordered component card
    console.log(
      renderComponentCard(
        {
          name: result.name,
          description: result.description,
          variants,
          props: exports.map((e) => ({
            name: e,
            type: "export",
            optional: false,
          })),
          events: [],
          baseUI: primitive ?? undefined,
          importPath,
        },
        { compact: false },
      ),
    );
    p.outro("Done");
    return;
  }

  // Plain text fallback
  const titleCase = name
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("");

  p.log.info(`${pc.bold(titleCase)} ${pc.dim(`(${result.category})`)}`);
  if (result.description) {
    p.log.message(pc.dim(result.description));
  }

  p.log.message("");
  p.log.message(`${pc.bold("Source:")} ${result.sourcePath}`);

  // Installation status
  if (installation.installed) {
    const status = installation.customized
      ? "installed (customized)"
      : "installed";
    p.log.success(`Status: ${status}`);
  } else {
    p.log.message(`${pc.bold("Status:")} not installed`);
  }

  // Variants
  if (Object.keys(variants).length > 0) {
    p.log.message("");
    p.log.message(pc.bold("Variants (CVA):"));
    for (const [variantName, options] of Object.entries(variants)) {
      p.log.message(`  ${pc.cyan(variantName)}: ${options.join(" | ")}`);
    }
  }

  // Token dependencies
  if (tokenDeps.length > 0) {
    p.log.message("");
    p.log.message(pc.bold("Token Dependencies:"));
    for (const token of tokenDeps) {
      p.log.message(`  ${pc.yellow(token)}`);
    }
  }

  // Base UI primitive
  if (primitive) {
    p.log.message("");
    p.log.message(`${pc.bold("Base UI Primitive:")} ${primitive}`);
  }

  // Exports
  if (exports.length > 0) {
    p.log.message("");
    p.log.message(`${pc.bold("Exports:")} ${exports.join(", ")}`);
  }

  // Dependencies
  if (result.dependencies.length > 0) {
    p.log.message(
      `${pc.bold("Dependencies:")} ${result.dependencies.join(", ")}`,
    );
  }
  if (result.registryDependencies.length > 0) {
    p.log.message(
      `${pc.bold("Registry Dependencies:")} ${result.registryDependencies.join(", ")}`,
    );
  }

  // Used by
  if (usedBy.length > 0) {
    p.log.message("");
    p.log.message(
      `${pc.bold("Used by:")} ${usedBy.length} component${usedBy.length === 1 ? "" : "s"} (${usedBy.join(", ")})`,
    );
  }

  p.outro("Done");
}
