import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

// ---------------------------------------------------------------------------
// Types (mirrored from CLI — MCP can't import CLI directly)
// ---------------------------------------------------------------------------

export interface InstalledEntry {
  version: string;
  hash: string;
  customized: boolean;
}

export interface LocalManifest {
  installed: Record<string, InstalledEntry>;
}

export interface LocalConfig {
  /** Absolute path to the config file */
  configPath: string;
  /** Absolute path to the proto components directory */
  protoDir: string;
  /** Relative CSS path from config */
  cssPath: string;
  /** Absolute path to the project root (where config was found) */
  projectRoot: string;
  /** Raw config object */
  raw: Record<string, unknown>;
}

// ---------------------------------------------------------------------------
// Config discovery — walk up from cwd looking for prototyper.json
// ---------------------------------------------------------------------------

const CONFIG_FILENAMES = ["prototyper.json", "components.json"];
const MANIFEST_FILENAME = "prototyper-manifest.json";

/**
 * Walk up from `startDir` looking for a config file.
 * Returns the absolute path to the first match, or null.
 */
function findFileUp(startDir: string, filenames: string[]): string | null {
  let dir = path.resolve(startDir);
  const root = path.parse(dir).root;

  while (true) {
    for (const name of filenames) {
      const candidate = path.join(dir, name);
      if (fs.existsSync(candidate)) {
        return candidate;
      }
    }
    const parent = path.dirname(dir);
    if (parent === dir || dir === root) break;
    dir = parent;
  }
  return null;
}

/**
 * Resolve an alias like "@/components/proto" to an absolute path.
 */
function resolveAlias(alias: string, projectRoot: string): string {
  if (alias.startsWith("@/")) {
    const suffix = alias.slice(2);
    const base = fs.existsSync(path.join(projectRoot, "src"))
      ? path.join(projectRoot, "src")
      : projectRoot;
    return path.join(base, suffix);
  }
  return path.resolve(projectRoot, alias);
}

/**
 * Load local project configuration by searching up from cwd.
 * Returns null if no config file is found.
 */
export function findLocalConfig(cwd: string): LocalConfig | null {
  const configPath = findFileUp(cwd, CONFIG_FILENAMES);
  if (!configPath) return null;

  try {
    const raw = JSON.parse(fs.readFileSync(configPath, "utf-8"));
    const projectRoot = path.dirname(configPath);

    // Determine protoDir from config
    let protoAlias = "@/components/proto";
    if (raw.aliases?.proto) {
      protoAlias = raw.aliases.proto;
    } else if (raw.aliases?.ui) {
      // shadcn compat: ui → proto
      protoAlias = raw.aliases.ui.replace(/\/ui$/, "/proto");
    }

    const protoDir = resolveAlias(protoAlias, projectRoot);
    const cssPath = raw.tailwind?.css ?? "app/globals.css";

    return { configPath, protoDir, cssPath, projectRoot, raw };
  } catch {
    return null;
  }
}

/**
 * Read the local manifest (prototyper-manifest.json) from a project root.
 * Returns empty manifest if not found.
 */
export function readLocalManifest(projectRoot: string): LocalManifest {
  const manifestPath = path.join(projectRoot, MANIFEST_FILENAME);
  if (!fs.existsSync(manifestPath)) {
    return { installed: {} };
  }
  try {
    const raw = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
    if (
      raw &&
      typeof raw === "object" &&
      raw.installed &&
      typeof raw.installed === "object"
    ) {
      return raw as LocalManifest;
    }
    return { installed: {} };
  } catch {
    return { installed: {} };
  }
}

/**
 * Compute a SHA-256 hash of file content (matches CLI computeHash).
 */
export function computeHash(content: string): string {
  return `sha256:${createHash("sha256").update(content, "utf8").digest("hex")}`;
}

/**
 * Check whether a local component file has been customized since install.
 */
export function isCustomized(
  localContent: string,
  manifestEntry: InstalledEntry,
): boolean {
  return computeHash(localContent) !== manifestEntry.hash;
}

/**
 * Read a local component file from protoDir.
 * Returns the file content or null if not found.
 */
export function readLocalComponent(
  protoDir: string,
  componentName: string,
): string | null {
  const filePath = path.join(protoDir, `${componentName}.tsx`);
  if (!fs.existsSync(filePath)) return null;
  try {
    return fs.readFileSync(filePath, "utf-8");
  } catch {
    return null;
  }
}
