import fs from "node:fs";
import path from "node:path";
import { loadConfig, type ProjectConfig } from "./config.js";
import { readManifest, computeHash } from "./manifest.js";
import { verbose } from "./verbose.js";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface ComponentInfo {
  name: string;
  variants: Record<string, string[]>;
  keyProps: string[];
  customized: boolean;
}

interface ThemeTokens {
  light: Record<string, string>;
  dark: Record<string, string>;
}

interface ProjectStructure {
  tree: string;
  componentUsage: Record<string, string[]>;
}

interface ContextData {
  generated: string;
  components: ComponentInfo[];
  theme: ThemeTokens;
  structure: ProjectStructure;
  commands: string[];
  compose: { scaffolded: boolean; catalogCount: number } | null;
}

interface ExportContextOptions {
  output?: string;
  json?: boolean;
  clipboard?: boolean;
}

// ---------------------------------------------------------------------------
// CVA variant parser (reused from inspect.ts)
// ---------------------------------------------------------------------------

function parseCvaVariants(source: string): Record<string, string[]> {
  const variants: Record<string, string[]> = {};
  const cvaMatch = source.match(/cva\s*\(\s*\[?[\s\S]*?\]?\s*,\s*\{/);
  if (!cvaMatch) return variants;

  const variantsStart = source.indexOf("variants:", cvaMatch.index!);
  if (variantsStart === -1) return variants;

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
        const variantGroupRe = /(\w[\w-]*)\s*:\s*\{/g;
        let groupMatch;
        while ((groupMatch = variantGroupRe.exec(block)) !== null) {
          const groupName = groupMatch[1];
          let groupDepth = 1;
          let j = groupMatch.index! + groupMatch[0].length;
          const groupBlockStart = j;
          while (j < block.length && groupDepth > 0) {
            if (block[j] === "{") groupDepth++;
            else if (block[j] === "}") groupDepth--;
            j++;
          }
          const groupBlock = block.slice(groupBlockStart, j - 1);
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

// ---------------------------------------------------------------------------
// Key props extractor — finds typed props from function signatures
// ---------------------------------------------------------------------------

function extractKeyProps(source: string): string[] {
  const props: string[] = [];

  // Look for destructured props in function component signatures
  // e.g. function Button({ className, variant, size, isPending, ...props })
  const fnRe = /function\s+\w+\s*\(\s*\{([^}]+)\}/g;
  let match;
  while ((match = fnRe.exec(source)) !== null) {
    const destructured = match[1];
    for (const part of destructured.split(",")) {
      const trimmed = part.trim();
      if (!trimmed || trimmed.startsWith("...")) continue;
      // Extract just the name (before = or :)
      const name = trimmed.split(/[=:]/)[0].trim();
      if (
        name &&
        name !== "className" &&
        name !== "ref" &&
        name !== "children"
      ) {
        props.push(name);
      }
    }
  }

  return [...new Set(props)];
}

// ---------------------------------------------------------------------------
// CSS token extraction from globals.css
// ---------------------------------------------------------------------------

export function extractThemeTokens(css: string): ThemeTokens {
  const light: Record<string, string> = {};
  const dark: Record<string, string> = {};

  // Extract :root { ... } block
  const rootRe = /:root\s*\{([^}]*(?:\{[^}]*\}[^}]*)*)\}/g;
  let rootMatch;
  while ((rootMatch = rootRe.exec(css)) !== null) {
    parseCustomProperties(rootMatch[1], light);
  }

  // Extract .dark { ... } block
  const darkRe = /\.dark\s*\{([^}]*(?:\{[^}]*\}[^}]*)*)\}/g;
  let darkMatch;
  while ((darkMatch = darkRe.exec(css)) !== null) {
    parseCustomProperties(darkMatch[1], dark);
  }

  return { light, dark };
}

function parseCustomProperties(
  block: string,
  target: Record<string, string>,
): void {
  const propRe = /\s*--([\w-]+)\s*:\s*([^;]+);/g;
  let match;
  while ((match = propRe.exec(block)) !== null) {
    const name = `--${match[1]}`;
    const value = match[2].trim();
    target[name] = value;
  }
}

// ---------------------------------------------------------------------------
// Project structure scanner
// ---------------------------------------------------------------------------

function scanProjectStructure(cwd: string): ProjectStructure {
  const tree: string[] = [];
  const componentUsage: Record<string, string[]> = {};

  // Find app/ or src/app/ directory
  const appDir = fs.existsSync(path.join(cwd, "src", "app"))
    ? path.join(cwd, "src", "app")
    : fs.existsSync(path.join(cwd, "app"))
      ? path.join(cwd, "app")
      : null;

  if (!appDir) {
    return { tree: "(no app directory found)", componentUsage: {} };
  }

  const relBase = path.relative(cwd, appDir);
  scanDirectory(appDir, cwd, relBase, tree, componentUsage, 0, 3);

  return { tree: tree.join("\n"), componentUsage };
}

