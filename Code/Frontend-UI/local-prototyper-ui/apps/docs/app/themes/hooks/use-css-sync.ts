"use client";

import { useEffect } from "react";
import { THEME_STYLE_ID, fontMap, radiusCssMap } from "../constants";
import { buildTwoTierCSS } from "../utils/generate-css-variables";
import {
  injectFontLink,
  injectFontVariable,
  removeFontLinks,
  removeFontVariable,
} from "../utils/font-utils";
import { findMatchingTheme, themeValuesById } from "../theme-values";
import type { ThemeState } from "./use-theme-state";

/**
 * Syncs theme state to the DOM via two-tier CSS injection:
 * - Page-level: colors only (toolbar/controls reflect accent)
 * - Content-level: colors + radius + body/heading fonts (preview container + overlays)
 *
 * Font loading uses a two-step approach:
 * 1. Inject CDN <link> to load the font face
 * 2. Inject :root { --font-variable: "FontName", sans-serif } to define the CSS variable
 * 3. Set --font-sans / --font-heading: var(--font-variable) in the scoped CSS
 */
export function useCssSync(state: ThemeState) {
  const { hue, chroma, lightness, grayChroma, radius, font, mode } = state;

  useEffect(() => {
    // Resolve font config
    const fontConfig = fontMap.get(font);
    if (!fontConfig) return;

    // Step 1: Load font from CDN if needed
    if (fontConfig.cdnUrl) {
      injectFontLink(font, fontConfig.cdnUrl);
    }

    // Step 2: Define the CSS variable for this font at :root
    // (for geist, --font-geist-sans is already defined by Next.js, but we still inject it for consistency)
    if (font !== "geist") {
      const familyValue = fontConfig.familyName.includes(",")
        ? fontConfig.familyName
        : `"${fontConfig.familyName}"`;
      injectFontVariable(fontConfig.variable, familyValue);
    }

    // Step 3: Use var(--font-variable) in the scoped CSS
    const fontReference = `var(${fontConfig.variable})`;

    // Resolve radius CSS values
    const radiusCSS = radiusCssMap[radius] ?? "0.5rem";

    // Find matching theme for semantic overrides
    const matchingThemeId = findMatchingTheme({
      hue,
      chroma,
      lightness,
      grayChroma,
    });
    const semanticOverrides = matchingThemeId
      ? themeValuesById[matchingThemeId].semanticOverrides
      : undefined;

    // Build two-tier CSS
    const css = buildTwoTierCSS({
      params: { hue, chroma, lightness, grayChroma, semanticOverrides },
      radiusValue: radiusCSS,
      fieldRadiusValue: radiusCSS,
      fontFamily: fontReference,
      semanticOverrides,
    });

    // Inject/update style element
    let styleEl = document.getElementById(
      THEME_STYLE_ID,
    ) as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = THEME_STYLE_ID;
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = css;
  }, [hue, chroma, lightness, grayChroma, radius, font, mode]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      const styleEl = document.getElementById(THEME_STYLE_ID);
      if (styleEl) styleEl.remove();
      removeFontVariable();
      removeFontLinks();
    };
  }, []);
}
