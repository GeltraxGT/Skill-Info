// ── DOM Element IDs ──────────────────────────────────────────────────────────
export const THEME_BUILDER_PAGE_ID = "theme-builder-page";
export const THEME_BUILDER_CONTENT_ID = "theme-builder-content";
export const THEME_BUILDER_BOTTOM_SHEET_ID = "theme-builder-bottom-sheet";
export const THEME_STYLE_ID = "theme-builder-vars";
export const FONT_LINK_ID_PREFIX = "theme-font-";

// ── LocalStorage Keys ────────────────────────────────────────────────────────
export const LOCAL_STORAGE_KEYS = {
  SHUFFLE_WARNING_SHOWN: "shuffle-warning-shown",
} as const;

// ── Adaptive Colors ──────────────────────────────────────────────────────────
// Colors that need different accent values in light vs dark modes
// Key is the oklch string formed from lightness/chroma/hue
export const adaptiveColors: Record<string, { light: string; dark: string }> = {
  "oklch(0 0 0)": {
    light: "oklch(0 0 0)",
    dark: "oklch(0.9848 0 0)",
  },
};

// ── Radius System ────────────────────────────────────────────────────────────
export const radiusIds = [
  "none",
  "extra-small",
  "small",
  "medium",
  "large",
  "extra-large",
] as const;

export type RadiusId = (typeof radiusIds)[number];

export const radiusOptions: Array<{
  id: RadiusId;
  label: string;
  cssValue: string;
  description: string;
}> = [
  { id: "none", label: "-", cssValue: "0", description: "none" },
  {
    id: "extra-small",
    label: "XS",
    cssValue: "0.125rem",
    description: "extra small",
  },
  { id: "small", label: "S", cssValue: "0.25rem", description: "small" },
  { id: "medium", label: "M", cssValue: "0.5rem", description: "medium" },
  { id: "large", label: "L", cssValue: "0.75rem", description: "large" },
  {
    id: "extra-large",
    label: "XL",
    cssValue: "1rem",
    description: "extra large",
  },
];

/** Map radius ID → CSS value */
export const radiusCssMap = Object.fromEntries(
  radiusOptions.map((r) => [r.id, r.cssValue]),
) as Record<RadiusId, string>;

/**
 * Compute a set of derived radius tokens from a base value.
 * Used internally by both `getRadiusDerivedVariables` and
 * `getFieldRadiusDerivedVariables`.
 */
function computeRadiusScale(
  baseValue: string,
  prefix: string,
): Record<string, string> {
  // If radius is "0", all derived values are also "0"
  if (baseValue === "0") {
    return {
      [`${prefix}-xs`]: "0",
      [`${prefix}-sm`]: "0",
      [`${prefix}-md`]: "0",
      [`${prefix}-lg`]: "0",
      [`${prefix}-xl`]: "0",
      [`${prefix}-2xl`]: "0",
      [`${prefix}-3xl`]: "0",
      [`${prefix}-4xl`]: "0",
    };
  }

  // Parse the base value to compute relative sizes
  const base = parseFloat(baseValue); // e.g. 0.5 from "0.5rem"

  return {
    [`${prefix}-xs`]: `${(base * 0.25).toFixed(4)}rem`,
    [`${prefix}-sm`]: `${(base * 0.5).toFixed(4)}rem`,
    [`${prefix}-md`]: `${base}rem`,
    [`${prefix}-lg`]: `${(base * 1.5).toFixed(4)}rem`,
    [`${prefix}-xl`]: `${(base * 2).toFixed(4)}rem`,
    [`${prefix}-2xl`]: `${(base * 3).toFixed(4)}rem`,
    [`${prefix}-3xl`]: `${(base * 4).toFixed(4)}rem`,
    [`${prefix}-4xl`]: `${(base * 6).toFixed(4)}rem`,
  };
}

/**
 * Derived radius tokens computed from the base --radius value.
 * These are injected alongside --radius in the content-level CSS.
 */
export function getRadiusDerivedVariables(
  baseRadius: string,
): Record<string, string> {
  return computeRadiusScale(baseRadius, "--radius");
}

/**
 * Derived field-radius tokens computed from the base --field-radius value.
 * These are injected alongside --field-radius in the content-level CSS.
 */
export function getFieldRadiusDerivedVariables(
  baseFieldRadius: string,
): Record<string, string> {
  return computeRadiusScale(baseFieldRadius, "--field-radius");
}

// ── Font System ──────────────────────────────────────────────────────────────
export interface FontConfig {
  id: string;
  label: string;
  /** CSS variable name, e.g. "--font-inter" */
  variable: string;
  /** Font family name for CSS, e.g. "Inter" */
  familyName: string;
  cdnUrl: string | null;
}

export const fonts: FontConfig[] = [
  {
    id: "geist",
    label: "Geist",
    variable: "--font-geist-sans",
    familyName: "Geist",
    cdnUrl: null, // Loaded by Next.js layout
  },
  {
    id: "inter",
    label: "Inter",
    variable: "--font-inter",
    familyName: "Inter",
    cdnUrl:
      "https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap",
  },
  {
    id: "dm-sans",
    label: "DM Sans",
    variable: "--font-dm-sans",
    familyName: "DM Sans",
    cdnUrl:
      "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap",
  },
  {
    id: "figtree",
    label: "Figtree",
    variable: "--font-figtree",
    familyName: "Figtree",
    cdnUrl:
      "https://fonts.googleapis.com/css2?family=Figtree:ital,wght@0,300..900;1,300..900&display=swap",
  },
  {
    id: "outfit",
    label: "Outfit",
    variable: "--font-outfit",
    familyName: "Outfit",
    cdnUrl:
      "https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap",
  },
  {
    id: "plus-jakarta",
    label: "Plus Jakarta Sans",
    variable: "--font-plus-jakarta",
    familyName: "Plus Jakarta Sans",
    cdnUrl:
      "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap",
  },
  {
    id: "nunito",
    label: "Nunito",
    variable: "--font-nunito",
    familyName: "Nunito",
    cdnUrl:
      "https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,200..1000;1,200..1000&display=swap",
  },
  {
    id: "raleway",
    label: "Raleway",
    variable: "--font-raleway",
    familyName: "Raleway",
    cdnUrl:
      "https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,100..900;1,100..900&display=swap",
  },
  {
    id: "source-sans",
    label: "Source Sans 3",
    variable: "--font-source-sans",
    familyName: "Source Sans 3",
    cdnUrl:
      "https://fonts.googleapis.com/css2?family=Source+Sans+3:ital,wght@0,200..900;1,200..900&display=swap",
  },
  {
    id: "work-sans",
    label: "Work Sans",
    variable: "--font-work-sans",
    familyName: "Work Sans",
    cdnUrl:
      "https://fonts.googleapis.com/css2?family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap",
  },
  {
    id: "system",
    label: "System UI",
    variable: "--font-system",
    familyName: "system-ui",
    cdnUrl: null,
  },
  {
    id: "serif",
    label: "Serif",
    variable: "--font-serif",
    familyName: "Georgia, serif",
    cdnUrl: null,
  },
];

export const fontMap = new Map(fonts.map((f) => [f.id, f]));
export const fontIds = fonts.map((f) => f.id);

// ── Theme Variable Keys ──────────────────────────────────────────────────────
export const themeVariableKeys = [
  "hue",
  "chroma",
  "lightness",
  "grayChroma",
  "radius",
  "font",
] as const;

export type ThemeVariableKey = (typeof themeVariableKeys)[number];
