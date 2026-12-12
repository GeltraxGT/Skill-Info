import fs from "node:fs";
import path from "node:path";
import { loadConfig, type ProjectConfig } from "./config.js";
import { isSafeTarget } from "./safe-path.js";
import { readManifest, computeHash } from "./manifest.js";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface DryRunFile {
  path: string;
  action: "create" | "overwrite" | "skip";
  content: string;
  existingContent?: string;
  type: string;
}

export interface DryRunCss {
  path: string;
  action: "create" | "update";
  content: string;
  existingContent?: string;
  varsCount: number;
}

export interface DryRunEnvVars {
  path: string;
  action: "create" | "update";
  variables: Record<string, string>;
}

export interface DryRunCatalogEntry {
  name: string;
  description?: string;
}

export interface DryRunSummary {
  filesCount: number;
  createCount: number;
  overwriteCount: number;
  skipCount: number;
  depsCount: number;
  devDepsCount: number;
  hasConflicts: boolean;
}

export interface DryRunResult {
  files: DryRunFile[];
  dependencies: string[];
  devDependencies: string[];
  css: DryRunCss | null;
  envVars: DryRunEnvVars | null;
  catalogEntries: DryRunCatalogEntry[];
  summary: DryRunSummary;
}

// ---------------------------------------------------------------------------
// Shared helpers (same logic as add.ts / update.ts)
// ---------------------------------------------------------------------------

interface RegistryFile {
  path: string;
  type: string;
  content: string;
  target?: string;
}

interface CatalogData {
  props: Record<string, unknown>;
  events: string[];
  slots: string[];
  example: Record<string, unknown>;
}

interface RegistryItem {
  name: string;
  type: string;
  description?: string;
  dependencies: string[];
  devDependencies: string[];
  registryDependencies: string[];
  files: RegistryFile[];
  catalog?: CatalogData;
}

/** Resolve a registry file's target path on disk (mirrors add.ts logic) */
function resolveFilePath(
  file: RegistryFile,
  config: ProjectConfig | null,
  cwd: string,
  componentsDir: string,
): string {
  if (config) {
    const filename = path.basename(file.path);
    if (file.type === "registry:lib") {
      return path.join(config.libDir, filename);
    }
    return path.join(config.protoDir, filename);
  }
  const filePath = file.target ?? file.path;
  return path.join(componentsDir, filePath);
}

/** Detect the components directory (mirrors add.ts logic) */
function resolveComponentsDir(cwd: string, override?: string): string {
  if (override) return path.resolve(cwd, override);
  if (fs.existsSync(path.join(cwd, "src"))) {
    return path.join(cwd, "src", "components");
  }
  return path.join(cwd, "components");
}

/** Determine the file action based on existing content */
function determineFileAction(
  targetPath: string,
  newContent: string,
): { action: "create" | "overwrite" | "skip"; existingContent?: string } {
  if (!fs.existsSync(targetPath)) {
    return { action: "create" };
  }
  const existingContent = fs.readFileSync(targetPath, "utf-8");
  if (existingContent === newContent) {
    return { action: "skip", existingContent };
  }
  return { action: "overwrite", existingContent };
}

/** Compute summary from a list of dry-run files */
function computeSummary(
  files: DryRunFile[],
  deps: string[],
  devDeps: string[],
): DryRunSummary {
  let createCount = 0;
  let overwriteCount = 0;
  let skipCount = 0;

  for (const file of files) {
    switch (file.action) {
      case "create":
        createCount++;
        break;
      case "overwrite":
        overwriteCount++;
        break;
      case "skip":
        skipCount++;
        break;
    }
  }

  return {
    filesCount: files.length,
    createCount,
    overwriteCount,
    skipCount,
    depsCount: deps.length,
    devDepsCount: devDeps.length,
    hasConflicts: overwriteCount > 0,
  };
}

// ---------------------------------------------------------------------------
// dryRunAdd
// ---------------------------------------------------------------------------

interface DryRunAddOptions {
  cwd: string;
  resolved: Map<string, RegistryItem>;
  dir?: string;
}

/**
 * Collect what `add` would do without writing anything.
 * Shares the same file resolution and dep collection logic as the real add command.
 */
