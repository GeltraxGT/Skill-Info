/**
 * Shared utility to detect installed components by scanning a directory
 * for .tsx files. Used by add.ts, browse.ts, and TUI context.
 */

import fs from "node:fs";

/** Scan a directory for installed .tsx components, returning their kebab-case names. */
export function getInstalledComponents(dir: string): Set<string> {
  if (!fs.existsSync(dir)) return new Set();
  try {
    return new Set(
      fs
        .readdirSync(dir)
        .filter((f) => f.endsWith(".tsx"))
        .map((f) => f.replace(/\.tsx$/, "")),
    );
  } catch {
    return new Set();
  }
}