function scanDirectory(
  dir: string,
  cwd: string,
  relPath: string,
  tree: string[],
  componentUsage: Record<string, string[]>,
  depth: number,
  maxDepth: number,
): void {
  if (depth > maxDepth) return;

  const indent = "  ".repeat(depth);
  const dirName = path.basename(relPath) + "/";
  tree.push(`${indent}${dirName}`);

  let entries: fs.Dirent[];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }

  // Sort: directories first, then files
  entries.sort((a, b) => {
    if (a.isDirectory() && !b.isDirectory()) return -1;
    if (!a.isDirectory() && b.isDirectory()) return 1;
    return a.name.localeCompare(b.name);
  });

  for (const entry of entries) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;

    const fullPath = path.join(dir, entry.name);
    const entryRelPath = path.join(relPath, entry.name);

    if (entry.isDirectory()) {
      scanDirectory(
        fullPath,
        cwd,
        entryRelPath,
        tree,
        componentUsage,
        depth + 1,
        maxDepth,
      );
    } else if (entry.name.endsWith(".tsx") || entry.name.endsWith(".ts")) {
      const fileIndent = "  ".repeat(depth + 1);
      try {
        const content = fs.readFileSync(fullPath, "utf-8");
        const used = findComponentImports(content);
        if (used.length > 0) {
          componentUsage[entryRelPath] = used;
          tree.push(`${fileIndent}${entry.name} (uses: ${used.join(", ")})`);
        } else {
          tree.push(`${fileIndent}${entry.name}`);
        }
      } catch {
        tree.push(`${fileIndent}${entry.name}`);
      }
    }
  }
}

function findComponentImports(source: string): string[] {
  const components: string[] = [];

  // Match imports from proto/ or components/ui/ directories
  const importRe =
    /import\s+\{([^}]+)\}\s+from\s+["'](?:@\/components\/proto|@\/components\/ui|\.\.\/components\/proto|\.\.\/components\/ui)\/([^"']+)["']/g;
  let match;
  while ((match = importRe.exec(source)) !== null) {
    const names = match[1]
      .split(",")
      .map((s) =>
        s
          .trim()
          .split(/\s+as\s+/)[0]
          .trim(),
      )
      .filter(Boolean);
    components.push(...names);
  }

  return [...new Set(components)];
}

// ---------------------------------------------------------------------------
// Installed components scanner
// ---------------------------------------------------------------------------

function scanInstalledComponents(
  config: ProjectConfig,
  cwd: string,
): ComponentInfo[] {
  const protoDir = config.protoDir;
  if (!fs.existsSync(protoDir)) return [];

  const manifest = readManifest(cwd);
  const components: ComponentInfo[] = [];

  let files: string[];
  try {
    files = fs.readdirSync(protoDir).filter((f) => f.endsWith(".tsx"));
  } catch {
    return [];
  }

  for (const file of files) {
    const name = file.replace(/\.tsx$/, "");
    const filePath = path.join(protoDir, file);

    let source: string;
    try {
      source = fs.readFileSync(filePath, "utf-8");
    } catch {
      continue;
    }

    const variants = parseCvaVariants(source);
    const keyProps = extractKeyProps(source);

    // Determine if customized by comparing hash with manifest
    let customized = false;
    const entry = manifest.installed[name];
    if (entry) {
      const localHash = computeHash(source);
      customized = localHash !== entry.hash;
    }

    components.push({ name, variants, keyProps, customized });
  }

  return components.sort((a, b) => a.name.localeCompare(b.name));
}

// ---------------------------------------------------------------------------
// Available CLI commands
// ---------------------------------------------------------------------------

function getCliCommands(): string[] {
  return [
    "bunx @prototyperco/cli add <component>     — Install components from registry",
    "bunx @prototyperco/cli update              — Update installed components",
    "bunx @prototyperco/cli diff [components]   — Compare local vs registry",
    "bunx @prototyperco/cli doctor              — Check project health",
    "bunx @prototyperco/cli inspect <component> — Inspect component details",
    "bunx @prototyperco/cli suggest             — Suggest components for your code",
    "bunx @prototyperco/cli theme export        — Export/customize theme tokens",
    "bunx @prototyperco/cli export:context      — Generate this AI context file",
    "bunx @prototyperco/cli mcp                 — Start MCP server for AI assistants",
    "bunx @prototyperco/cli setup               — Configure MCP and sync AI skills",
  ];
}

// ---------------------------------------------------------------------------
// Compose status
// ---------------------------------------------------------------------------

