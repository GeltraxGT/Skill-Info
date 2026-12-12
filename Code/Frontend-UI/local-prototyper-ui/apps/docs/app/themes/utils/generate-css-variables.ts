import type { ThemeParams } from "./generate-theme-colors";
import type { ThemeSemanticOverrides } from "../theme-values";
import { generateThemeColors } from "./generate-theme-colors";
import {
  THEME_BUILDER_PAGE_ID,
  THEME_BUILDER_CONTENT_ID,
  THEME_BUILDER_BOTTOM_SHEET_ID,
  getRadiusDerivedVariables,
  getFieldRadiusDerivedVariables,
  adaptiveColors,
} from "../constants";

// ── CSS Selectors ────────────────────────────────────────────────────────────

const PAGE_SELECTOR = `#${THEME_BUILDER_PAGE_ID}`;

const CONTENT_SELECTORS = [
  `#${THEME_BUILDER_CONTENT_ID}`,
  `#${THEME_BUILDER_BOTTOM_SHEET_ID}`,
  `#${THEME_BUILDER_CONTENT_ID} [role='dialog']`,
].join(", ");

// ── Helpers ──────────────────────────────────────────────────────────────────

function buildVarsCSS(vars: Record<string, string>): string {
  return Object.entries(vars)
    .map(([prop, val]) => `  ${prop}: ${val};`)
    .join("\n");
}

function buildColorVars(
  baseVars: Record<string, string>,
): Record<string, string> {
  const result: Record<string, string> = {};

  for (const [key, value] of Object.entries(baseVars)) {
    result[key] = value;
    // Also create Tailwind --color-* aliases
    const colorKey = `--color-${key.slice(2)}`;
    result[colorKey] = `oklch(${value})`;
  }

  return result;
}

function buildDerivedVars(
  vars: Record<string, string>,
  mode: "light" | "dark",
): Record<string, string> {
  const result: Record<string, string> = {};

  const p = vars["--primary"];
  const pf = vars["--primary-foreground"];
  const d = vars["--destructive"];
  const df = vars["--destructive-foreground"];
  const s = vars["--success"];
  const sf = vars["--success-foreground"];
  const w = vars["--warning"];
  const wf = vars["--warning-foreground"];
  const a = vars["--accent"];
  const af = vars["--accent-foreground"];
  const surf = vars["--surface"];
  const surff = vars["--surface-foreground"];

  // Hover variants
  result["--primary-hover"] =
    `color-mix(in oklab, oklch(${p}) 90%, oklch(${pf}) 10%)`;
  result["--color-primary-hover"] = result["--primary-hover"];
  result["--destructive-hover"] =
    `color-mix(in oklab, oklch(${d}) 90%, oklch(${df}) 10%)`;
  result["--color-destructive-hover"] = result["--destructive-hover"];
  result["--success-hover"] =
    `color-mix(in oklab, oklch(${s}) 90%, oklch(${sf}) 10%)`;
  result["--color-success-hover"] = result["--success-hover"];
  result["--warning-hover"] =
    `color-mix(in oklab, oklch(${w}) 90%, oklch(${wf}) 10%)`;
  result["--color-warning-hover"] = result["--warning-hover"];
  result["--accent-hover"] =
    `color-mix(in oklab, oklch(${a}) 92%, oklch(${af}) 8%)`;
  result["--color-accent-hover"] = result["--accent-hover"];

  // Soft variants
  result["--primary-soft"] =
    `color-mix(in oklab, oklch(${p}) 15%, transparent)`;
  result["--color-primary-soft"] = result["--primary-soft"];
  result["--primary-soft-hover"] =
    `color-mix(in oklab, oklch(${p}) 20%, transparent)`;
  result["--color-primary-soft-hover"] = result["--primary-soft-hover"];
  result["--destructive-soft"] =
    `color-mix(in oklab, oklch(${d}) 15%, transparent)`;
  result["--color-destructive-soft"] = result["--destructive-soft"];
  result["--destructive-soft-hover"] =
    `color-mix(in oklab, oklch(${d}) 20%, transparent)`;
  result["--color-destructive-soft-hover"] = result["--destructive-soft-hover"];

  // Surface derived
  result["--surface-secondary"] =
    `color-mix(in oklab, oklch(${surf}) 94%, oklch(${surff}) 6%)`;
  result["--color-surface-secondary"] = result["--surface-secondary"];
  result["--surface-tertiary"] =
    `color-mix(in oklab, oklch(${surf}) 88%, oklch(${surff}) 12%)`;
  result["--color-surface-tertiary"] = result["--surface-tertiary"];

  // Field border
  if (mode === "light") {
    result["--field-border"] = "oklch(0% 0 0 / 0.12)";
    result["--color-field-border"] = "oklch(0% 0 0 / 0.12)";
    result["--field-border-hover"] = "oklch(0% 0 0 / 0.22)";
    result["--color-field-border-hover"] = "oklch(0% 0 0 / 0.22)";
  } else {
    result["--field-border"] = "oklch(100% 0 0 / 0.12)";
    result["--color-field-border"] = "oklch(100% 0 0 / 0.12)";
    result["--field-border-hover"] = "oklch(100% 0 0 / 0.22)";
    result["--color-field-border-hover"] = "oklch(100% 0 0 / 0.22)";
  }
  result["--field-border-invalid"] = `oklch(${d})`;
  result["--color-field-border-invalid"] = `oklch(${d})`;

  // Dark mode shadow isolation
  if (mode === "dark") {
    result["--shadow-surface"] = "none";
    result["--shadow-field"] = "inset 0 0 0 1px oklch(100% 0 0 / 0.06)";
    result["--shadow-overlay"] =
      "0 16px 48px oklch(0% 0 0 / 0.4), 0 2px 8px oklch(0% 0 0 / 0.3)";
  }

  return result;
}

