import fs from "node:fs";
import path from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { banner } from "./utils.js";
import { loadConfig, resolveAlias } from "./config.js";
import { verbose } from "./verbose.js";
import { PrototyperError } from "./errors.js";
import { add } from "./add.js";

interface AuditOptions {
  json?: boolean;
  fix?: boolean;
}

interface AuditResult {
  file: string;
  installed: string[];
  missing: string[];
  command: string;
}

/**
 * Extract Prototyper UI component names from a file's import statements.
 *
 * Matches imports from:
 * - `@/components/proto/<name>`
 * - `@/components/ui/<name>`
 * - Custom alias from config (e.g. `@/components/proto/<name>`)
 * - `@prototyperco/ui` (named imports → component names from specifiers)
 */
export function extractComponentImports(
  content: string,
  protoAlias?: string,
): string[] {
  const components = new Set<string>();

  // Match path-based imports: from "@/components/(proto|ui)/<name>"
  // Handles quotes (single/double), optional file extension, and subpaths
  const pathImportRegex =
    /from\s+["']@\/components\/(proto|ui)\/([^"'\s/]+)(?:\/[^"'\s]*)?\s*["']/g;
  let match: RegExpExecArray | null;
  while ((match = pathImportRegex.exec(content)) !== null) {
    components.add(match[2]);
  }

  // Match custom alias imports if the config alias differs from the defaults
  if (
    protoAlias &&
    protoAlias !== "@/components/proto" &&
    protoAlias !== "@/components/ui"
  ) {
    // Escape special regex chars in the alias
    const escaped = protoAlias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const customRegex = new RegExp(
      `from\\s+["']${escaped}\\/([^"'\\s/]+)(?:\\/[^"'\\s]*)?\\s*["']`,
      "g",
    );
    while ((match = customRegex.exec(content)) !== null) {
      components.add(match[1]);
    }
  }

  // Match package imports: from "@prototyperco/ui"
  // For barrel imports we can't derive component names from the path,
  // so we skip them (they import from the package, not individual files)

  return [...components].sort();
}

/**
 * Get installed component names by scanning the proto directory for .tsx files.
 */
function getInstalledComponents(protoDir: string): Set<string> {
  if (!fs.existsSync(protoDir)) return new Set();
  try {
    return new Set(
      fs
        .readdirSync(protoDir)
        .filter((f) => f.endsWith(".tsx"))
        .map((f) => f.replace(/\.tsx$/, "")),
    );
  } catch {
    return new Set();
  }
}

/**
 * Audit one or more files for Prototyper UI component imports.
 * Reports which components are installed and which are missing.
 */
export async function auditPage(
  filePaths: string[],
  options: AuditOptions = {},
): Promise<void> {
  const cwd = process.cwd();

  // Load config
  const config = loadConfig(cwd);
  if (!config) {
    if (options.json) {
      console.log(
        JSON.stringify({
          error: "No prototyper.json found",
          code: "CONFIG_NOT_FOUND",
        }),
      );
      return;
    }
    throw new PrototyperError(
      "No prototyper.json found",
      "CONFIG_NOT_FOUND",
      { cwd },
      "Run `bunx @prototyperco/cli init` first.",
    );
  }

  const protoAlias = config.raw.aliases.proto;
  const installed = getInstalledComponents(config.protoDir);

  verbose("audit", `Proto dir: ${config.protoDir}`);
  verbose("audit", `Installed: ${[...installed].join(", ") || "none"}`);

  const results: AuditResult[] = [];

  for (const filePath of filePaths) {
    const absPath = path.resolve(cwd, filePath);
    const relPath = path.relative(cwd, absPath);

    // Check file exists
    if (!fs.existsSync(absPath)) {
      if (options.json) {
        results.push({
          file: relPath,
          installed: [],
          missing: [],
          command: "",
        });
        continue;
      }
      p.log.error(`File not found: ${relPath}`);
      continue;
    }

    let content: string;
    try {
      content = fs.readFileSync(absPath, "utf-8");
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (options.json) {
        results.push({
          file: relPath,
          installed: [],
          missing: [],
          command: "",
        });
        continue;
      }
      p.log.error(`Cannot read ${relPath}: ${msg}`);
      continue;
    }

    const imports = extractComponentImports(content, protoAlias);
    const installedComponents = imports.filter((name) => installed.has(name));
    const missingComponents = imports.filter((name) => !installed.has(name));
    const command =
      missingComponents.length > 0
        ? `bunx @prototyperco/cli add ${missingComponents.join(" ")}`
        : "";

    results.push({
      file: relPath,
      installed: installedComponents,
      missing: missingComponents,
      command,
    });
  }

  // JSON output
  if (options.json) {
    if (results.length === 1) {
      console.log(JSON.stringify(results[0], null, 2));
    } else {
      console.log(JSON.stringify(results, null, 2));
    }
    return;
  }

  // Interactive output
  if (!options.fix) {
    p.intro(banner("Audit"));
  }

  let totalMissing = 0;
  const allMissing = new Set<string>();

  for (const result of results) {
    p.log.message(`\nAnalyzing ${pc.cyan(result.file)}...`);

    if (result.installed.length === 0 && result.missing.length === 0) {
      p.log.info("  No Prototyper UI component imports found.");
      continue;
    }

    for (const name of result.installed) {
      p.log.message(`  ${pc.green("✓")} ${name} ${pc.dim("(installed)")}`);
    }

    for (const name of result.missing) {
      p.log.message(`  ${pc.red("✗")} ${name} ${pc.red("(not installed)")}`);
      allMissing.add(name);
      totalMissing++;
    }
  }

  if (totalMissing === 0) {
    p.log.success("\nAll imported components are installed.");
    if (!options.fix) {
      p.outro("Done!");
    }
    return;
  }

  p.log.message("");
  p.log.warn(
    `${totalMissing} missing component${totalMissing === 1 ? "" : "s"}.`,
  );

  // --fix mode: auto-install missing components
  if (options.fix) {
    const missingNames = [...allMissing].sort();
    p.log.info(`Installing ${missingNames.join(", ")}...`);
    await add(missingNames, { force: true });
    return;
  }

  const missingNames = [...allMissing].sort();
  p.note(
    `bunx @prototyperco/cli add ${missingNames.join(" ")}`,
    "Install missing",
  );

  p.outro("Done!");
}
