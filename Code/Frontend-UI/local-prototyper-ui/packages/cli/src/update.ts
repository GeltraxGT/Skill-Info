import fs from "node:fs";
import path from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { BASE_URL, formatNetworkError, banner } from "./utils.js";
import { loadConfig, type ProjectConfig } from "./config.js";
import { updateCatalogFile } from "./catalog.js";
import { maybeUpdateSkills } from "./skills.js";
import {
  PrototyperError,
  ComponentNotFoundError,
  FetchError,
} from "./errors.js";
import { readManifest, writeManifest, computeHash } from "./manifest.js";
import { unifiedDiff } from "./diff.js";
import { dryRunUpdate } from "./dry-run.js";
import { formatDryRun, formatDryRunJson } from "./dry-run-formatter.js";
import { isRichTerminal } from "./ui/renderer.js";
import { isBunRuntime } from "./ui/renderer.js";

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
  files: RegistryFile[];
  catalog?: CatalogData;
}

interface UpdateOptions {
  dir?: string;
  force?: boolean;
  dryRun?: boolean;
  json?: boolean;
}

/** Classification of a component's local state relative to the manifest */
type ChangeStatus = "pristine" | "customized" | "unknown";

interface UpdateCandidate {
  name: string;
  local: string;
  remote: string;
  item: RegistryItem;
  status: ChangeStatus;
}

interface AuditLogEntry {
  component: string;
  action: "updated" | "skipped";
  reason?: string;
}

/** Detect the components directory (fallback when no config) */
function resolveComponentsDir(cwd: string, override?: string): string {
  if (override) return path.resolve(cwd, override);
  if (fs.existsSync(path.join(cwd, "src"))) {
    return path.join(cwd, "src", "components");
  }
  return path.join(cwd, "components");
}

/** Get the directory where components are installed */
function getComponentsDir(
  config: ProjectConfig | null,
  cwd: string,
  override?: string,
): string {
  if (config) return config.protoDir;
  const componentsDir = resolveComponentsDir(cwd, override);
  return path.join(componentsDir, "ui");
}

/** Fetch a component's registry JSON by name or full URL */
async function fetchComponent(nameOrUrl: string): Promise<RegistryItem> {
  const url = nameOrUrl.startsWith("http")
    ? nameOrUrl
    : `${BASE_URL}/r/${nameOrUrl}.json`;
  let res: Response;
  try {
    res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  } catch (err) {
    throw new FetchError(url, undefined, undefined, err);
  }
  if (!res.ok) {
    if (res.status === 404) {
      throw new ComponentNotFoundError(nameOrUrl, url);
    }
    throw new FetchError(
      url,
      res.status,
      `Component "${nameOrUrl}" fetch failed (HTTP ${res.status})`,
    );
  }
  return res.json() as Promise<RegistryItem>;
}

/**
 * Detect whether a component has been customized using hash-based detection.
 * - "pristine": local file matches the hash recorded at install time
 * - "customized": local file has been modified since install
 * - "unknown": component is not tracked in the manifest
 */
function detectChangeStatus(
  name: string,
  localContent: string,
  cwd: string,
): ChangeStatus {
  const manifest = readManifest(cwd);
  const entry = manifest.installed[name];
  if (!entry) return "unknown";
  const localHash = computeHash(localContent);
  if (localHash === entry.hash) return "pristine";
  return "customized";
}

