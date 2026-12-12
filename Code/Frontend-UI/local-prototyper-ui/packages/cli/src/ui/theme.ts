/**
 * Terminal color palette and box-drawing characters.
 * Uses truecolor ANSI escape sequences (24-bit).
 */

export const theme = {
  // Colors (truecolor)
  primary: "\x1b[38;2;99;102;241m", // indigo
  success: "\x1b[38;2;34;197;94m", // green
  warning: "\x1b[38;2;234;179;8m", // yellow
  error: "\x1b[38;2;239;68;68m", // red
  muted: "\x1b[38;2;148;163;184m", // gray
  info: "\x1b[38;2;96;165;250m", // blue
  cyan: "\x1b[38;2;34;211;238m", // cyan

  // Modifiers
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",

  // Box-drawing characters (rounded)
  box: {
    tl: "\u256D", // ╭
    tr: "\u256E", // ╮
    bl: "\u2570", // ╰
    br: "\u256F", // ╯
    h: "\u2500", // ─
    v: "\u2502", // │
  },

  // Status indicators
  icons: {
    pass: "\u2713", // ✓
    warn: "\u26A0", // ⚠
    fail: "\u2717", // ✗
    info: "\u2139", // ℹ
    diamond: "\u25C6", // ◆
  },
} as const;

/** Wrap text with a color and auto-reset. */
export function color(text: string, ansi: string): string {
  return `${ansi}${text}${theme.reset}`;
}

/** Strip all ANSI escape sequences from a string. */
export function stripAnsi(str: string): string {
  return str.replace(/\x1b\[[0-9;]*m/g, "");
}

/** Get the visible (printed) length of a string, ignoring ANSI codes. */
export function visibleLength(str: string): number {
  return stripAnsi(str).length;
}
