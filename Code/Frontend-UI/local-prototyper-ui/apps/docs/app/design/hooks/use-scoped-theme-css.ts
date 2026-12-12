"use client";

import { useEffect } from "react";
import {
  THEME_BUILDER_BOTTOM_SHEET_ID,
  THEME_BUILDER_CONTENT_ID,
  THEME_BUILDER_PAGE_ID,
} from "@/app/themes/constants";

const STYLE_ID = "design-workspace-theme-css";

const lightSelector = `#${THEME_BUILDER_PAGE_ID}[data-theme="light"] :is(#${THEME_BUILDER_CONTENT_ID}, #${THEME_BUILDER_BOTTOM_SHEET_ID}, #${THEME_BUILDER_CONTENT_ID} [role='dialog'])`;
const darkSelector = `#${THEME_BUILDER_PAGE_ID}[data-theme="dark"] :is(#${THEME_BUILDER_CONTENT_ID}, #${THEME_BUILDER_BOTTOM_SHEET_ID}, #${THEME_BUILDER_CONTENT_ID} [role='dialog'])`;

function scopeThemeCSS(css: string): string {
  return css
    .replace(/:root\s*\{/g, `${lightSelector} {`)
    .replace(/\.dark\s*\{/g, `${darkSelector} {`);
}

export function useScopedThemeCss(css: string) {
  useEffect(() => {
    const styleEl =
      (document.getElementById(STYLE_ID) as HTMLStyleElement | null) ??
      document.createElement("style");

    styleEl.id = STYLE_ID;
    styleEl.textContent = css ? scopeThemeCSS(css) : "";

    if (!styleEl.parentNode) {
      document.head.appendChild(styleEl);
    }

    return () => {
      styleEl.remove();
    };
  }, [css]);
}
