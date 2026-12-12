import { theme, color } from "../theme.js";

/** Render a colored summary bar: ✓ N pass  ⚠ N warn  ✗ N fail */
export function renderSummaryBar(
  pass: number,
  warn: number,
  fail: number,
): string {
  const parts: string[] = [];

  if (pass > 0) {
    parts.push(color(`${theme.icons.pass} ${pass} pass`, theme.success));
  }
  if (warn > 0) {
    parts.push(color(`${theme.icons.warn} ${warn} warn`, theme.warning));
  }
  if (fail > 0) {
    parts.push(color(`${theme.icons.fail} ${fail} fail`, theme.error));
  }

  return parts.length > 0
    ? parts.join("  ")
    : color("No checks run", theme.dim);
}
