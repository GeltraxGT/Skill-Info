import fs from "fs";
import path from "path";
import { registry } from "../registry/registry";

const ROOT = process.cwd();
const REGISTRY_PATH = path.join(ROOT, "registry");
const PUBLIC_R = path.join(ROOT, "public/r");
const REGISTRY_URL = "https://prototyper-ui.com/r";

// Path to packages/ui source (monorepo sibling)
const PACKAGES_UI_SRC = path.resolve(ROOT, "../../packages/ui/src");

// ---------------------------------------------------------------------------
// Detect bare re-exports and resolve actual source from packages/ui
// ---------------------------------------------------------------------------
const RE_EXPORT_PATTERN =
  /^(\s*export\s+\{[^}]*\}\s+from\s+["']@prototyperco\/ui(?:\/(?:components|lib)\/[^"']+)?["']\s*;?\s*)+$/;

function isBareReExport(content: string): boolean {
  const filtered = content
    .split("\n")
    .filter((l) => {
      const trimmed = l.trim();
      return (
        trimmed.length > 0 &&
        !trimmed.startsWith("//") &&
        trimmed !== '"use client";' &&
        trimmed !== '"use client"' &&
        trimmed !== "'use client';" &&
        trimmed !== "'use client'"
      );
    })
    .join(" ");
  return filtered.length > 0 && RE_EXPORT_PATTERN.test(filtered);
}

/**
 * Given a registry file path like "ui/button.tsx" or "lib/utils.ts",
 * resolve the real source from packages/ui/src and transform imports.
 */
function resolveSourceFromPackage(filePath: string): string | null {
  let pkgSourcePath: string;
  if (filePath.startsWith("ui/")) {
    const fileName = filePath.slice(3);
    pkgSourcePath = path.join(PACKAGES_UI_SRC, "components", fileName);
  } else if (filePath.startsWith("lib/")) {
    const fileName = filePath.slice(4);
    pkgSourcePath = path.join(PACKAGES_UI_SRC, "lib", fileName);
  } else {
    return null;
  }

  if (!fs.existsSync(pkgSourcePath)) {
    return null;
  }

  let source = fs.readFileSync(pkgSourcePath, "utf8");

  // Transform import paths from packages/ui conventions to registry conventions:
  // ../lib/utils  → @/registry/lib/utils
  // ../lib/color-utils → @/registry/lib/color-utils
  source = source.replace(
    /from\s+["']\.\.\/lib\/([^"']+)["']/g,
    'from "@/registry/lib/$1"',
  );

  // ./button → @/registry/ui/button (sibling component imports)
  source = source.replace(
    /from\s+["']\.\/([^"']+)["']/g,
    'from "@/registry/ui/$1"',
  );

  return source;
}

// ---------------------------------------------------------------------------
// Catalog parsing helpers (from build-catalog.ts)
// ---------------------------------------------------------------------------

