// =============================================================================
// Tests — Y.Doc ↔ Spec Conversion (doc-schema)
// =============================================================================

import { describe, it, expect } from "vitest";
import * as Y from "yjs";
import {
  specToYDoc,
  yDocToSpec,
  yDocToTheme,
  yDocToMeta,
  yDocToThemeCSS,
  elementToYMap,
  yMapToElement,
} from "../src/yjs/doc-schema.js";
import type {
  Spec,
  ThemeParams,
  SessionMeta,
  UIElement,
} from "../src/types.js";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function makeMeta(overrides?: Partial<SessionMeta>): SessionMeta {
  return {
    id: "test-123",
    name: "Test Session",
    description: "A test session",
    revision: 0,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
    ...overrides,
  };
}

function makeTheme(overrides?: Partial<ThemeParams>): ThemeParams {
  return {
    hue: 253.83,
    chroma: 0.195,
    lightness: 0.6204,
    grayChroma: 0.0015,
    radius: 8,
    ...overrides,
  };
}

function makeSpec(overrides?: Partial<Spec>): Spec {
  return {
    root: "container",
    elements: {
      container: {
        type: "Card",
        props: { className: "p-6" },
        children: ["heading"],
      },
      heading: {
        type: "Heading",
        props: { level: 2, children: "Hello" },
      },
    },
    ...overrides,
  };
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("doc-schema: Spec → Y.Doc → Spec round-trip", () => {
  it("preserves root", () => {
    const doc = new Y.Doc();
    const spec = makeSpec();
    specToYDoc(doc, spec, makeTheme(), makeMeta());
    const result = yDocToSpec(doc);
    expect(result.root).toBe("container");
  });

  it("preserves all element keys", () => {
    const doc = new Y.Doc();
    const spec = makeSpec();
    specToYDoc(doc, spec, makeTheme(), makeMeta());
    const result = yDocToSpec(doc);
    expect(Object.keys(result.elements).sort()).toEqual([
      "container",
      "heading",
    ]);
  });

  it("preserves element types", () => {
    const doc = new Y.Doc();
    const spec = makeSpec();
    specToYDoc(doc, spec, makeTheme(), makeMeta());
    const result = yDocToSpec(doc);
    expect(result.elements["container"].type).toBe("Card");
    expect(result.elements["heading"].type).toBe("Heading");
  });

  it("preserves element props", () => {
    const doc = new Y.Doc();
    const spec = makeSpec();
    specToYDoc(doc, spec, makeTheme(), makeMeta());
    const result = yDocToSpec(doc);
    expect(result.elements["container"].props).toEqual({ className: "p-6" });
    expect(result.elements["heading"].props).toEqual({
      level: 2,
      children: "Hello",
    });
  });

  it("preserves element children", () => {
    const doc = new Y.Doc();
    const spec = makeSpec();
    specToYDoc(doc, spec, makeTheme(), makeMeta());
    const result = yDocToSpec(doc);
    expect(result.elements["container"].children).toEqual(["heading"]);
  });

  it("full round-trip preserves all data", () => {
    const doc = new Y.Doc();
    const spec = makeSpec();
    specToYDoc(doc, spec, makeTheme(), makeMeta());
    const result = yDocToSpec(doc);
    expect(result).toEqual(spec);
  });
});

describe("doc-schema: nested props", () => {
  it("handles string, number, boolean props", () => {
    const doc = new Y.Doc();
    const spec: Spec = {
      root: "el",
      elements: {
        el: {
          type: "Input",
          props: { placeholder: "Type here", maxLength: 100, disabled: false },
        },
      },
    };
    specToYDoc(doc, spec, makeTheme(), makeMeta());
    const result = yDocToSpec(doc);
    expect(result.elements["el"].props).toEqual({
      placeholder: "Type here",
      maxLength: 100,
      disabled: false,
    });
  });

  it("handles null props", () => {
    const doc = new Y.Doc();
    const spec: Spec = {
      root: "el",
      elements: {
        el: { type: "Box", props: { value: null } },
      },
    };
    specToYDoc(doc, spec, makeTheme(), makeMeta());
    const result = yDocToSpec(doc);
    expect(result.elements["el"].props.value).toBeNull();
  });
});

describe("doc-schema: children arrays", () => {
  it("converts children to Y.Array and back", () => {
    const doc = new Y.Doc();
    const spec = makeSpec({
      elements: {
        parent: { type: "Box", props: {}, children: ["a", "b", "c"] },
        a: { type: "Text", props: {} },
        b: { type: "Text", props: {} },
        c: { type: "Text", props: {} },
      },
    });
    specToYDoc(doc, spec, makeTheme(), makeMeta());
    const result = yDocToSpec(doc);
    expect(result.elements["parent"].children).toEqual(["a", "b", "c"]);
  });

  it("element with no children omits children key", () => {
    const doc = new Y.Doc();
    const spec: Spec = {
      root: "el",
      elements: {
        el: { type: "Text", props: { children: "Hi" } },
      },
    };
    specToYDoc(doc, spec, makeTheme(), makeMeta());
    const result = yDocToSpec(doc);
    expect(result.elements["el"].children).toBeUndefined();
  });

  it("element with empty children array omits children key", () => {
    const doc = new Y.Doc();
    const spec: Spec = {
      root: "el",
      elements: {
        el: { type: "Box", props: {}, children: [] },
      },
    };
    specToYDoc(doc, spec, makeTheme(), makeMeta());
    const result = yDocToSpec(doc);
    // Empty children should be omitted (consistent with no children)
    expect(result.elements["el"].children).toBeUndefined();
  });
});

describe("doc-schema: theme conversion", () => {
  it("preserves all theme params", () => {
    const doc = new Y.Doc();
    const theme = makeTheme({
      hue: 180,
      chroma: 0.3,
      grayChroma: 0.02,
      radius: 8,
    });
    specToYDoc(doc, makeSpec(), theme, makeMeta());
    const result = yDocToTheme(doc);
    expect(result).toEqual(theme);
  });

  it("preserves optional font", () => {
    const doc = new Y.Doc();
    const theme = makeTheme({ font: "Inter" });
    specToYDoc(doc, makeSpec(), theme, makeMeta());
    const result = yDocToTheme(doc);
    expect(result.font).toBe("Inter");
  });

  it("omits font when not set", () => {
    const doc = new Y.Doc();
    const theme = makeTheme();
    specToYDoc(doc, makeSpec(), theme, makeMeta());
    const result = yDocToTheme(doc);
    expect(result).not.toHaveProperty("font");
  });
});

describe("doc-schema: meta conversion", () => {
  it("preserves all meta fields", () => {
    const doc = new Y.Doc();
    const meta = makeMeta({
      id: "abc-999",
      name: "My Design",
      description: "Cool",
    });
    specToYDoc(doc, makeSpec(), makeTheme(), meta);
    const result = yDocToMeta(doc);
    expect(result).toEqual(meta);
  });

  it("handles empty description", () => {
    const doc = new Y.Doc();
    const meta = makeMeta({ description: "" });
    specToYDoc(doc, makeSpec(), makeTheme(), meta);
    const result = yDocToMeta(doc);
    expect(result.description).toBe("");
  });
});

describe("doc-schema: themeCSS", () => {
  it("auto-generates CSS from theme params", () => {
    const doc = new Y.Doc();
    specToYDoc(doc, makeSpec(), makeTheme(), makeMeta());
    const css = yDocToThemeCSS(doc);
    expect(css).toContain(":root {");
    expect(css).toContain(".dark {");
    expect(css).toContain("--primary:");
  });

  it("stores and retrieves CSS string via Y.Text", () => {
    const doc = new Y.Doc();
    specToYDoc(doc, makeSpec(), makeTheme(), makeMeta());

    // Overwrite auto-generated CSS with a manual value
    const yCSS = doc.getText("themeCSS");
    yCSS.delete(0, yCSS.length);
    yCSS.insert(0, ":root { --primary: oklch(50% 0.2 264); }");

    expect(yDocToThemeCSS(doc)).toBe(
      ":root { --primary: oklch(50% 0.2 264); }",
    );
  });
});

describe("doc-schema: empty spec", () => {
  it("handles spec with no elements", () => {
    const doc = new Y.Doc();
    const spec: Spec = { root: "", elements: {} };
    specToYDoc(doc, spec, makeTheme(), makeMeta());
    const result = yDocToSpec(doc);
    expect(result.root).toBe("");
    expect(result.elements).toEqual({});
  });
});

describe("doc-schema: elementToYMap / yMapToElement", () => {
  it("round-trips a single element", () => {
    const doc = new Y.Doc();
    const el: UIElement = {
      type: "Button",
      props: { variant: "primary", size: "lg" },
      children: ["icon", "label"],
    };
    // Y.Map/Y.Array must be integrated into a doc to be readable.
    // We use specToYDoc to create a full doc, then extract the element.
    const spec: Spec = {
      root: "btn",
      elements: { btn: el },
    };
    specToYDoc(
      doc,
      spec,
      {
        hue: 0,
        chroma: 0,
        grayChroma: 0,
        radius: 0,
      },
      {
        id: "t",
        name: "t",
        description: "",
        revision: 0,
        createdAt: "",
        updatedAt: "",
      },
    );
    const ySpec = doc.getMap("spec");
    const yElements = ySpec.get("elements") as Y.Map<Y.Map<unknown>>;
    const yBtn = yElements.get("btn")!;
    const result = yMapToElement(yBtn);
    expect(result).toEqual(el);
  });
});