export async function update(
  cwdOrOptions?: string | UpdateOptions,
  maybeOptions?: UpdateOptions,
) {
  // Support both update(options) and update(cwd, options) signatures
  let cwd: string;
  let options: UpdateOptions;
  if (typeof cwdOrOptions === "string") {
    cwd = cwdOrOptions;
    options = maybeOptions ?? {};
  } else {
    cwd = process.cwd();
    options = cwdOrOptions ?? {};
  }
  const config = loadConfig(cwd);
  const compDir = getComponentsDir(config, cwd, options.dir);

  // --- JSON mode ---
  if (options.json) {
    return updateJson(cwd, compDir, config, options);
  }

  // Require config for interactive mode
  if (!config) {
    p.log.error(
      `No prototyper.json found. Run ${pc.cyan("bunx @prototyperco/cli init")} first.`,
    );
    return;
  }

  p.intro(banner("Update"));

  // Scan installed components
  if (!fs.existsSync(compDir)) {
    p.log.error("No components found. Run `prototyper-ui add` first.");
    return;
  }

  const files = fs
    .readdirSync(compDir)
    .filter((f) => f.endsWith(".tsx"))
    .map((f) => f.replace(/\.tsx$/, ""));

  if (files.length === 0) {
    p.log.error("No components found. Run `prototyper-ui add` first.");
    return;
  }

  p.log.info(
    `Found ${files.length} installed component${files.length === 1 ? "" : "s"}`,
  );

  const s = p.spinner();
  s.start("Checking for updates");

  const upToDate: string[] = [];
  const errors: string[] = [];
  const candidates: UpdateCandidate[] = [];

  for (const name of files) {
    try {
      const item = await fetchComponent(name);
      const localPath = path.join(compDir, `${name}.tsx`);
      const localContent = fs.readFileSync(localPath, "utf-8");
      const remoteContent = item.files[0]?.content ?? "";

      if (localContent === remoteContent) {
        upToDate.push(name);
      } else {
        const status = detectChangeStatus(name, localContent, cwd);
        candidates.push({
          name,
          local: localContent,
          remote: remoteContent,
          item,
          status,
        });
      }
    } catch {
      errors.push(name);
    }
  }

  s.stop(
    `${candidates.length} update${candidates.length === 1 ? "" : "s"} available, ${upToDate.length} up to date`,
  );

  if (errors.length > 0) {
    p.log.warn(`Could not check: ${pc.dim(errors.join(", "))}`);
  }

  if (candidates.length === 0) {
    p.outro("All components are up to date!");
    return;
  }

  // --- Interactive TUI mode (Bun + TTY) ---
  if (isRichTerminal() && isBunRuntime() && !options.dryRun && !options.force) {
    const { launchTUI } = await import("./tui/app.js");
    const result = await launchTUI<{ selected?: string[] }>({
      initialRoute: {
        type: "update",
        items: candidates.map((c) => ({
          name: c.name,
          status: c.status,
        })),
      },
      standalone: true,
    });

    if (!result?.selected || result.selected.length === 0) {
      p.outro("No components selected.");
      return;
    }
    const chosen = result.selected;

    // Apply updates for chosen components
    const updated: string[] = [];
    const auditLog: AuditLogEntry[] = [];
    const catalogEntries: Array<{
      name: string;
      description?: string;
      catalog: CatalogData;
    }> = [];

    for (const name of chosen) {
      const candidate = candidates.find((c) => c.name === name);
      if (!candidate) continue;
      const targetPath = path.join(compDir, `${name}.tsx`);
      fs.writeFileSync(targetPath, candidate.item.files[0].content, "utf-8");
      p.log.success(`Updated ${name}`);
      updated.push(name);
      auditLog.push({ component: name, action: "updated" });
      if (candidate.item.catalog) {
        catalogEntries.push({
          name: candidate.item.name,
          description: candidate.item.description,
          catalog: candidate.item.catalog,
        });
      }
    }

    // Update catalog if auto mode
    if (catalogEntries.length > 0 && config.compose?.catalog === "auto") {
      updateCatalogFile(config.catalogPath, catalogEntries);
    }

    maybeUpdateSkills().catch(() => {});

    // Update manifest
    {
      const manifest = readManifest(cwd);
      for (const name of updated) {
        const candidate = candidates.find((c) => c.name === name);
        if (candidate) {
          manifest.installed[name] = {
            version: manifest.installed[name]?.version ?? "unknown",
            hash: computeHash(candidate.remote),
            customized: false,
          };
        }
      }
      const skippedNames = candidates
        .filter((c) => !chosen.includes(c.name))
        .map((c) => c.name);
      manifest.lastUpdate = new Date().toISOString();
      manifest.updated = updated;
      manifest.skipped = skippedNames;
      manifest.log = auditLog;
      writeManifest(cwd, manifest);
    }

    p.outro(
      `Updated ${updated.length} of ${candidates.length} component${candidates.length === 1 ? "" : "s"}`,
    );
    return;
  }

  // --- Dry-run mode: use structured dry-run system ---
  if (options.dryRun) {
    const result = await dryRunUpdate({
      cwd,
      dir: options.dir,
      fetchComponent,
    });
    for (const line of formatDryRun(result)) {
      p.log.message(line);
    }
    p.outro("Dry-run complete.");
    return;
  }

  // --- M3.2: Show update summary before action ---
  const pristine = candidates.filter(
    (c) => c.status === "pristine" || c.status === "unknown",
  );
  const customized = candidates.filter((c) => c.status === "customized");

  p.log.message(pc.bold("\nComponent updates available:\n"));
  for (const c of candidates) {
    const statusLabel =
      c.status === "customized"
        ? pc.yellow("customized — will show diff")
        : pc.green("pristine — safe to update");
    p.log.message(`  ${pc.cyan(c.name)}  ${statusLabel}`);
  }
  p.log.message("");

  // Process updates
  const updated: string[] = [];
  const skipped: string[] = [];
  const auditLog: AuditLogEntry[] = [];
  const catalogEntries: Array<{
    name: string;
    description?: string;
    catalog: CatalogData;
  }> = [];

  // --- Handle pristine components (batch) ---
  if (pristine.length > 0) {
    let updatePristine = options.force ?? false;
    if (!updatePristine) {
      const confirm = await p.confirm({
        message: `Update ${pristine.length} pristine component${pristine.length === 1 ? "" : "s"}?`,
      });
      updatePristine = !p.isCancel(confirm) && !!confirm;
    }

    for (const { name, item } of pristine) {
      if (updatePristine) {
        const targetPath = path.join(compDir, `${name}.tsx`);
        fs.writeFileSync(targetPath, item.files[0].content, "utf-8");
        p.log.success(`Updated ${name}`);
        updated.push(name);
        auditLog.push({ component: name, action: "updated" });

        if (item.catalog) {
          catalogEntries.push({
            name: item.name,
            description: item.description,
            catalog: item.catalog,
          });
        }
      } else {
        p.log.warn(`Skipped ${name}`);
        skipped.push(name);
        auditLog.push({
          component: name,
          action: "skipped",
          reason: "user declined",
        });
      }
    }
  }

  // --- M3.3: Handle customized components (individually with diff) ---
  for (const { name, local, remote, item, status } of customized) {
    if (options.force) {
      const targetPath = path.join(compDir, `${name}.tsx`);
      fs.writeFileSync(targetPath, item.files[0].content, "utf-8");
      p.log.success(`Updated ${name} (forced)`);
      updated.push(name);
      auditLog.push({ component: name, action: "updated" });

      if (item.catalog) {
        catalogEntries.push({
          name: item.name,
          description: item.description,
          catalog: item.catalog,
        });
      }
      continue;
    }

    // Show diff for customized component
    p.log.message("");
    p.log.message(pc.bold(`${name}.tsx`) + pc.yellow(" (customized)"));
    const diffOutput = unifiedDiff(local, remote, `${name}.tsx`);
    p.log.message(diffOutput);

    const action = await p.select({
      message: `What would you like to do with ${pc.cyan(name)}?`,
      options: [
        { value: "apply", label: "Apply update (overwrites local changes)" },
        { value: "skip", label: "Skip (keep your version)" },
        { value: "patch", label: `Save .patch file (${name}.registry.patch)` },
      ],
    });

    if (p.isCancel(action)) {
      skipped.push(name);
      auditLog.push({
        component: name,
        action: "skipped",
        reason: "cancelled",
      });
      continue;
    }

    if (action === "apply") {
      const targetPath = path.join(compDir, `${name}.tsx`);
      fs.writeFileSync(targetPath, item.files[0].content, "utf-8");
      p.log.success(`Updated ${name}`);
      updated.push(name);
      auditLog.push({ component: name, action: "updated" });

      if (item.catalog) {
        catalogEntries.push({
          name: item.name,
          description: item.description,
          catalog: item.catalog,
        });
      }
    } else if (action === "patch") {
      const patchPath = path.join(compDir, `${name}.registry.patch`);
      const patchContent = generatePatch(local, remote, `${name}.tsx`);
      fs.writeFileSync(patchPath, patchContent, "utf-8");
      p.log.success(`Saved patch to ${path.relative(cwd, patchPath)}`);
      skipped.push(name);
      auditLog.push({
        component: name,
        action: "skipped",
        reason: "patch saved",
      });
    } else {
      p.log.warn(`Skipped ${name}`);
      skipped.push(name);
      auditLog.push({
        component: name,
        action: "skipped",
        reason: "customized",
      });
    }
  }

  // Update catalog if auto mode
  if (catalogEntries.length > 0 && config.compose?.catalog === "auto") {
    updateCatalogFile(config.catalogPath, catalogEntries);
    p.log.success(`Updated ${path.relative(cwd, config.catalogPath)}`);
  }

  // Silent skill refresh (non-blocking)
  maybeUpdateSkills().catch(() => {});

  // --- M3.4: Update manifest with audit trail ---
  {
    const manifest = readManifest(cwd);

    // Update hashes for successfully updated components
    for (const name of updated) {
      const candidate = candidates.find((c) => c.name === name);
      if (candidate) {
        manifest.installed[name] = {
          version: manifest.installed[name]?.version ?? "unknown",
          hash: computeHash(candidate.remote),
          customized: false,
        };
      }
    }

    // Mark customized status for skipped components
    for (const name of skipped) {
      const candidate = candidates.find((c) => c.name === name);
      if (
        candidate &&
        candidate.status === "customized" &&
        manifest.installed[name]
      ) {
        manifest.installed[name].customized = true;
      }
    }

    // Write audit trail
    manifest.lastUpdate = new Date().toISOString();
    manifest.updated = updated;
    manifest.skipped = skipped;
    manifest.log = auditLog;

    writeManifest(cwd, manifest);
  }

  // Summary
  const total = files.length - errors.length;
  p.outro(
    `Updated ${updated.length} of ${total} component${total === 1 ? "" : "s"}`,
  );
}

