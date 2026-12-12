import fs from "node:fs";
import path from "node:path";
import {
  parseConfig,
  safeParseConfig,
  BUILTIN_REGISTRIES,
  type PrototyperConfig,
} from "./config-schema.js";

/** The format of the config file that was loaded */
export type ConfigFormat = "prototyper" | "shadcn" | "legacy";

/** Resolved project configuration with absolute paths */
export interface ProjectConfig {
  /** Absolute path to the CSS file (globals.css) */
  cssPath: string;
  /** Absolute path to the proto components directory */
  protoDir: string;
  /** Absolute path to the lib directory */
  libDir: string;
  /** Absolute path to lib/utils.ts */
  utilsPath: string;
  /** Absolute path to the auto-generated catalog file */
  catalogPath: string;

  /** Which config file format was loaded */
  format: ConfigFormat;
  /** Whether a shadcn components.json was found alongside */
  hasExistingShadcn: boolean;
  /** Compose config if present */
  compose: {
    provider: string;
    endpoint: string;
    catalog: "auto" | "manual";
  } | null;
  /** Resolved registry map (always includes @prototyper built-in) */
  registries: Record<
    string,
    string | { url: string; headers?: Record<string, string> }
  >;
  /** The raw parsed config */
  raw: PrototyperConfig;
}

const CONFIG_FILES = [
  { name: "prototyper.json", format: "prototyper" as const },
  { name: "components.json", format: "shadcn" as const },
  { name: ".prototyper-ui.json", format: "legacy" as const },
];

/**
 * Load project configuration from disk.
 * Search order: prototyper.json → components.json (shadcn) → .prototyper-ui.json (legacy)
 * Returns null if no config file is found.
 */
export function loadConfig(cwd: string): ProjectConfig | null {
  for (const { name, format } of CONFIG_FILES) {
    const configPath = path.join(cwd, name);
    if (!fs.existsSync(configPath)) continue;

    try {
      const raw = JSON.parse(fs.readFileSync(configPath, "utf-8"));

      if (format === "prototyper") {
        return buildProjectConfig(cwd, raw, format);
      }

      if (format === "shadcn") {
        return buildFromShadcn(cwd, raw);
      }

      if (format === "legacy") {
        return buildFromLegacy(cwd, raw);
      }
    } catch {
      // Malformed JSON — skip to next candidate
      continue;
    }
  }

  return null;
}

/**
 * Resolve a config alias (e.g. "@/components/proto") to an absolute path.
 * Handles the common @/ prefix by mapping it to the project root (or src/ if present).
 */
export function resolveAlias(alias: string, cwd: string): string {
  if (alias.startsWith("@/")) {
    const suffix = alias.slice(2);
    // If src/ exists, resolve relative to src/; otherwise relative to cwd
    const base = fs.existsSync(path.join(cwd, "src"))
      ? path.join(cwd, "src")
      : cwd;
    return path.join(base, suffix);
  }
  // Absolute or relative path
  return path.resolve(cwd, alias);
}

/**
 * Detect whether a directory contains shadcn components (components/ui/).
 */
export function detectShadcn(dir: string): boolean {
  const uiDir = path.join(dir, "components", "ui");
  if (!fs.existsSync(uiDir)) return false;
  try {
    const files = fs.readdirSync(uiDir);
    return files.some((f) => f.endsWith(".tsx"));
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Internal builders
// ---------------------------------------------------------------------------

function buildProjectConfig(
  cwd: string,
  raw: unknown,
  format: ConfigFormat,
): ProjectConfig | null {
  const config = safeParseConfig(raw);
  if (!config) return null;

  const protoDir = resolveAlias(config.aliases.proto, cwd);
  const libDir = resolveAlias(config.aliases.lib, cwd);
  const utilsPath = resolveAlias(config.aliases.utils, cwd) + ".ts";
  const cssPath = path.resolve(cwd, config.tailwind.css);
  const catalogPath = path.join(libDir, "prototyper-catalog.ts");

  // Check if shadcn also exists alongside
  const hasExistingShadcn =
    config.shadcn.extends && fs.existsSync(path.join(cwd, "components.json"));

  return {
    cssPath,
    protoDir,
    libDir,
    utilsPath,
    catalogPath,
    format,
    hasExistingShadcn,
    compose: config.compose
      ? {
          provider: config.compose.provider,
          endpoint: config.compose.endpoint,
          catalog: config.compose.catalog,
        }
      : null,
    registries: { ...BUILTIN_REGISTRIES, ...config.registries },
    raw: config,
  };
}

function buildFromShadcn(
  cwd: string,
  raw: Record<string, unknown>,
): ProjectConfig {
  // Extract relevant fields from shadcn's components.json
  const aliases = (raw.aliases ?? {}) as Record<string, string>;
  const tailwindCss =
    typeof raw.tailwind === "object" && raw.tailwind !== null
      ? ((raw.tailwind as Record<string, unknown>).css as string | undefined)
      : undefined;

  // Build a prototyper config from shadcn values
  const config = parseConfig({
    aliases: {
      proto: aliases.ui
        ? aliases.ui.replace(/\/ui$/, "/proto")
        : "@/components/proto",
      utils: aliases.utils ?? "@/lib/utils",
      lib: aliases.lib ?? "@/lib",
      hooks: aliases.hooks ?? "@/hooks",
    },
    tailwind: { css: tailwindCss ?? "app/globals.css" },
    shadcn: { extends: true },
  });

  const protoDir = resolveAlias(config.aliases.proto, cwd);
  const libDir = resolveAlias(config.aliases.lib, cwd);
  const utilsPath = resolveAlias(config.aliases.utils, cwd) + ".ts";
  const cssPath = path.resolve(cwd, config.tailwind.css);
  const catalogPath = path.join(libDir, "prototyper-catalog.ts");

  return {
    cssPath,
    protoDir,
    libDir,
    utilsPath,
    catalogPath,
    format: "shadcn",
    hasExistingShadcn: true,
    compose: null,
    registries: { ...BUILTIN_REGISTRIES },
    raw: config,
  };
}

function buildFromLegacy(
  cwd: string,
  raw: Record<string, unknown>,
): ProjectConfig {
  // Legacy .prototyper-ui.json has { css, componentsDir }
  const cssRel = (raw.css as string) ?? "app/globals.css";
  const componentsDir = (raw.componentsDir as string) ?? "components";

  const config = parseConfig({
    aliases: {
      proto: `@/${componentsDir}/proto`,
      utils: `@/lib/utils`,
    },
    tailwind: { css: cssRel },
  });

  const protoDir = resolveAlias(config.aliases.proto, cwd);
  const libDir = resolveAlias(config.aliases.lib, cwd);
  const utilsPath = resolveAlias(config.aliases.utils, cwd) + ".ts";
  const cssPath = path.resolve(cwd, cssRel);
  const catalogPath = path.join(libDir, "prototyper-catalog.ts");

  return {
    cssPath,
    protoDir,
    libDir,
    utilsPath,
    catalogPath,
    format: "legacy",
    hasExistingShadcn: fs.existsSync(path.join(cwd, "components.json")),
    compose: null,
    registries: { ...BUILTIN_REGISTRIES },
    raw: config,
  };
}
