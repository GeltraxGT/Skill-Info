import fs from "node:fs";
import path from "node:path";

/**
 * Framework config file patterns that indicate a workspace is a deployable app.
 */
const FRAMEWORK_CONFIGS = [
  "next.config.js",
  "next.config.mjs",
  "next.config.ts",
  "vite.config.js",
  "vite.config.mjs",
  "vite.config.ts",
  "astro.config.js",
  "astro.config.mjs",
  "astro.config.ts",
  "remix.config.js",
  "remix.config.mjs",
  "remix.config.ts",
];

export interface WorkspaceTarget {
  /** Relative path from monorepo root, e.g. "apps/web" */
  name: string;
  /** Absolute path */
  path: string;
  /** Has prototyper.json */
  hasConfig: boolean;
  /** Has a framework config (next.config.*, vite.config.*, etc.) */
  hasFrameworkConfig: boolean;
}

/**
 * Check whether `cwd` is a monorepo root.
 * Looks for: pnpm-workspace.yaml, package.json workspaces, lerna.json, nx.json.
 */
export function isMonorepoRoot(cwd: string): boolean {
  // pnpm-workspace.yaml
  if (fs.existsSync(path.join(cwd, "pnpm-workspace.yaml"))) return true;

  // package.json workspaces (npm/yarn)
  const pkgPath = path.join(cwd, "package.json");
  if (fs.existsSync(pkgPath)) {
    try {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
      if (pkg.workspaces) return true;
    } catch {
      // Malformed package.json — skip
    }
  }

  // lerna.json
  if (fs.existsSync(path.join(cwd, "lerna.json"))) return true;

  // nx.json
  if (fs.existsSync(path.join(cwd, "nx.json"))) return true;

  return false;
}

/**
 * Extract workspace glob patterns from the monorepo config.
 * Returns patterns like ["packages/*", "apps/*"].
 */
export function getWorkspacePatterns(cwd: string): string[] {
  // 1. pnpm-workspace.yaml
  const pnpmWsPath = path.join(cwd, "pnpm-workspace.yaml");
  if (fs.existsSync(pnpmWsPath)) {
    const content = fs.readFileSync(pnpmWsPath, "utf-8");
    return parsePnpmWorkspaceYaml(content);
  }

  // 2. package.json workspaces
  const pkgPath = path.join(cwd, "package.json");
  if (fs.existsSync(pkgPath)) {
    try {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
      if (Array.isArray(pkg.workspaces)) {
        return pkg.workspaces;
      }
      // Yarn v2+ / npm object form: { packages: [...] }
      if (pkg.workspaces?.packages && Array.isArray(pkg.workspaces.packages)) {
        return pkg.workspaces.packages;
      }
    } catch {
      // Malformed — return empty
    }
  }

  return [];
}

/**
 * Resolve workspace patterns to directories that are valid init/add targets.
 * A target must have a package.json and either prototyper.json or a framework config.
 */
export async function getMonorepoTargets(
  cwd: string,
): Promise<WorkspaceTarget[]> {
  const patterns = getWorkspacePatterns(cwd);
  const dirs = resolveGlobPatterns(cwd, patterns);

  const targets: WorkspaceTarget[] = [];
  for (const dir of dirs) {
    // Must have package.json
    if (!fs.existsSync(path.join(dir, "package.json"))) continue;

    const hasConfig = fs.existsSync(path.join(dir, "prototyper.json"));
    const hasFrameworkConfig = FRAMEWORK_CONFIGS.some((f) =>
      fs.existsSync(path.join(dir, f)),
    );

    // Only include if it has a config or framework config
    if (!hasConfig && !hasFrameworkConfig) continue;

    const name = path.relative(cwd, dir);
    targets.push({ name, path: dir, hasConfig, hasFrameworkConfig });
  }

  return targets;
}

/**
 * Minimal YAML parser for pnpm-workspace.yaml.
 * Only handles the `packages:` key with `- pattern` entries.
 */
function parsePnpmWorkspaceYaml(content: string): string[] {
  const patterns: string[] = [];
  let inPackages = false;

  for (const line of content.split("\n")) {
    const trimmed = line.trim();

    if (trimmed === "packages:" || trimmed === "packages: ") {
      inPackages = true;
      continue;
    }

    // A new top-level key ends the packages block
    if (inPackages && /^\S/.test(line) && !line.startsWith("-")) {
      break;
    }

    if (inPackages && trimmed.startsWith("- ")) {
      // Strip quotes if present
      let pattern = trimmed.slice(2).trim();
      pattern = pattern.replace(/^['"]|['"]$/g, "");
      if (pattern) patterns.push(pattern);
    }
  }

  return patterns;
}

/**
 * Resolve simple workspace glob patterns to absolute directory paths.
 * Supports patterns like "packages/*", "apps/*", "libs/**".
 * Does NOT use a glob library — handles the common monorepo patterns.
 */
function resolveGlobPatterns(cwd: string, patterns: string[]): string[] {
  const results: string[] = [];

  for (const pattern of patterns) {
    // Skip negation patterns
    if (pattern.startsWith("!")) continue;

    if (pattern.includes("*")) {
      // Split on the first wildcard segment
      const parts = pattern.split("/");
      const staticParts: string[] = [];
      let wildcardIdx = -1;

      for (let i = 0; i < parts.length; i++) {
        if (parts[i].includes("*")) {
          wildcardIdx = i;
          break;
        }
        staticParts.push(parts[i]);
      }

      const baseDir = path.join(cwd, ...staticParts);
      if (!fs.existsSync(baseDir)) continue;

      try {
        const entries = fs.readdirSync(baseDir, { withFileTypes: true });
        for (const entry of entries) {
          if (!entry.isDirectory()) continue;
          // For ** patterns, we'd need recursion, but monorepo patterns
          // are almost always single-level globs like "packages/*"
          const fullPath = path.join(baseDir, entry.name);
          results.push(fullPath);
        }
      } catch {
        // Can't read directory — skip
      }
    } else {
      // Exact path (no wildcards)
      const fullPath = path.join(cwd, pattern);
      if (fs.existsSync(fullPath)) {
        results.push(fullPath);
      }
    }
  }

  return results;
}