/** Extract the `props: z.object(...)` source, handling nested parens and chains. */
function extractPropsSource(content: string): string | null {
  const propsIdx = content.indexOf("props:");
  if (propsIdx === -1) return null;

  const zIdx = content.indexOf("z.object(", propsIdx);
  if (zIdx === -1) return null;

  let depth = 0;
  let i = content.indexOf("(", zIdx);
  const start = zIdx;

  for (; i < content.length; i++) {
    if (content[i] === "(") depth++;
    else if (content[i] === ")") {
      depth--;
      if (depth === 0) break;
    }
  }
  if (depth !== 0) return null;

  let end = i + 1;
  while (end < content.length) {
    const rest = content.slice(end);
    const chainMatch = rest.match(/^\s*\.(\w+)\(/);
    if (!chainMatch) break;
    const openParen = end + chainMatch[0].indexOf("(");
    depth = 0;
    let j = openParen;
    for (; j < content.length; j++) {
      if (content[j] === "(") depth++;
      else if (content[j] === ")") {
        depth--;
        if (depth === 0) break;
      }
    }
    if (depth !== 0) break;
    end = j + 1;
  }

  return content.slice(start, end);
}

/** Parse a JS array literal like `["a", "b"]` into a string array. */
function parseJsArray(str: string): string[] {
  try {
    return JSON.parse(str);
  } catch {
    const matches = str.match(/["']([^"']+)["']/g);
    return matches ? matches.map((m) => m.slice(1, -1)) : [];
  }
}

/** Extract a balanced `{ ... }` block following a key like `example:`. */
function extractBalancedObject(content: string, key: string): string | null {
  const keyIdx = content.indexOf(key);
  if (keyIdx === -1) return null;

  const braceIdx = content.indexOf("{", keyIdx + key.length);
  if (braceIdx === -1) return null;

  let depth = 0;
  let inString: string | null = null;

  for (let i = braceIdx; i < content.length; i++) {
    const ch = content[i];
    const prev = i > 0 ? content[i - 1] : "";

    if (inString) {
      if (ch === inString && prev !== "\\") inString = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      inString = ch;
      continue;
    }
    if (ch === "{" || ch === "[") depth++;
    else if (ch === "}" || ch === "]") {
      depth--;
      if (depth === 0) return content.slice(braceIdx, i + 1);
    }
  }
  return null;
}

/** Try to parse a JS object literal into a plain object (JSON-safe only). */
function tryParseJsObject(str: string): Record<string, unknown> | undefined {
  try {
    // Convert JS object literal syntax to valid JSON:
    // - unquoted keys → quoted keys
    // - single quotes → double quotes
    // - trailing commas → removed
    const jsonStr = str
      .replace(/(\w+)\s*:/g, '"$1":') // quote unquoted keys
      .replace(/'/g, '"') // single → double quotes
      .replace(/,\s*([\]}])/g, "$1"); // remove trailing commas
    return JSON.parse(jsonStr);
  } catch {
    return undefined;
  }
}

interface CatalogData {
  description: string;
  propsSource: string;
  events: string[];
  slots: string[];
  example: Record<string, unknown> | null;
}