// ── Two-Tier CSS Builder ─────────────────────────────────────────────────────

export interface BuildCSSOptions {
  params: ThemeParams;
  radiusValue: string;
  fieldRadiusValue: string;
  fontFamily: string;
  semanticOverrides?: ThemeSemanticOverrides;
}

/**
 * Build two-tier CSS for the theme builder:
 * - Page-level (colors only) for toolbar/controls to reflect accent color
 * - Content-level (colors + radius + body/heading fonts) for preview container
 *
 * Both tiers include proper light AND dark mode rules.
 */
export function buildTwoTierCSS(options: BuildCSSOptions): string {
  const {
    params,
    radiusValue,
    fieldRadiusValue,
    fontFamily,
    semanticOverrides,
  } = options;

  // Check for adaptive colors (like pure black)
  const accentKey = `oklch(${params.lightness} ${params.chroma} ${params.hue})`;
  const isAdaptive = accentKey in adaptiveColors;

  // Generate colors with semantic overrides
  const fullParams = { ...params, semanticOverrides };
  const colors = generateThemeColors(fullParams);

  // Build color variables with Tailwind aliases
  const lightColorVars = {
    ...buildColorVars(colors.light),
    ...buildDerivedVars(colors.light, "light"),
  };
  const darkColorVars = {
    ...buildColorVars(colors.dark),
    ...buildDerivedVars(colors.dark, "dark"),
  };

  // If adaptive, override the primary/ring colors per mode
  if (isAdaptive) {
    const adaptive = adaptiveColors[accentKey];
    // Light mode uses the light adaptive accent
    lightColorVars["--primary"] = adaptive.light
      .replace("oklch(", "")
      .replace(")", "");
    lightColorVars["--color-primary"] = adaptive.light;
    lightColorVars["--ring"] = lightColorVars["--primary"];
    lightColorVars["--color-ring"] = lightColorVars["--color-primary"];
    // Dark mode uses the dark adaptive accent
    darkColorVars["--primary"] = adaptive.dark
      .replace("oklch(", "")
      .replace(")", "");
    darkColorVars["--color-primary"] = adaptive.dark;
    darkColorVars["--ring"] = darkColorVars["--primary"];
    darkColorVars["--color-ring"] = darkColorVars["--color-primary"];
  }

  // Common variables (radius, body + heading font) — content-level only
  const commonVars: Record<string, string> = {
    "--radius": radiusValue,
    "--field-radius": fieldRadiusValue,
    "--font-sans": fontFamily,
    "--font-heading": fontFamily,
    ...getRadiusDerivedVariables(radiusValue),
    ...getFieldRadiusDerivedVariables(fieldRadiusValue),
  };

  // Full content vars = colors + common
  const fullLightVars = { ...lightColorVars, ...commonVars };
  const fullDarkVars = { ...darkColorVars, ...commonVars };

  return `
/* Content level: colors + radius + fonts — scoped to the preview canvas only */
${PAGE_SELECTOR}[data-theme="light"] :is(${CONTENT_SELECTORS}) {
${buildVarsCSS(fullLightVars)}
}

${PAGE_SELECTOR}[data-theme="dark"] :is(${CONTENT_SELECTORS}) {
${buildVarsCSS(fullDarkVars)}
}
`;
}