/**
 * Generate a plain-text unified patch (no color codes) for saving to a .patch file.
 */
function generatePatch(
  local: string,
  remote: string,
  filename: string,
): string {
  const localLines = local.split("\n");
  const remoteLines = remote.split("\n");
  const output: string[] = [];

  output.push(`--- a/${filename}`);
  output.push(`+++ b/${filename}`);

  // Simple line-by-line diff
  const maxLen = Math.max(localLines.length, remoteLines.length);
  let i = 0;
  while (i < maxLen) {
    if (i < localLines.length && i < remoteLines.length) {
      if (localLines[i] === remoteLines[i]) {
        output.push(` ${localLines[i]}`);
      } else {
        output.push(`-${localLines[i]}`);
        output.push(`+${remoteLines[i]}`);
      }
    } else if (i < localLines.length) {
      output.push(`-${localLines[i]}`);
    } else {
      output.push(`+${remoteLines[i]}`);
    }
    i++;
  }

  return output.join("\n") + "\n";
}

// --- JSON mode ---

interface JsonUpdateResult {
  updated: string[];
  skipped: string[];
  upToDate: string[];
  errors: string[];
  lastUpdate?: string;
  log?: AuditLogEntry[];
}

async function updateJson(
  cwd: string,
  compDir: string,
  config: ProjectConfig | null,
  options: UpdateOptions,
) {
  // Require config
  if (!config) {
    const err = new PrototyperError(
      "No prototyper.json found",
      "CONFIG_NOT_FOUND",
      { cwd },
      "Run `bunx @prototyperco/cli init` first",
    );
    console.log(JSON.stringify(err.toJSON()));
    return;
  }

  if (!fs.existsSync(compDir)) {
    const err = new PrototyperError(
      "No components directory found",
      "COMPONENTS_DIR_NOT_FOUND",
      { dir: compDir, cwd },
      "Run `prototyper-ui add <component>` first",
    );
    console.log(JSON.stringify(err.toJSON()));
    return;
  }

  const files = fs
    .readdirSync(compDir)
    .filter((f) => f.endsWith(".tsx"))
    .map((f) => f.replace(/\.tsx$/, ""));

  // --- Dry-run mode in JSON: use structured output ---
  if (options.dryRun) {
    const result = await dryRunUpdate({
      cwd,
      dir: options.dir,
      fetchComponent,
    });
    console.log(formatDryRunJson(result));
    return;
  }

  const updated: string[] = [];
  const skipped: string[] = [];
  const upToDate: string[] = [];
  const errors: string[] = [];
  const auditLog: AuditLogEntry[] = [];
  const catalogEntries: Array<{
    name: string;
    description?: string;
    catalog: CatalogData;
  }> = [];

  for (const name of files) {
    try {
      const item = await fetchComponent(name);
      const localPath = path.join(compDir, `${name}.tsx`);
      const localContent = fs.readFileSync(localPath, "utf-8");
      const remoteContent = item.files[0]?.content ?? "";

      if (localContent === remoteContent) {
        upToDate.push(name);
        continue;
      }

      const status = detectChangeStatus(name, localContent, cwd);

      // In JSON mode with --force: update everything
      // Without --force: update pristine, skip customized
      if (options.force || status === "pristine" || status === "unknown") {
        const targetPath = path.join(compDir, `${name}.tsx`);
        fs.writeFileSync(targetPath, remoteContent, "utf-8");
        updated.push(name);
        auditLog.push({ component: name, action: "updated" });

        if (item.catalog) {
          catalogEntries.push({
            name: item.name,
            description: item.description,
            catalog: item.catalog,
          });
        }
      } else {
        // customized — skip in JSON mode (no interactive prompts)
        skipped.push(name);
        auditLog.push({
          component: name,
          action: "skipped",
          reason: "customized",
        });
      }
    } catch {
      errors.push(name);
    }
  }

  // Update catalog if auto mode
  if (catalogEntries.length > 0 && config.compose?.catalog === "auto") {
    updateCatalogFile(config.catalogPath, catalogEntries);
  }

  // Silent skill refresh (non-blocking)
  maybeUpdateSkills().catch(() => {});

  // Update manifest with audit trail
  const timestamp = new Date().toISOString();
  {
    const manifest = readManifest(cwd);

    for (const name of updated) {
      // Re-read remote content to set the hash correctly
      const localPath = path.join(compDir, `${name}.tsx`);
      const newContent = fs.readFileSync(localPath, "utf-8");
      manifest.installed[name] = {
        version: manifest.installed[name]?.version ?? "unknown",
        hash: computeHash(newContent),
        customized: false,
      };
    }

    for (const name of skipped) {
      if (manifest.installed[name]) {
        manifest.installed[name].customized = true;
      }
    }

    manifest.lastUpdate = timestamp;
    manifest.updated = updated;
    manifest.skipped = skipped;
    manifest.log = auditLog;

    writeManifest(cwd, manifest);
  }

  const result: JsonUpdateResult = {
    updated,
    skipped,
    upToDate,
    errors,
    lastUpdate: timestamp,
    log: auditLog,
  };

  console.log(JSON.stringify(result, null, 2));
}
