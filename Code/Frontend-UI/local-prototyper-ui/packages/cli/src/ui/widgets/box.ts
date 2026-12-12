import { terminalWidth } from "../renderer.js";
import { theme, color, visibleLength } from "../theme.js";

export interface BoxOptions {
  width?: number;
  borderColor?: string;
}

/** Render a bordered box with a title and content lines. */
export function renderBox(
  title: string,
  content: string[],
  options: BoxOptions = {},
): string {
  const maxWidth = options.width ?? Math.min(terminalWidth() - 2, 72);
  const borderColor = options.borderColor ?? theme.muted;
  const { tl, tr, bl, br, h, v } = theme.box;

  // Calculate inner width: maxWidth minus 2 border chars minus 2 padding spaces
  const innerWidth = maxWidth - 4;

  // Top border with title
  const titleText = ` ${title} `;
  const titleLen = visibleLength(titleText);
  const remainingH = Math.max(0, maxWidth - 2 - titleLen);
  const topBorder =
    color(tl, borderColor) +
    color(h, borderColor) +
    color(titleText, theme.bold) +
    color(h.repeat(remainingH), borderColor) +
    color(tr, borderColor);

  // Content lines
  const lines = content.map((line) => {
    const padded = padRight(line, innerWidth);
    return color(v, borderColor) + " " + padded + " " + color(v, borderColor);
  });

  // Bottom border
  const bottomBorder =
    color(bl, borderColor) +
    color(h.repeat(maxWidth - 2), borderColor) +
    color(br, borderColor);

  return [topBorder, ...lines, bottomBorder].join("\n");
}

/** Pad a string to a visible width, accounting for ANSI codes. */
function padRight(str: string, width: number): string {
  const visible = visibleLength(str);
  if (visible >= width) return str;
  return str + " ".repeat(width - visible);
}