// ── Export CSS (for copy/paste) ──────────────────────────────────────────────

/** Base color token names that store raw OKLCH components (e.g. "55% 0.24 264") */
const OKLCH_BASE_TOKENS = new Set([
  "background",
  "foreground",
  "card",
  "card-foreground",
  "popover",
  "popover-foreground",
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
  "border",
  "border-light",
  "border-dark",
  "input",
  "ring",
  "surface",
  "surface-foreground",
  "overlay",
  "overlay-foreground",
  "field-background",
]);

/** Derived tokens whose values are already resolved colors (color-mix / oklch) */
const DERIVED_COLOR_TOKENS = [
  "primary-hover",
  "destructive-hover",
  "success-hover",
  "warning-hover",
  "accent-hover",
  "primary-soft",
  "primary-soft-hover",
  "destructive-soft",
  "destructive-soft-hover",
  "surface-secondary",
  "surface-tertiary",
  "field-border",
  "field-border-hover",
  "field-border-invalid",
];

/**
 * Generate exportable CSS for user to copy into their globals.css.
 * Outputs :root (light) and .dark blocks with Tailwind v4 color aliases.
 */
export function generateExportCSS(
  params: ThemeParams,
  radiusValue: string,
  fontFamily?: string,
  fieldRadiusValue?: string,
): string {
  const colors = generateThemeColors(params);

  const lightLines = buildExportBlock(
    colors.light,
    "light",
    radiusValue,
    fieldRadiusValue,
  );
  const darkLines = buildExportBlock(
    colors.dark,
    "dark",
    radiusValue,
    fieldRadiusValue,
  );

  const parts: string[] = [];

  // Header comment
  parts.push(`/* Generated by Prototyper UI Theme Builder`);
  parts.push(` * https://prototyper-ui.com/themes`);
  parts.push(` */`);
  parts.push("");

  // Font comment if non-default
  if (fontFamily && fontFamily !== "var(--font-geist-sans)") {
    parts.push(`/* Font: ${fontFamily} */`);
  }

  // Main theme blocks
  parts.push(`:root {\n${lightLines}\n}`);
  parts.push("");
  parts.push(`.dark {\n${darkLines}\n}`);

  // Selector hint
  parts.push("");
  parts.push(
    `/* Tip: You can scope your theme to a data attribute instead of :root / .dark:`,
  );
  parts.push(` *`);
  parts.push(` *   [data-theme="custom"]       { ... light values ... }`);
  parts.push(` *   [data-theme="custom"].dark   { ... dark values ... }`);
  parts.push(` *`);
  parts.push(` * This lets you run multiple themes on the same page.`);
  parts.push(` */`);

  return parts.join("\n");
}

