// ---------------------------------------------------------------------------
// Pure data and helpers for the theme builder screen — no React / @opentui
// imports so these can be tested in plain Node/vitest.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Token categories — mirrors the structure from prototyper-tokens.css
// ---------------------------------------------------------------------------

export type TokenCategory = "Colors" | "Surfaces" | "Borders" | "Shadows";

export interface TokenDef {
  name: string;
  category: TokenCategory;
}

/** All editable OKLCH color tokens, grouped by category. */
export const TOKEN_CATEGORIES: Record<TokenCategory, string[]> = {
  Colors: [
    "background",
    "foreground",
    "primary",
    "primary-foreground",
    "primary-light",
    "primary-middle",
    "primary-dark",
    "secondary",
    "secondary-foreground",
    "muted",
    "muted-foreground",
    "accent",
    "accent-foreground",
    "destructive",
    "destructive-foreground",
    "success",
    "success-foreground",
    "warning",
    "warning-foreground",
    "info",
    "info-foreground",
  ],
  Surfaces: [
    "card",
    "card-foreground",
    "popover",
    "popover-foreground",
    "surface",
    "surface-foreground",
    "overlay",
    "overlay-foreground",
    "field-background",
  ],
  Borders: ["border", "border-light", "border-dark", "input", "ring"],
  Shadows: [
    "machine-bg",
    "machine-panel",
    "machine-panel-raised",
    "machine-fg",
    "machine-fg-muted",
    "machine-fg-subtle",
  ],
};

/** Flat list of all tokens with their category, for iteration. */
export function getAllTokens(): TokenDef[] {
  const result: TokenDef[] = [];
  for (const [category, tokens] of Object.entries(TOKEN_CATEGORIES)) {
    for (const name of tokens) {
      result.push({ name, category: category as TokenCategory });
    }
  }
  return result;
}

// ---------------------------------------------------------------------------
// OKLCH token values
// ---------------------------------------------------------------------------

export interface OklchValue {
  l: number; // 0–100 (percentage lightness)
  c: number; // 0–0.4  (chroma)
  h: number; // 0–360  (hue degrees)
}

/**
 * Default dark-mode OKLCH values for all tokens.
 * L is stored as 0–100 for display; the CSS uses 0–1 internally.
 */
export function getDefaultTokens(): Record<string, OklchValue> {
  return {
    // Colors
    background: { l: 14.05, c: 0.004, h: 285.8 },
    foreground: { l: 98.48, c: 0, h: 0 },
    primary: { l: 55, c: 0.016, h: 286 },
    "primary-foreground": { l: 100, c: 0, h: 0 },
    "primary-light": { l: 87, c: 0.006, h: 286 },
    "primary-middle": { l: 71, c: 0.015, h: 286 },
    "primary-dark": { l: 44, c: 0.017, h: 286 },
    secondary: { l: 27, c: 0.006, h: 286 },
    "secondary-foreground": { l: 97, c: 0.003, h: 265 },
    muted: { l: 27.41, c: 0.006, h: 286.0 },
    "muted-foreground": { l: 71.19, c: 0.013, h: 286.1 },
    accent: { l: 27.41, c: 0.006, h: 286.0 },
    "accent-foreground": { l: 98.48, c: 0, h: 0 },
    destructive: { l: 58, c: 0.16, h: 25.7 },
    "destructive-foreground": { l: 98.43, c: 0, h: 0 },
    success: { l: 79.99, c: 0.182, h: 151.8 },
    "success-foreground": { l: 38.98, c: 0.089, h: 152.7 },
    warning: { l: 86.11, c: 0.173, h: 92.0 },
    "warning-foreground": { l: 42.36, c: 0.091, h: 56.8 },
    info: { l: 62.61, c: 0.186, h: 259.6 },
    "info-foreground": { l: 38.14, c: 0.136, h: 265.3 },
    // Surfaces
    card: { l: 16.3, c: 0.006, h: 285.7 },
    "card-foreground": { l: 98.48, c: 0, h: 0 },
    popover: { l: 14.05, c: 0.004, h: 285.8 },
    "popover-foreground": { l: 98.48, c: 0, h: 0 },
    surface: { l: 16.3, c: 0.006, h: 285.7 },
    "surface-foreground": { l: 98.48, c: 0, h: 0 },
    overlay: { l: 19.5, c: 0.008, h: 285.7 },
    "overlay-foreground": { l: 98.48, c: 0, h: 0 },
    "field-background": { l: 16.3, c: 0.006, h: 285.7 },
    // Borders
    border: { l: 31.51, c: 0.007, h: 286.0 },
    "border-light": { l: 37.27, c: 0.008, h: 286.0 },
    "border-dark": { l: 23.37, c: 0.004, h: 286.1 },
    input: { l: 27.41, c: 0.006, h: 286.0 },
    ring: { l: 55, c: 0.016, h: 286 },
    // Shadows (machine tokens)
    "machine-bg": { l: 3.5, c: 0.008, h: 264 },
    "machine-panel": { l: 6, c: 0.01, h: 264 },
    "machine-panel-raised": { l: 9, c: 0.012, h: 264 },
    "machine-fg": { l: 94, c: 0.006, h: 264 },
    "machine-fg-muted": { l: 78, c: 0.008, h: 264 },
    "machine-fg-subtle": { l: 55, c: 0.01, h: 264 },
  };
}

// ---------------------------------------------------------------------------
// Slider bar formatting
// ---------------------------------------------------------------------------

/**
 * Render a text-based slider bar.
 *
 * Example output (width=20): `████████░░░░░░░░░░░░`
 *
 * @param value  Current value
 * @param min    Minimum value
 * @param max    Maximum value
 * @param width  Total character width of the bar
 */
export function formatSliderBar(
  value: number,
  min: number,
  max: number,
  width: number,
): string {
  const clamped = Math.max(min, Math.min(max, value));
  const ratio = max === min ? 0 : (clamped - min) / (max - min);
  const filled = Math.round(ratio * width);
  const empty = width - filled;
  return "\u2588".repeat(filled) + "\u2591".repeat(empty);
}

// ---------------------------------------------------------------------------
// CSS export
// ---------------------------------------------------------------------------

/**
 * Generate a CSS :root block from the current token values.
 */
export function exportThemeCSS(tokens: Record<string, OklchValue>): string {
  const lines: string[] = [":root {"];
  for (const [name, val] of Object.entries(tokens)) {
    // Convert L from percentage (0-100) to CSS value (same format as tokens file)
    lines.push(`  --${name}: ${val.l}% ${val.c} ${val.h};`);
  }
  lines.push("}");
  return lines.join("\n");
}
