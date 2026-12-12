import { theme, color, visibleLength } from "../theme.js";
import { terminalWidth } from "../renderer.js";
import type { DryRunResult } from "../../dry-run.js";

/** Action glyph mapping. */
const ACTION_GLYPHS: Record<string, string> = {
  create: color("+", theme.success),
  overwrite: color("~", theme.warning),
  skip: color("=", theme.muted),
};

const ACTION_LABELS: Record<string, string> = {
  create: color("create", theme.success),
  overwrite: color("overwrite", theme.warning),
  skip: color("skip", theme.muted),
};

/**
 * Render a rich dry-run summary panel with file list, deps, and counts.
 */
export function renderDryRunSummary(result: DryRunResult): string {
  const maxWidth = Math.min(terminalWidth() - 2, 72);
  const { box } = theme;
  const lines: string[] = [];

  // Title bar
  const title = " Dry-Run Summary ";
  const remainingH = Math.max(0, maxWidth - 2 - visibleLength(title));
  lines.push(
    color(box.tl, theme.muted) +
      color(box.h, theme.muted) +
      color(title, theme.bold) +
      color(box.h.repeat(remainingH), theme.muted) +
      color(box.tr, theme.muted),
  );

  const innerWidth = maxWidth - 4;

  const pad = (s: string) => {
    const vis = visibleLength(s);
    return vis >= innerWidth ? s : s + " ".repeat(innerWidth - vis);
  };

  const row = (s: string) =>
    color(box.v, theme.muted) + " " + pad(s) + " " + color(box.v, theme.muted);

  // Files section
  if (result.files.length > 0) {
    lines.push(row(color("Files", `${theme.bold}${theme.primary}`)));
    for (const file of result.files) {
      const glyph = ACTION_GLYPHS[file.action] ?? " ";
      const label = ACTION_LABELS[file.action] ?? file.action;
      const size = Buffer.byteLength(file.content, "utf-8");
      const sizeStr = color(formatSize(size), theme.muted);
      lines.push(row(`  ${glyph} ${file.path}  ${label}  ${sizeStr}`));
    }
    lines.push(row(""));
  }

  // Dependencies
  if (result.dependencies.length > 0) {
    lines.push(row(color("Dependencies", `${theme.bold}${theme.primary}`)));
    for (const dep of result.dependencies) {
      lines.push(row(`  ${color(dep, theme.cyan)}`));
    }
    lines.push(row(""));
  }

  if (result.devDependencies.length > 0) {
    lines.push(row(color("Dev Dependencies", `${theme.bold}${theme.primary}`)));
    for (const dep of result.devDependencies) {
      lines.push(row(`  ${color(dep, theme.cyan)}`));
    }
    lines.push(row(""));
  }

  // Catalog entries
  if (result.catalogEntries.length > 0) {
    lines.push(row(color("Catalog", `${theme.bold}${theme.primary}`)));
    for (const entry of result.catalogEntries) {
      const desc = entry.description
        ? color(` — ${entry.description}`, theme.muted)
        : "";
      lines.push(row(`  ${entry.name}${desc}`));
    }
    lines.push(row(""));
  }

  // Conflict warning
  const { summary } = result;
  if (summary.hasConflicts) {
    lines.push(
      row(
        color(
          `${theme.icons.warn} ${summary.overwriteCount} file${summary.overwriteCount === 1 ? "" : "s"} would be overwritten`,
          theme.warning,
        ),
      ),
    );
    lines.push(row(""));
  }

  // Summary counts bar
  const counts: string[] = [];
  if (summary.createCount > 0)
    counts.push(color(`${summary.createCount} create`, theme.success));
  if (summary.overwriteCount > 0)
    counts.push(color(`${summary.overwriteCount} overwrite`, theme.warning));
  if (summary.skipCount > 0)
    counts.push(color(`${summary.skipCount} skip`, theme.muted));

  const depsCount = result.dependencies.length + result.devDependencies.length;
  const countsStr = `[${counts.join("] [")}]`;
  const depsStr = depsCount > 0 ? ` | ${depsCount} deps` : "";
  lines.push(row(`${countsStr}${color(depsStr, theme.muted)}`));

  // Bottom border
  lines.push(
    color(box.bl, theme.muted) +
      color(box.h.repeat(maxWidth - 2), theme.muted) +
      color(box.br, theme.muted),
  );

  // Footer
  lines.push(color("No files were written (dry-run mode).", theme.muted));

  return lines.join("\n");
}

/** Format file size in human-readable form. */
function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes}B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
}
