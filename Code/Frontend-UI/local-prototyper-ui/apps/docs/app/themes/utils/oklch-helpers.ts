export interface OklchColor {
  l: number; // 0 – 1 (lightness)
  c: number; // 0 – 0.4 (chroma)
  h: number; // 0 – 360 (hue)
}

/** Parse "39.11% 0.084 240.8" into { l, c, h } */
export function parseOklch(value: string): OklchColor {
  const parts = value.replace(/%/g, "").trim().split(/\s+/);
  return {
    l: parseFloat(parts[0]) / 100,
    c: parseFloat(parts[1]) || 0,
    h: parseFloat(parts[2]) || 0,
  };
}

/** Format { l, c, h } back to "39.11% 0.084 240.8" */
export function formatOklch(color: OklchColor): string {
  return `${(color.l * 100).toFixed(2)}% ${color.c.toFixed(3)} ${color.h.toFixed(1)}`;
}

/** Convert OklchColor to a CSS oklch() string */
export function toOklchCSS(color: OklchColor): string {
  return `oklch(${(color.l * 100).toFixed(1)}% ${color.c.toFixed(3)} ${color.h.toFixed(1)})`;
}

/** Choose black or white foreground based on lightness */
export function autoForeground(bg: OklchColor): OklchColor {
  return bg.l > 0.65 ? { l: 0.14, c: 0.004, h: 286 } : { l: 0.985, c: 0, h: 0 };
}

/** Clamp a number between min and max */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
