import pc from "picocolors";
import type { DryRunResult, DryRunFile } from "./dry-run.js";
import { isRichTerminal, renderDryRunSummary, renderDiff } from "./ui/index.js";

// ---------------------------------------------------------------------------
// Glyphs (plain text fallback)
// ---------------------------------------------------------------------------

const GLYPH_CREATE = pc.green("+");
const GLYPH_OVERWRITE = pc.yellow("~");
const GLYPH_SKIP = pc.dim("=");

function glyphFor(action: DryRunFile["action"]): string {
  switch (action) {
    case "create":
      return GLYPH_CREATE;
    case "overwrite":
      return GLYPH_OVERWRITE;
    case "skip":
      return GLYPH_SKIP;
  }
}

function labelFor(action: DryRunFile["action"]): string {
  switch (action) {
    case "create":
      return pc.green("create");
    case "overwrite":
      return pc.yellow("overwrite");
    case "skip":
      return pc.dim("skip (identical)");
  }
}

// ---------------------------------------------------------------------------
// Formatter
// ---------------------------------------------------------------------------

/**
 * Format a DryRunResult for terminal display.
 * Uses rich bordered panels when the terminal supports it, otherwise plain text.
 * Returns an array of lines to print.
 */
export function formatDryRun(result: DryRunResult): string[] {
  if (isRichTerminal()) {
    return formatDryRunRich(result);
  }
  return formatDryRunPlain(result);
}

/**
 * Rich terminal output using bordered panels and colored diffs.
 */
function formatDryRunRich(result: DryRunResult): string[] {
  const lines: string[] = [""];

  // Main summary panel
  lines.push(renderDryRunSummary(result));

  // Show diffs for files that would be overwritten
  const conflicts = result.files.filter(
    (f) => f.action === "overwrite" && f.existingContent,
  );
  if (conflicts.length > 0) {
    lines.push("");
    for (const file of conflicts) {
      lines.push(renderDiff(file.existingContent!, file.content, file.path));
      lines.push("");
    }
  }

  return lines;
}

/**
 * Plain text fallback (original formatting).
 */
function formatDryRunPlain(result: DryRunResult): string[] {
  const lines: string[] = [];
  const { summary } = result;

  // Header
  lines.push("");
  lines.push(pc.bold("Dry-run summary:"));
  lines.push("");

  // File list
  if (result.files.length > 0) {
    lines.push(pc.bold("Files:"));
    for (const file of result.files) {
      lines.push(
        `  ${glyphFor(file.action)} ${file.path}  ${labelFor(file.action)}`,
      );
    }
    lines.push("");
  }

  // Counts
  const counts: string[] = [];
  if (summary.createCount > 0) {
    counts.push(pc.green(`${summary.createCount} create`));
  }
  if (summary.overwriteCount > 0) {
    counts.push(pc.yellow(`${summary.overwriteCount} overwrite`));
  }
  if (summary.skipCount > 0) {
    counts.push(pc.dim(`${summary.skipCount} skip`));
  }
  if (counts.length > 0) {
    lines.push(`  ${counts.join(", ")}`);
  }

  // Dependencies
  if (result.dependencies.length > 0) {
    lines.push("");
    lines.push(pc.bold("Dependencies:"));
    for (const dep of result.dependencies) {
      lines.push(`  ${pc.cyan(dep)}`);
    }
  }

  if (result.devDependencies.length > 0) {
    lines.push("");
    lines.push(pc.bold("Dev dependencies:"));
    for (const dep of result.devDependencies) {
      lines.push(`  ${pc.cyan(dep)}`);
    }
  }

  // Catalog entries
  if (result.catalogEntries.length > 0) {
    lines.push("");
    lines.push(pc.bold("Catalog entries:"));
    for (const entry of result.catalogEntries) {
      const desc = entry.description ? pc.dim(` — ${entry.description}`) : "";
      lines.push(`  ${entry.name}${desc}`);
    }
  }

  // Conflict warning
  if (summary.hasConflicts) {
    lines.push("");
    lines.push(
      pc.yellow(
        `Warning: ${summary.overwriteCount} file${summary.overwriteCount === 1 ? "" : "s"} would be overwritten.`,
      ),
    );
  }

  lines.push("");
  lines.push(pc.dim("No files were written (dry-run mode)."));

  return lines;
}

/**
 * Format a DryRunResult as structured JSON for --json mode.
 */
export function formatDryRunJson(result: DryRunResult): string {
  return JSON.stringify(result, null, 2);
}
