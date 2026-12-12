import fs from "node:fs";
import path from "node:path";

const MANIFEST_FILENAME = "prototyper-manifest.json";

export interface InstalledEntry {
  version: string;
  hash: string;
  customized: boolean;
}

export interface LocalManifest {
  installed: Record<string, InstalledEntry>;
}

/**
 * Validate CSS content has specific properties in a given declaration block.
 * Returns true if all property/value pairs are found in the CSS string.
 */
export function cssHasProperties(
  css: string,
  properties: Record<string, string>,
): boolean {
  for (const [prop, value] of Object.entries(properties)) {
    // Check that the property-value pair exists somewhere in the CSS
    const pattern = new RegExp(
      `${prop.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*:\\s*${value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`,
    );
    if (!pattern.test(css)) {
      return false;
    }
  }
  return true;
}

/**
 * Read and parse prototyper-manifest.json from a directory.
 * Returns null if the file doesn't exist or is invalid.
 */
export function readManifest(cwd: string): LocalManifest | null {
  const manifestPath = path.join(cwd, MANIFEST_FILENAME);
  if (!fs.existsSync(manifestPath)) {
    return null;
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
    return null;
  } catch {
    return null;
  }
}
