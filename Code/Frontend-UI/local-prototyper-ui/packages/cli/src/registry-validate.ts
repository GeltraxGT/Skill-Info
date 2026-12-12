import fs from "node:fs";
import path from "node:path";
import pc from "picocolors";
import { registryAuthorSchema } from "./registry-author-schema.js";
import { logger } from "./logger.js";
import { PrototyperError } from "./errors.js";
import { ErrorCode } from "./error-codes.js";

interface ValidateOptions {
  json?: boolean;
}

interface ValidationIssue {
  type: "error" | "warning";
  message: string;
  item?: string;
  file?: string;
}

/**
 * Validate a registry.json manifest without building.
 *
 * Checks:
 * 1. Schema validation
 * 2. All referenced files exist on disk
 * 3. registryDependencies reference valid items or @namespace/component
 * 4. No duplicate item names
 */
export async function registryValidate(
  input: string,
  opts: ValidateOptions,
): Promise<void> {
  const inputPath = path.resolve(input);
  const issues: ValidationIssue[] = [];

  // Read input file
  if (!fs.existsSync(inputPath)) {
    throw new PrototyperError(
      `Registry manifest not found: ${inputPath}`,
      ErrorCode.LOCAL_FILE_ERROR,
      { path: inputPath },
      `Create a registry.json file or specify a different path.`,
    );
  }

  let rawJson: unknown;
  try {
    rawJson = JSON.parse(fs.readFileSync(inputPath, "utf-8"));
  } catch (cause) {
    throw new PrototyperError(
      `Failed to parse ${inputPath}`,
      ErrorCode.PARSE_ERROR,
      { path: inputPath },
      "Check the file for JSON syntax errors.",
      { cause },
    );
  }

  // Schema validation
  const parseResult = registryAuthorSchema.safeParse(rawJson);
  if (!parseResult.success) {
    for (const issue of parseResult.error.issues) {
      issues.push({
        type: "error",
        message: `${issue.path.join(".")}: ${issue.message}`,
      });
    }

    // Can't continue validation without valid schema
    reportIssues(issues, inputPath, opts);
    return;
  }

  const registry = parseResult.data;
  const baseDir = path.dirname(inputPath);

  // Check for duplicate item names
  const nameCount = new Map<string, number>();
  for (const item of registry.items) {
    nameCount.set(item.name, (nameCount.get(item.name) ?? 0) + 1);
  }
  for (const [name, count] of nameCount) {
    if (count > 1) {
      issues.push({
        type: "error",
        message: `Duplicate item name "${name}" (appears ${count} times)`,
        item: name,
      });
    }
  }

  // Collect all item names for registryDependencies validation
  const allItemNames = new Set(registry.items.map((i) => i.name));

  // Validate each item
  for (const item of registry.items) {
    // Check files exist
    for (const file of item.files) {
      const filePath = path.resolve(baseDir, file.path);
      if (!fs.existsSync(filePath)) {
        issues.push({
          type: "error",
          message: `File not found: ${file.path}`,
          item: item.name,
          file: file.path,
        });
      }
    }

    // Check registryDependencies
    for (const dep of item.registryDependencies) {
      // Valid if it's another item in the same registry
      if (allItemNames.has(dep)) continue;

      // Valid if it's a @namespace/component reference
      if (/^@[a-z][a-z0-9-]*\/[a-z][a-z0-9-]*$/.test(dep)) continue;

      issues.push({
        type: "error",
        message: `Invalid registryDependency "${dep}" — not a local item or @namespace/component reference`,
        item: item.name,
      });
    }
  }

  reportIssues(issues, inputPath, opts);
}

function reportIssues(
  issues: ValidationIssue[],
  inputPath: string,
  opts: ValidateOptions,
): void {
  const errors = issues.filter((i) => i.type === "error");
  const warnings = issues.filter((i) => i.type === "warning");

  if (opts.json) {
    console.log(
      JSON.stringify({
        valid: errors.length === 0,
        errors: errors.length,
        warnings: warnings.length,
        issues,
      }),
    );
  } else {
    if (issues.length === 0) {
      logger.success(`${pc.bold(inputPath)} is valid.`);
      return;
    }

    for (const issue of issues) {
      const prefix =
        issue.type === "error" ? pc.red("error") : pc.yellow("warn");
      const context = issue.item ? ` [${issue.item}]` : "";
      logger.log(`${prefix}${context}: ${issue.message}`);
    }

    logger.break();
    if (errors.length > 0) {
      logger.error(
        `${errors.length} error${errors.length === 1 ? "" : "s"}, ${warnings.length} warning${warnings.length === 1 ? "" : "s"}`,
      );
    } else {
      logger.warn(
        `${warnings.length} warning${warnings.length === 1 ? "" : "s"}`,
      );
    }
  }

  if (errors.length > 0) {
    process.exitCode = 1;
  }
}
