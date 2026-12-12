import { FONT_LINK_ID_PREFIX } from "../constants";

const FONT_LINK_ATTR = "data-theme-builder-font";

/** Remove all theme-builder font <link> elements from <head> */
export function removeFontLinks(): void {
  document
    .querySelectorAll(`link[${FONT_LINK_ATTR}]`)
    .forEach((el) => el.remove());
}

/**
 * Inject a Google Fonts <link> into <head>.
 * Each font gets a unique link ID, so duplicates are prevented by the
 * getElementById check. Multiple font links can coexist (for font previews).
 */
export function injectFontLink(fontId: string, cdnUrl: string): void {
  const linkId = `${FONT_LINK_ID_PREFIX}${fontId}`;

  // Already present for this exact font — nothing to do
  if (document.getElementById(linkId)) return;

  const link = document.createElement("link");
  link.id = linkId;
  link.rel = "stylesheet";
  link.href = cdnUrl;
  link.setAttribute(FONT_LINK_ATTR, fontId);
  document.head.appendChild(link);
}

const FONT_VAR_STYLE_ID = "theme-builder-font-var";

/**
 * Inject a :root CSS variable definition for a font family.
 * e.g. :root { --font-inter: "Inter", sans-serif; }
 */
export function injectFontVariable(variable: string, familyName: string): void {
  const css = `:root { ${variable}: ${familyName}, sans-serif; }`;

  let styleEl = document.getElementById(
    FONT_VAR_STYLE_ID,
  ) as HTMLStyleElement | null;
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = FONT_VAR_STYLE_ID;
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = css;
}

/** Remove injected font variable style on unmount */
export function removeFontVariable(): void {
  const el = document.getElementById(FONT_VAR_STYLE_ID);
  if (el) el.remove();
}