/** Parse a .catalog.ts file and return structured catalog data. */
function parseCatalogFile(catalogPath: string): CatalogData | null {
  if (!fs.existsSync(catalogPath)) return null;

  const content = fs.readFileSync(catalogPath, "utf8");
  const propsSource = extractPropsSource(content);
  const eventsMatch = content.match(/events:\s*(\[[\s\S]*?\])/);
  const slotsMatch = content.match(/slots:\s*(\[[\s\S]*?\])/);
  const descriptionMatch = content.match(/description:\s*(["'`])([\s\S]*?)\1/);
  const exampleSource = extractBalancedObject(content, "example:");

  return {
    description: descriptionMatch?.[2] ?? "",
    propsSource: propsSource ?? "z.object({})",
    events: eventsMatch?.[1] ? parseJsArray(eventsMatch[1]) : [],
    slots: slotsMatch?.[1] ? parseJsArray(slotsMatch[1]) : [],
    example: exampleSource ? (tryParseJsObject(exampleSource) ?? null) : null,
  };
}

// ---------------------------------------------------------------------------
// Load zod for JSON Schema conversion
// ---------------------------------------------------------------------------
async function loadZod(): Promise<any> {
  try {
    return await import("zod");
  } catch {
    console.warn(
      "  Warning: Could not load zod, catalog props will use fallback schema",
    );
    return null;
  }
}

/** Store the raw Zod source string for later conversion — no eval at build time. */
function zodSourceToJsonSchema(
  propsSource: string,
  _z: any,
): Record<string, unknown> {
  // Instead of evaluating the Zod source with new Function(), store it as raw source.
  // JSON Schema conversion happens at runtime (CLI/MCP) where it can be safely evaluated.
  return { type: "object", "x-zod-source": propsSource };
}

// ---------------------------------------------------------------------------
// Compute target path for distribution
// ---------------------------------------------------------------------------
function computeTarget(filePath: string): string {
  if (filePath.startsWith("ui/")) {
    return `components/proto/${filePath.slice(3)}`;
  }
  if (filePath.startsWith("lib/")) {
    return `${filePath}`;
  }
  return filePath;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Recursively sort object keys for deterministic JSON output. */
function sortKeys(obj: unknown): unknown {
  if (Array.isArray(obj)) return obj.map(sortKeys);
  if (obj !== null && typeof obj === "object") {
    return Object.keys(obj as Record<string, unknown>)
      .sort()
      .reduce<Record<string, unknown>>((acc, key) => {
        acc[key] = sortKeys((obj as Record<string, unknown>)[key]);
        return acc;
      }, {});
  }
  return obj;
}

/** Validate a registry item before writing. */
function validateRegistryItem(item: {
  name?: string;
  files?: unknown[];
}): void {
  if (!item.name) {
    throw new Error("Registry item is missing a name");
  }
  if (!Array.isArray(item.files) || item.files.length === 0) {
    throw new Error(`Registry item "${item.name}" has no files`);
  }
}

// ---------------------------------------------------------------------------
// Main async build
// ---------------------------------------------------------------------------
async function build() {
  const zodModule = await loadZod();
  const z = zodModule?.z ?? zodModule?.default?.z ?? zodModule;

  // Pre-parse all catalog files
  const catalogCache = new Map<string, CatalogData>();
  const catalogDir = path.join(REGISTRY_PATH, "ui");
  for (const item of registry) {
    if (item.type !== "registry:ui") continue;
    const catalogPath = path.join(catalogDir, `${item.name}.catalog.ts`);
    const data = parseCatalogFile(catalogPath);
    if (data) catalogCache.set(item.name, data);
  }
  console.log(`  Loaded ${catalogCache.size} catalog files`);

  // Ensure output directory exists
  if (!fs.existsSync(PUBLIC_R)) {
    fs.mkdirSync(PUBLIC_R, { recursive: true });
  }

  // --------------------------------------------------------------------------
  // Build public/r/{name}.json for each registry item (shadcn-compatible)
  // --------------------------------------------------------------------------
  let builtCount = 0;

  for (const item of registry) {
    try {
      // Validate before processing
      validateRegistryItem({ name: item.name, files: item.files });

      const files = item.files.map((file) => {
        const filePath = path.join(REGISTRY_PATH, file.path);
        let content = "";
        try {
          content = fs.readFileSync(filePath, "utf8");

          // If the registry file is a bare re-export from @prototyperco/ui,
          // resolve the real source from packages/ui/src instead.
          if (isBareReExport(content)) {
            const resolved = resolveSourceFromPackage(file.path);
            if (resolved) {
              console.log(`  ↪ Resolved source from packages/ui: ${file.path}`);
              content = resolved;
            } else {
              console.warn(
                `  ⚠ Bare re-export but no package source found: ${file.path}`,
              );
            }
          }

          // Rewrite internal registry paths to user-project paths for distribution
          // @/registry/ui/button → @/components/proto/button
          content = content.replace(
            /from\s+["']@\/registry\/ui\//g,
            'from "@/components/proto/',
          );
          // @/registry/lib/utils → @/lib/utils
          content = content.replace(
            /from\s+["']@\/registry\/lib\//g,
            'from "@/lib/',
          );
        } catch (err) {
          console.warn(`Warning: Could not read ${filePath}`);
        }

        const target = file.target || computeTarget(file.path);
        return {
          path: file.path,
          type: file.type,
          target,
          content,
        };
      });

      // Convert bare registry dependency names to full URLs for shadcn CLI compat
      const registryDeps = (item.registryDependencies || []).map((dep) =>
        dep.startsWith("http") ? dep : `${REGISTRY_URL}/${dep}.json`,
      );

      // Build catalog field from .catalog.ts if available
      const catalogData = catalogCache.get(item.name);
      let catalog: Record<string, unknown> | undefined;
      if (catalogData) {
        catalog = {
          props: zodSourceToJsonSchema(catalogData.propsSource, z),
          events: catalogData.events,
          slots: catalogData.slots,
          example: catalogData.example,
        };
      }

      const payload: Record<string, unknown> = {
        $schema: "https://prototyper-ui.com/schema/registry-item.json",
        name: item.name,
        type: item.type,
        author: "Prototyper UI (https://prototyper-ui.com)",
        description: item.description || "",
        category: item.category || "",
        ...(item.type === "registry:ui"
          ? {
              docs: "Requires Prototyper UI design tokens. Run `bunx @prototyperco/cli init` first.",
            }
          : {}),
        dependencies: item.dependencies || [],
        devDependencies: item.devDependencies || [],
        registryDependencies: registryDeps,
        files,
      };

      if (catalog) {
        payload.catalog = catalog;
      }

      if (item.cssVars) {
        payload.cssVars = item.cssVars;
      }

      const outputPath = path.join(PUBLIC_R, `${item.name}.json`);
      fs.writeFileSync(
        outputPath,
        JSON.stringify(sortKeys(payload), null, 2),
        "utf8",
      );
      console.log(`  Written: ${outputPath}`);
      builtCount++;
    } catch (err) {
      console.error(
        `\n❌ Failed to build component "${item.name}": ${err instanceof Error ? err.message : err}`,
      );
      process.exit(1);
    }
  }

  // --------------------------------------------------------------------------
  // Build public/r/index.json (registry index)
  // --------------------------------------------------------------------------
  const indexItems = registry
    .filter(
      (item) =>
        item.type === "registry:ui" ||
        item.type === "registry:lib" ||
        item.type === "registry:style",
    )
    .map((item) => ({
      name: item.name,
      type: item.type,
      description: item.description || "",
      category: item.category || "",
      dependencies: item.dependencies || [],
      registryDependencies: item.registryDependencies || [],
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

  fs.writeFileSync(
    path.join(PUBLIC_R, "index.json"),
    JSON.stringify(indexItems.map(sortKeys), null, 2),
    "utf8",
  );
  console.log(`  Written: public/r/index.json`);

  // --------------------------------------------------------------------------
  // Build registry/__registry__.tsx (for ComponentPreview)
  // --------------------------------------------------------------------------
  const exampleDir = path.join(REGISTRY_PATH, "example");
  const exampleEntries: { name: string; group: string }[] = [];

  if (fs.existsSync(exampleDir)) {
    const groups = fs
      .readdirSync(exampleDir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name);

    for (const group of groups) {
      const groupDir = path.join(exampleDir, group);
      const files = fs
        .readdirSync(groupDir)
        .filter((f) => f.endsWith(".tsx"))
        .map((f) => f.replace(".tsx", ""));

      for (const file of files) {
        exampleEntries.push({ name: file, group });
      }
    }
  }

  let registryIndex = `// @ts-nocheck
// This file is autogenerated by scripts/build-registry.ts
// Do not edit this file directly.
import * as React from "react"

export const Index: Record<string, { name: string; component: React.LazyExoticComponent<any>; files: string[] }> = {
`;

  for (const entry of exampleEntries.sort((a, b) =>
    a.name.localeCompare(b.name),
  )) {
    registryIndex += `  "${entry.name}": {
    name: "${entry.name}",
    component: React.lazy(() => import("@/registry/example/${entry.group}/${entry.name}")),
    files: ["registry/example/${entry.group}/${entry.name}.tsx"],
  },
`;
  }

  registryIndex += `}
`;

  const registryIndexPath = path.join(REGISTRY_PATH, "__registry__.tsx");
  fs.writeFileSync(registryIndexPath, registryIndex, "utf8");
  console.log(`  Written: ${registryIndexPath}`);

  console.log(
    `\n✅ Registry build complete! Built ${builtCount} components successfully.`,
  );
}

build().catch((err) => {
  console.error("Registry build failed:", err);
  process.exit(1);
});
