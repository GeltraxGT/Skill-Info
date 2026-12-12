import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const MANIFEST_FILENAME = "prototyper-manifest.json";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface InstalledEntry {
  version: string;
  hash: string;
  customized: boolean;
}

export interface LocalManifest {
  installed: Record<string, InstalledEntry>;
  lastUpdate?: string;
  updated?: string[];
  skipped?: string[];
  log?: Array<{
    component: string;
    action: "updated" | "skipped";
    reason?: string;
  }>;
}

// ---------------------------------------------------------------------------
// Core functions
// ---------------------------------------------------------------------------

/** Compute a SHA-256 hash of file content. */
export function computeHash(content: string): string {
  return `sha256:${createHash("sha256").update(content, "utf8").digest("hex")}`;
}

/** Read the local manifest from disk. Returns empty manifest if not found. */
export function readManifest(cwd: string): LocalManifest {
  const manifestPath = path.join(cwd, MANIFEST_FILENAME);
  if (!fs.existsSync(manifestPath)) {
    return { installed: {} };
  }
  try {
    const raw = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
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

/** Write the local manifest to disk. */
export function writeManifest(cwd: string, data: LocalManifest): void {
  const manifestPath = path.join(cwd, MANIFEST_FILENAME);
  fs.writeFileSync(manifestPath, JSON.stringify(data, null, 2) + "\n", "utf8");
}

/**
 * Check if a component has been customized (local file differs from installed hash).
 * Returns `false` if the component is not tracked or the file doesn't exist.
 */
export function isCustomized(
  name: string,
  cwd: string,
  filePath: string,
): boolean {
  const manifest = readManifest(cwd);
  const entry = manifest.installed[name];
  if (!entry) return false;

  if (!fs.existsSync(filePath)) return false;

  const localContent = fs.readFileSync(filePath, "utf8");
  const localHash = computeHash(localContent);
  return localHash !== entry.hash;
}

/**
 * Record a component installation in the local manifest.
 * Computes the hash from the file content and writes the entry.
 */
export function recordInstall(
  cwd: string,
  name: string,
  content: string,
  version: string,
): void {
  const manifest = readManifest(cwd);
  manifest.installed[name] = {
    version,
    hash: computeHash(content),
    customized: false,
  };
  writeManifest(cwd, manifest);
}