function buildExportBlock(
  vars: Record<string, string>,
  mode: "light" | "dark",
  radiusValue: string,
  fieldRadiusValue?: string,
): string {
  const lines: string[] = [];

  // Base color tokens (raw OKLCH components)
  for (const [key, value] of Object.entries(vars)) {
    lines.push(`  ${key}: ${value};`);
  }

  // Derived interaction tokens
  const p = vars["--primary"];
  const pf = vars["--primary-foreground"];
  const d = vars["--destructive"];
  const df = vars["--destructive-foreground"];
  const s = vars["--success"];
  const sf = vars["--success-foreground"];
  const w = vars["--warning"];
  const wf = vars["--warning-foreground"];
  const a = vars["--accent"];
  const af = vars["--accent-foreground"];
  const surf = vars["--surface"];
  const surff = vars["--surface-foreground"];

  lines.push("");
  lines.push("  /* Derived */");
  lines.push(
    `  --primary-hover: color-mix(in oklab, oklch(${p}) 90%, oklch(${pf}) 10%);`,
  );
  lines.push(
    `  --destructive-hover: color-mix(in oklab, oklch(${d}) 90%, oklch(${df}) 10%);`,
  );
  lines.push(
    `  --success-hover: color-mix(in oklab, oklch(${s}) 90%, oklch(${sf}) 10%);`,
  );
  lines.push(
    `  --warning-hover: color-mix(in oklab, oklch(${w}) 90%, oklch(${wf}) 10%);`,
  );
  lines.push(
    `  --accent-hover: color-mix(in oklab, oklch(${a}) 92%, oklch(${af}) 8%);`,
  );
  lines.push(
    `  --primary-soft: color-mix(in oklab, oklch(${p}) 15%, transparent);`,
  );
  lines.push(
    `  --primary-soft-hover: color-mix(in oklab, oklch(${p}) 20%, transparent);`,
  );
  lines.push(
    `  --destructive-soft: color-mix(in oklab, oklch(${d}) 15%, transparent);`,
  );
  lines.push(
    `  --destructive-soft-hover: color-mix(in oklab, oklch(${d}) 20%, transparent);`,
  );
  lines.push(
    `  --surface-secondary: color-mix(in oklab, oklch(${surf}) 94%, oklch(${surff}) 6%);`,
  );
  lines.push(
    `  --surface-tertiary: color-mix(in oklab, oklch(${surf}) 88%, oklch(${surff}) 12%);`,
  );

  if (mode === "light") {
    lines.push(`  --field-border: oklch(0% 0 0 / 0.12);`);
    lines.push(`  --field-border-hover: oklch(0% 0 0 / 0.22);`);
  } else {
    lines.push(`  --field-border: oklch(100% 0 0 / 0.12);`);
    lines.push(`  --field-border-hover: oklch(100% 0 0 / 0.22);`);
  }
  lines.push(`  --field-border-invalid: oklch(${d});`);

  // Radius & derived scale (light mode only — shared across modes)
  if (mode === "light") {
    lines.push(`  --radius: ${radiusValue};`);
    const radiusDerived = getRadiusDerivedVariables(radiusValue);
    for (const [key, value] of Object.entries(radiusDerived)) {
      lines.push(`  ${key}: ${value};`);
    }

    if (fieldRadiusValue) {
      lines.push(`  --field-radius: ${fieldRadiusValue};`);
      const fieldRadiusDerived =
        getFieldRadiusDerivedVariables(fieldRadiusValue);
      for (const [key, value] of Object.entries(fieldRadiusDerived)) {
        lines.push(`  ${key}: ${value};`);
      }
    }
  }

  // Tailwind v4 color aliases — enables bg-*, text-*, border-* utilities
  lines.push("");
  lines.push(
    "  /* Tailwind v4 color aliases (--color-* → bg-*, text-*, border-*) */",
  );

  // Base tokens: --color-X: oklch(var(--X))
  for (const token of OKLCH_BASE_TOKENS) {
    if (`--${token}` in vars) {
      lines.push(`  --color-${token}: oklch(var(--${token}));`);
    }
  }

  // Derived tokens: --color-X: var(--X) (values are already resolved colors)
  for (const token of DERIVED_COLOR_TOKENS) {
    lines.push(`  --color-${token}: var(--${token});`);
  }

  return lines.join("\n");
}
