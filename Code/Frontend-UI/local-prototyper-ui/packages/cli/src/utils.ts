import fs from "node:fs";
import path from "node:path";
import pc from "picocolors";

import { VERSION } from "./version.js";

export { VERSION };

const ASCII_BANNER = ` ___         _       _
| _ \\_ _ ___| |_ ___| |_ _  _ _ __  ___ _ _
|  _/ '_/ _ \\  _/ _ \\  _| || | '_ \\/ -_) '_|
|_| |_| \\___/\\__\\___/\\__|\\_, | .__/\\___|_|
                          |__/|_|`;

/** Return a colored CLI banner with optional subtitle for p.intro() */
export function banner(subtitle?: string): string {
  const art = pc.cyan(ASCII_BANNER);
  return subtitle ? `${art}\n${pc.dim(subtitle)}` : art;
}

export const BASE_URL =
  process.env.PROTOTYPER_UI_BASE_URL ?? "https://prototyper-ui.com";

/** Check a single directory for lock files and return the package manager, or null */
function detectPMInDir(dir: string): string | null {
  if (fs.existsSync(path.join(dir, "pnpm-lock.yaml"))) return "pnpm";
  if (fs.existsSync(path.join(dir, "pnpm-workspace.yaml"))) return "pnpm";
  if (
    fs.existsSync(path.join(dir, "bun.lockb")) ||
    fs.existsSync(path.join(dir, "bun.lock"))
  )
    return "bun";
  if (fs.existsSync(path.join(dir, "yarn.lock"))) return "yarn";
  if (fs.existsSync(path.join(dir, "package-lock.json"))) return "npm";
  return null;
}

/**
 * Detect the package manager by looking for lock files.
 * Walks up the directory tree to find monorepo roots (directories with
 * a package.json containing a `workspaces` field) and uses their lock file.
 */
export function detectPackageManager(cwd: string): string {
  // First check the cwd itself
  const local = detectPMInDir(cwd);
  if (local) return local;

  // Walk up to find a monorepo root with a lock file
  let dir = path.dirname(cwd);
  const root = path.parse(cwd).root;
  while (dir !== root) {
    const pkgPath = path.join(dir, "package.json");
    if (fs.existsSync(pkgPath)) {
      try {
        const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
        if (pkg.workspaces) {
          const pm = detectPMInDir(dir);
          if (pm) return pm;
        }
      } catch {
        // skip malformed package.json
      }
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }

  return "npm";
}

/** Return the install command prefix for a given package manager */
export function addCommand(pm: string): string {
  return pm === "yarn" ? "yarn add" : `${pm} add`;
}

/**
 * Compute Levenshtein edit distance between two strings.
 * Used for fuzzy matching component names.
 */
export function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    Array(n + 1).fill(0),
  );
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] =
        a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}

/**
 * Find the closest matches for a string from a list of candidates.
 * Returns up to `max` suggestions within `maxDistance` edit distance.
 */
export function fuzzyMatch(
  input: string,
  candidates: string[],
  maxDistance = 3,
  max = 3,
): string[] {
  return candidates
    .map((c) => ({ name: c, dist: levenshtein(input, c) }))
    .filter((c) => c.dist <= maxDistance && c.dist > 0)
    .sort((a, b) => a.dist - b.dist)
    .slice(0, max)
    .map((c) => c.name);
}

/** Classify fetch/network errors into user-friendly messages */
export function formatNetworkError(err: unknown): string {
  if (err instanceof DOMException && err.name === "TimeoutError")
    return "Network timeout — check your connection and try again.";
  if (err instanceof TypeError && /fetch|Failed/.test(String(err.message)))
    return "Cannot reach prototyper-ui.com — are you online?";
  if (err instanceof Error) {
    if (err.message.includes("404")) return "Component not found in registry.";
    if (/50[0-9]/.test(err.message))
      return "Registry server error — try again later.";
    return err.message;
  }
  return String(err);
}
