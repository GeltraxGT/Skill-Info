import { visibleLength } from "../theme.js";

/**
 * Render a simple table with aligned columns.
 *
 * @param headers - Column header strings
 * @param rows - 2D array of cell values
 * @returns Formatted table string with separator between header and data
 */
export function renderTable(headers: string[], rows: string[][]): string {
  // Compute column widths (max of header and all row cells)
  const colWidths = headers.map((h, i) => {
    const cellWidths = rows.map((r) => visibleLength(r[i] ?? ""));
    return Math.max(visibleLength(h), ...cellWidths);
  });

  function formatRow(cells: string[]): string {
    return cells
      .map((cell, i) => {
        const pad = colWidths[i] - visibleLength(cell);
        return cell + " ".repeat(Math.max(0, pad));
      })
      .join(" \u2502 "); // │
  }

  const headerLine = formatRow(headers);
  const separator = colWidths
    .map((w) => "\u2500".repeat(w))
    .join("\u2500\u253C\u2500"); // ─┼─
  const dataLines = rows.map((row) => formatRow(row));

  return [headerLine, separator, ...dataLines].join("\n");
}
