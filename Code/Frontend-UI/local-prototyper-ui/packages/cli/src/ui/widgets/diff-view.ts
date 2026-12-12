import { theme, color } from "../theme.js";

/**
 * Render a unified diff between two strings with colored +/- lines.
 * Green for additions, red for removals, dim for context.
 */
export function renderDiff(
  oldContent: string,
  newContent: string,
  filename: string,
): string {
  const oldLines = oldContent.split("\n");
  const newLines = newContent.split("\n");
  const output: string[] = [];

  // File header
  output.push(color(`--- a/${filename}`, theme.muted));
  output.push(color(`+++ b/${filename}`, theme.muted));

  // Compute LCS for a proper unified diff
  const lcs = computeLCS(oldLines, newLines);
  let oi = 0;
  let ni = 0;
  let ci = 0;

  while (oi < oldLines.length || ni < newLines.length) {
    if (ci < lcs.length && oi < oldLines.length && oldLines[oi] === lcs[ci]) {
      if (ni < newLines.length && newLines[ni] === lcs[ci]) {
        // Context line (common)
        const lineNo = color(String(ni + 1).padStart(4), theme.muted);
        output.push(`${lineNo} ${color(`  ${oldLines[oi]}`, theme.muted)}`);
        oi++;
        ni++;
        ci++;
      } else {
        // Added in new
        const lineNo = color(String(ni + 1).padStart(4), theme.success);
        output.push(`${lineNo} ${color(`+ ${newLines[ni]}`, theme.success)}`);
        ni++;
      }
    } else if (oi < oldLines.length) {
      if (ni < newLines.length && ci < lcs.length && newLines[ni] === lcs[ci]) {
        // Removed from old
        const lineNo = color("    ", theme.error);
        output.push(`${lineNo} ${color(`- ${oldLines[oi]}`, theme.error)}`);
        oi++;
      } else if (ni < newLines.length) {
        // Both differ from LCS
        const rLineNo = color("    ", theme.error);
        output.push(`${rLineNo} ${color(`- ${oldLines[oi]}`, theme.error)}`);
        const aLineNo = color(String(ni + 1).padStart(4), theme.success);
        output.push(`${aLineNo} ${color(`+ ${newLines[ni]}`, theme.success)}`);
        oi++;
        ni++;
      } else {
        // Only old lines remain
        const lineNo = color("    ", theme.error);
        output.push(`${lineNo} ${color(`- ${oldLines[oi]}`, theme.error)}`);
        oi++;
      }
    } else if (ni < newLines.length) {
      // Only new lines remain
      const lineNo = color(String(ni + 1).padStart(4), theme.success);
      output.push(`${lineNo} ${color(`+ ${newLines[ni]}`, theme.success)}`);
      ni++;
    }
  }

  return output.join("\n");
}

/** Compute Longest Common Subsequence of two string arrays. */
function computeLCS(a: string[], b: string[]): string[] {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    Array(n + 1).fill(0),
  );

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] =
        a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1] + 1
          : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }

  const result: string[] = [];
  let i = m;
  let j = n;
  while (i > 0 && j > 0) {
    if (a[i - 1] === b[j - 1]) {
      result.unshift(a[i - 1]);
      i--;
      j--;
    } else if (dp[i - 1][j] > dp[i][j - 1]) {
      i--;
    } else {
      j--;
    }
  }

  return result;
}
