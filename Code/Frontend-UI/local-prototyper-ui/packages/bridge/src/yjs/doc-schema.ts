// =============================================================================
// Y.Doc ↔ Spec Conversion
// =============================================================================
// Converts between the plain-object Spec/Theme/Meta types and the Yjs shared
// data types (Y.Map, Y.Array, Y.Text) that enable real-time collaboration.

import * as Y from "yjs";
import type { Spec, UIElement, ThemeParams, SessionMeta } from "../types.js";
import { DEFAULT_THEME } from "../types.js";
import { generateThemeCSS } from "../theme/generate-css.js";

// ---------------------------------------------------------------------------
// Spec → Y.Doc
// ---------------------------------------------------------------------------

/**
 * Populate a Y.Doc with spec, theme, and meta data.
 * This overwrites any existing data in the doc.
 */
export function specToYDoc(
  doc: Y.Doc,
  spec: Spec,
  theme: ThemeParams,
  meta: SessionMeta,
): void {
  doc.transact(() => {
    // --- spec ---
    const ySpec = doc.getMap("spec");
    ySpec.set("root", spec.root);

    const yElements = new Y.Map<Y.Map<unknown>>();
    ySpec.set("elements", yElements);

    for (const [key, element] of Object.entries(spec.elements)) {
      yElements.set(key, elementToYMap(doc, element));
    }

    // --- theme ---
    const yTheme = doc.getMap("theme");
    yTheme.set("hue", theme.hue);
    yTheme.set("chroma", theme.chroma);
    if (theme.lightness !== undefined) {
      yTheme.set("lightness", theme.lightness);
    }
    yTheme.set("grayChroma", theme.grayChroma);
    yTheme.set("radius", theme.radius);
    if (theme.font !== undefined) {
      yTheme.set("font", theme.font);
    }

    // --- themeCSS (auto-generated from theme params) ---
    const yCSS = doc.getText("themeCSS");
    if (yCSS.length > 0) {
      yCSS.delete(0, yCSS.length);
    }
    yCSS.insert(0, generateThemeCSS(theme));

    // --- meta ---
    const yMeta = doc.getMap("meta");
    yMeta.set("id", meta.id);
    yMeta.set("name", meta.name);
    yMeta.set("description", meta.description);
    yMeta.set("revision", meta.revision);
    yMeta.set("createdAt", meta.createdAt);
    yMeta.set("updatedAt", meta.updatedAt);
  });
}

// ---------------------------------------------------------------------------
// Y.Doc → Plain Objects
// ---------------------------------------------------------------------------

/** Extract the Spec from a Y.Doc. */
export function yDocToSpec(doc: Y.Doc): Spec {
  const ySpec = doc.getMap("spec");
  const root = (ySpec.get("root") as string) ?? "";
  const yElements = ySpec.get("elements") as Y.Map<Y.Map<unknown>> | undefined;

  const elements: Record<string, UIElement> = {};
  if (yElements) {
    yElements.forEach((yEl, key) => {
      elements[key] = yMapToElement(yEl);
    });
  }

  return { root, elements };
}

/** Extract ThemeParams from a Y.Doc. */
export function yDocToTheme(doc: Y.Doc): ThemeParams {
  const yTheme = doc.getMap("theme");
  return {
    hue: (yTheme.get("hue") as number) ?? DEFAULT_THEME.hue,
    chroma: (yTheme.get("chroma") as number) ?? DEFAULT_THEME.chroma,
    ...(yTheme.has("lightness")
      ? { lightness: yTheme.get("lightness") as number }
      : DEFAULT_THEME.lightness !== undefined
        ? { lightness: DEFAULT_THEME.lightness }
        : {}),
    grayChroma:
      (yTheme.get("grayChroma") as number) ?? DEFAULT_THEME.grayChroma,
    radius: (yTheme.get("radius") as number) ?? DEFAULT_THEME.radius,
    ...(yTheme.has("font") ? { font: yTheme.get("font") as string } : {}),
  };
}

/** Extract SessionMeta from a Y.Doc. */
export function yDocToMeta(doc: Y.Doc): SessionMeta {
  const yMeta = doc.getMap("meta");
  return {
    id: (yMeta.get("id") as string) ?? "",
    name: (yMeta.get("name") as string) ?? "",
    description: (yMeta.get("description") as string) ?? "",
    revision: (yMeta.get("revision") as number) ?? 0,
    createdAt: (yMeta.get("createdAt") as string) ?? "",
    updatedAt: (yMeta.get("updatedAt") as string) ?? "",
  };
}

/** Extract the theme CSS string from a Y.Doc. */
export function yDocToThemeCSS(doc: Y.Doc): string {
  return doc.getText("themeCSS").toString();
}

// ---------------------------------------------------------------------------
// Internal Helpers
// ---------------------------------------------------------------------------

/** Convert a UIElement to a Y.Map with nested Y.Map for props and Y.Array for children. */
export function elementToYMap(doc: Y.Doc, el: UIElement): Y.Map<unknown> {
  const yEl = new Y.Map<unknown>();
  yEl.set("type", el.type);

  // Props as Y.Map for concurrent editing
  const yProps = new Y.Map<unknown>();
  for (const [k, v] of Object.entries(el.props)) {
    yProps.set(k, v);
  }
  yEl.set("props", yProps);

  // Children as Y.Array
  const yChildren = new Y.Array<string>();
  if (el.children && el.children.length > 0) {
    yChildren.push(el.children);
  }
  yEl.set("children", yChildren);

  return yEl;
}

/** Convert a Y.Map back to a plain UIElement. */
export function yMapToElement(yMap: Y.Map<unknown>): UIElement {
  const type = (yMap.get("type") as string) ?? "";

  // Props
  const yProps = yMap.get("props") as Y.Map<unknown> | undefined;
  const props: Record<string, unknown> = {};
  if (yProps) {
    yProps.forEach((v, k) => {
      props[k] = v;
    });
  }

  // Children
  const yChildren = yMap.get("children") as Y.Array<string> | undefined;
  const children: string[] = yChildren ? yChildren.toArray() : [];

  return { type, props, ...(children.length > 0 ? { children } : {}) };
}
