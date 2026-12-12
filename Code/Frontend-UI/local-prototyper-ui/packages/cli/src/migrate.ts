import fs from "node:fs";
import path from "node:path";
import pc from "picocolors";
import { loadConfig } from "./config.js";
import { logger } from "./logger.js";
import { PrototyperError } from "./errors.js";
import { ErrorCode } from "./error-codes.js";
import { transformIcons } from "./transformers/transform-icons.js";
import { transformCssVars } from "./transformers/transform-css-vars.js";
import { transformTwPrefix } from "./transformers/transform-tw-prefix.js";
import { transformRtl } from "./transformers/transform-rtl.js";

interface MigrateOptions {
  force?: boolean;
  dryRun?: boolean;
  json?: boolean;
}

interface FileChange {
  file: string;
  original: string;
  transformed: string;
  changed: boolean;
}

const VALID_TRANSFORMS = ["icons", "rtl", "prefix", "css-vars"] as const;
type TransformName = (typeof VALID_TRANSFORMS)[number];

/**
 * Find all component .tsx files in the proto directory.
 */
function findComponentFiles(protoDir: string): string[] {
  if (!fs.existsSync(protoDir)) return [];

  const files: string[] = [];
  const entries = fs.readdirSync(protoDir, { withFileTypes: true });

  for (const entry of entries) {
    if (
      entry.isFile() &&
      (entry.name.endsWith(".tsx") || entry.name.endsWith(".ts"))
    ) {
      files.push(path.join(protoDir, entry.name));
    }
  }

  return files.sort();
}

/**
 * Apply the requested transform to a source string.
 */
function applyTransform(
  transformName: TransformName,
  source: string,
  config: ReturnType<typeof loadConfig>,
): string {
  switch (transformName) {
    case "icons":
      return transformIcons({
        source,
        library: config?.raw.iconLibrary ?? "lucide",
      });
    case "css-vars":
      return transformCssVars({ source });
    case "rtl":
      return transformRtl(source);
    case "prefix":
      return transformTwPrefix({
        source,
        prefix: config?.raw.tailwind.prefix || "proto-",
      });
    default:
      return source;
  }
}

/**
 * Generate a simple unified diff between two strings for display.
 */
function simpleDiff(
  filepath: string,
  original: string,
  transformed: string,
): string {
  const originalLines = original.split("\n");
  const transformedLines = transformed.split("\n");
  const lines: string[] = [];

  lines.push(pc.dim(`--- ${filepath}`));
  lines.push(pc.dim(`+++ ${filepath}`));

  const maxLen = Math.max(originalLines.length, transformedLines.length);
  for (let i = 0; i < maxLen; i++) {
    const origLine = originalLines[i];
    const newLine = transformedLines[i];

    if (origLine === newLine) continue;

    if (
      origLine !== undefined &&
      newLine !== undefined &&
      origLine !== newLine
    ) {
      lines.push(pc.red(`- ${origLine}`));
      lines.push(pc.green(`+ ${newLine}`));
    } else if (origLine !== undefined && newLine === undefined) {
      lines.push(pc.red(`- ${origLine}`));
    } else if (newLine !== undefined && origLine === undefined) {
      lines.push(pc.green(`+ ${newLine}`));
    }
  }

  return lines.join("\n");
}

/**
 * Migrate command — apply transforms to all installed component files.
 */
export async function migrate(
  transformName: string,
  options: MigrateOptions,
): Promise<void> {
  const cwd = process.cwd();
  const config = loadConfig(cwd);

  if (!config) {
    throw new PrototyperError(
      "No Prototyper UI configuration found",
      ErrorCode.NOT_CONFIGURED,
      { cwd },
      'Run "bunx @prototyperco/cli init" to set up your project first.',
    );
  }

  // Validate transform name
  if (!VALID_TRANSFORMS.includes(transformName as TransformName)) {
    throw new PrototyperError(
      `Unknown transform: "${transformName}"`,
      ErrorCode.VALIDATION_ERROR,
      { transformName, validTransforms: [...VALID_TRANSFORMS] },
      `Valid transforms are: ${VALID_TRANSFORMS.join(", ")}`,
    );
  }

  const files = findComponentFiles(config.protoDir);

  if (files.length === 0) {
    if (options.json) {
      console.log(
        JSON.stringify({ transform: transformName, files: [], changes: 0 }),
      );
    } else {
      logger.warn("No component files found in " + config.protoDir);
    }
    return;
  }

  // Apply transform to each file and collect changes
  const changes: FileChange[] = [];

  for (const file of files) {
    const original = fs.readFileSync(file, "utf-8");
    const transformed = applyTransform(
      transformName as TransformName,
      original,
      config,
    );
    const changed = transformed !== original;

    changes.push({
      file,
      original,
      transformed,
      changed,
    });
  }

  const changedFiles = changes.filter((c) => c.changed);

  // JSON output
  if (options.json) {
    console.log(
      JSON.stringify({
        transform: transformName,
        files: changedFiles.map((c) => ({
          path: c.file,
          relativePath: path.relative(cwd, c.file),
        })),
        changes: changedFiles.length,
        total: files.length,
        applied: !options.dryRun && (options.force || changedFiles.length > 0),
      }),
    );

    if (!options.dryRun && options.force) {
      for (const change of changedFiles) {
        fs.writeFileSync(change.file, change.transformed, "utf-8");
      }
    }
    return;
  }

  // No changes needed
  if (changedFiles.length === 0) {
    logger.success(
      `No changes needed — all ${files.length} files are already up to date.`,
    );
    return;
  }

  // Show preview
  logger.info(`Transform: ${pc.bold(transformName)}`);
  logger.info(
    `Files with changes: ${pc.bold(String(changedFiles.length))}/${files.length}\n`,
  );

  for (const change of changedFiles) {
    const relPath = path.relative(cwd, change.file);
    console.log(simpleDiff(relPath, change.original, change.transformed));
    console.log("");
  }

  // Dry-run mode — stop here
  if (options.dryRun) {
    logger.info("Dry run — no files were modified.");
    return;
  }

  // Force mode — apply without prompting
  if (options.force) {
    for (const change of changedFiles) {
      fs.writeFileSync(change.file, change.transformed, "utf-8");
    }
    logger.success(
      `Applied ${transformName} transform to ${changedFiles.length} file(s).`,
    );
    return;
  }

  // Interactive — prompt for confirmation
  const p = await import("@clack/prompts");
  const confirm = await p.confirm({
    message: `Apply ${transformName} transform to ${changedFiles.length} file(s)?`,
  });

  if (p.isCancel(confirm) || !confirm) {
    p.cancel("Migration cancelled.");
    return;
  }

  for (const change of changedFiles) {
    fs.writeFileSync(change.file, change.transformed, "utf-8");
  }

  logger.success(
    `Applied ${transformName} transform to ${changedFiles.length} file(s).`,
  );
}