function getComposeStatus(
  config: ProjectConfig,
): { scaffolded: boolean; catalogCount: number } | null {
  if (!config.compose) return null;

  const catalogPath = config.catalogPath;
  if (!fs.existsSync(catalogPath)) {
    return { scaffolded: true, catalogCount: 0 };
  }

  try {
    const content = fs.readFileSync(catalogPath, "utf-8");
    // Count component entries in catalog
    const entryRe = /^\s{2}\w+:\s*\{/gm;
    let count = 0;
    while (entryRe.exec(content) !== null) count++;
    return { scaffolded: true, catalogCount: count };
  } catch {
    return { scaffolded: true, catalogCount: 0 };
  }
}

// ---------------------------------------------------------------------------
// Text output formatter
// ---------------------------------------------------------------------------

function formatText(data: ContextData): string {
  const lines: string[] = [];

  lines.push("=== PROTOTYPER UI PROJECT CONTEXT ===");
  lines.push(`Generated: ${data.generated}`);
  lines.push("");

  // Components
  lines.push(`=== INSTALLED COMPONENTS (${data.components.length}) ===`);
  if (data.components.length === 0) {
    lines.push("(none installed)");
  } else {
    for (const comp of data.components) {
      const parts: string[] = [];
      for (const [vName, vOptions] of Object.entries(comp.variants)) {
        parts.push(`${vName} (${vOptions.join("|")})`);
      }
      for (const prop of comp.keyProps) {
        if (!Object.keys(comp.variants).includes(prop)) {
          parts.push(prop);
        }
      }
      const customTag = comp.customized ? " [customized]" : "";
      const titleName = comp.name
        .split("-")
        .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
        .join("");
      lines.push(`${titleName}: ${parts.join(", ")}${customTag}`);
    }
  }
  lines.push("");

  // Theme tokens
  const lightTokenCount = Object.keys(data.theme.light).length;
  const darkTokenCount = Object.keys(data.theme.dark).length;
  lines.push(
    `=== THEME TOKENS (${lightTokenCount} light, ${darkTokenCount} dark) ===`,
  );
  if (lightTokenCount > 0) {
    for (const [name, value] of Object.entries(data.theme.light)) {
      lines.push(`${name}: ${value}`);
    }
  } else {
    lines.push("(no tokens found)");
  }
  lines.push("");

  // Project structure
  lines.push("=== PROJECT STRUCTURE ===");
  lines.push(data.structure.tree);
  lines.push("");

  // CLI commands
  lines.push("=== CLI COMMANDS ===");
  for (const cmd of data.commands) {
    lines.push(cmd);
  }
  lines.push("");

  // Compose status
  if (data.compose) {
    lines.push("=== COMPOSE STATUS ===");
    lines.push(`Scaffolded: ${data.compose.scaffolded ? "yes" : "no"}`);
    lines.push(`Catalog components: ${data.compose.catalogCount}`);
    lines.push("");
  }

  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// Main export function
// ---------------------------------------------------------------------------

export async function exportContext(
  cwd: string,
  options: ExportContextOptions,
): Promise<void> {
  verbose("export:context", `Scanning project at ${cwd}`);

  const config = loadConfig(cwd);
  if (!config) {
    const msg =
      "No prototyper.json or components.json found. Run 'bunx @prototyperco/cli init' first.";
    if (options.json) {
      console.log(JSON.stringify({ error: msg }));
    } else {
      console.log(msg);
    }
    return;
  }

  verbose("export:context", `Config loaded (format: ${config.format})`);

  // Collect data
  const components = scanInstalledComponents(config, cwd);
  verbose("export:context", `Found ${components.length} installed components`);

  let theme: ThemeTokens = { light: {}, dark: {} };
  if (fs.existsSync(config.cssPath)) {
    const css = fs.readFileSync(config.cssPath, "utf-8");
    theme = extractThemeTokens(css);
    verbose(
      "export:context",
      `Extracted ${Object.keys(theme.light).length} light tokens`,
    );
  }

  const structure = scanProjectStructure(cwd);
  const commands = getCliCommands();
  const compose = getComposeStatus(config);

  const data: ContextData = {
    generated: new Date().toISOString().split("T")[0],
    components,
    theme,
    structure,
    commands,
    compose,
  };

  // Format output
  let output: string;
  if (options.json) {
    output = JSON.stringify(data, null, 2);
  } else {
    output = formatText(data);
  }

  // Write output
  if (options.output) {
    const outPath = path.resolve(cwd, options.output);
    const dir = path.dirname(outPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(outPath, output + "\n", "utf-8");
    console.log(`Context exported to ${options.output}`);
  } else if (options.clipboard) {
    const { execSync } = await import("node:child_process");
    try {
      execSync("pbcopy", { input: output });
      console.log("Context copied to clipboard");
    } catch {
      // Fall back to stdout if pbcopy not available
      console.log(output);
    }
  } else {
    console.log(output);
  }
}