export function dryRunAdd(options: DryRunAddOptions): DryRunResult {
  const { cwd, resolved, dir } = options;
  const config = loadConfig(cwd);
  const componentsDir = resolveComponentsDir(cwd, dir);

  const files: DryRunFile[] = [];
  const allDeps = new Set<string>();
  const allDevDeps = new Set<string>();
  const catalogEntries: DryRunCatalogEntry[] = [];

  for (const [, item] of resolved) {
    // Collect dependencies
    for (const dep of item.dependencies) allDeps.add(dep);
    for (const dep of item.devDependencies ?? []) allDevDeps.add(dep);

    // Collect files
    for (const file of item.files) {
      const rawPath = file.target ?? file.path;

      if (!isSafeTarget(rawPath, cwd)) {
        continue;
      }

      const targetPath = resolveFilePath(file, config, cwd, componentsDir);
      const relPath = path.relative(cwd, targetPath);
      const { action, existingContent } = determineFileAction(
        targetPath,
        file.content,
      );

      files.push({
        path: relPath,
        action,
        content: file.content,
        existingContent,
        type: file.type,
      });
    }

    // Collect catalog entries
    if (item.catalog) {
      catalogEntries.push({
        name: item.name,
        description: item.description,
      });
    }
  }

  const deps = [...allDeps].sort();
  const devDeps = [...allDevDeps].sort();

  return {
    files,
    dependencies: deps,
    devDependencies: devDeps,
    css: null,
    envVars: null,
    catalogEntries,
    summary: computeSummary(files, deps, devDeps),
  };
}

// ---------------------------------------------------------------------------
// dryRunUpdate
// ---------------------------------------------------------------------------

interface DryRunUpdateOptions {
  cwd: string;
  dir?: string;
  /** Fetch a component from the registry by name. */
  fetchComponent: (name: string) => Promise<{
    name: string;
    type: string;
    description?: string;
    files: RegistryFile[];
    catalog?: CatalogData;
  }>;
}

/**
 * Collect what `update` would do without writing anything.
 * Scans installed components, fetches remote versions, and compares.
 */
export async function dryRunUpdate(
  options: DryRunUpdateOptions,
): Promise<DryRunResult> {
  const { cwd, dir, fetchComponent } = options;
  const config = loadConfig(cwd);
  const compDir = getComponentsDir(config, cwd, dir);

  const files: DryRunFile[] = [];
  const catalogEntries: DryRunCatalogEntry[] = [];

  if (!fs.existsSync(compDir)) {
    return {
      files: [],
      dependencies: [],
      devDependencies: [],
      css: null,
      envVars: null,
      catalogEntries: [],
      summary: computeSummary([], [], []),
    };
  }

  const installedFiles = fs
    .readdirSync(compDir)
    .filter((f) => f.endsWith(".tsx"))
    .map((f) => f.replace(/\.tsx$/, ""));

  for (const name of installedFiles) {
    try {
      const item = await fetchComponent(name);
      const localPath = path.join(compDir, `${name}.tsx`);
      const localContent = fs.readFileSync(localPath, "utf-8");
      const remoteContent = item.files[0]?.content ?? "";

      const relPath = path.relative(cwd, localPath);

      if (localContent === remoteContent) {
        files.push({
          path: relPath,
          action: "skip",
          content: remoteContent,
          existingContent: localContent,
          type: "registry:ui",
        });
      } else {
        files.push({
          path: relPath,
          action: "overwrite",
          content: remoteContent,
          existingContent: localContent,
          type: "registry:ui",
        });
      }

      if (item.catalog) {
        catalogEntries.push({
          name: item.name,
          description: item.description,
        });
      }
    } catch {
      // Component not found in registry — skip
    }
  }

  return {
    files,
    dependencies: [],
    devDependencies: [],
    css: null,
    envVars: null,
    catalogEntries,
    summary: computeSummary(files, [], []),
  };
}

// ---------------------------------------------------------------------------
// Shared internal helper
// ---------------------------------------------------------------------------

function getComponentsDir(
  config: ProjectConfig | null,
  cwd: string,
  override?: string,
): string {
  if (config) return config.protoDir;
  const componentsDir = resolveComponentsDir(cwd, override);
  return path.join(componentsDir, "ui");
}
