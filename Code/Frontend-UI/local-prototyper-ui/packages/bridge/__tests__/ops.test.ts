// =============================================================================
// Tests — SpecOp → Yjs Mutations (ops)
// =============================================================================

import { describe, it, expect } from "vitest";
import * as Y from "yjs";
import { applyOps } from "../src/yjs/ops.js";
import {
  specToYDoc,
  yDocToSpec,
  yDocToTheme,
  yDocToThemeCSS,
} from "../src/yjs/doc-schema.js";
import type { Spec, ThemeParams, SessionMeta, SpecOp } from "../src/types.js";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function makeMeta(): SessionMeta {
  return {
    id: "test-123",
    name: "Test",
    description: "",
    revision: 0,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  };
}

function makeTheme(): ThemeParams {
  return {
    hue: 253.83,
    chroma: 0.195,
    lightness: 0.6204,
    grayChroma: 0.0015,
    radius: 8,
  };
}

function setupDoc(spec?: Partial<Spec>): Y.Doc {
  const doc = new Y.Doc();
  const fullSpec: Spec = {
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
    ...spec,
  };
  specToYDoc(doc, fullSpec, makeTheme(), makeMeta());
  return doc;
}

// ---------------------------------------------------------------------------
// add_element
// ---------------------------------------------------------------------------

describe("ops: add_element", () => {
  it("adds element to elements map", () => {
    const doc = setupDoc();
    applyOps(doc, [
      {
        op: "add_element",
        key: "text1",
        element: { type: "Text", props: { children: "Hello" } },
        parentKey: "container",
      },
    ]);
    const spec = yDocToSpec(doc);
    expect(spec.elements["text1"]).toBeDefined();
    expect(spec.elements["text1"].type).toBe("Text");
  });

  it("adds element to parent children", () => {
    const doc = setupDoc();
    applyOps(doc, [
      {
        op: "add_element",
        key: "text1",
        element: { type: "Text", props: {} },
        parentKey: "container",
      },
    ]);
    const spec = yDocToSpec(doc);
    expect(spec.elements["container"].children).toContain("text1");
  });

  it("inserts at specific index", () => {
    const doc = setupDoc();
    applyOps(doc, [
      {
        op: "add_element",
        key: "text1",
        element: { type: "Text", props: {} },
        parentKey: "container",
        index: 0,
      },
    ]);
    const spec = yDocToSpec(doc);
    expect(spec.elements["container"].children![0]).toBe("text1");
    expect(spec.elements["container"].children![1]).toBe("heading");
  });

  it("appends when index exceeds children length", () => {
    const doc = setupDoc();
    applyOps(doc, [
      {
        op: "add_element",
        key: "text1",
        element: { type: "Text", props: {} },
        parentKey: "container",
        index: 999,
      },
    ]);
    const spec = yDocToSpec(doc);
    const children = spec.elements["container"].children!;
    expect(children[children.length - 1]).toBe("text1");
  });

  it("errors on missing parent", () => {
    const doc = setupDoc();
    const result = applyOps(doc, [
      {
        op: "add_element",
        key: "text1",
        element: { type: "Text", props: {} },
        parentKey: "nonexistent",
      },
    ]);
    expect(result.errors.length).toBe(1);
    expect(result.errors[0]).toContain("not found");
    expect(result.applied).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// remove_element
// ---------------------------------------------------------------------------

describe("ops: remove_element", () => {
  it("removes element from elements map", () => {
    const doc = setupDoc();
    applyOps(doc, [{ op: "remove_element", key: "heading" }]);
    const spec = yDocToSpec(doc);
    expect(spec.elements["heading"]).toBeUndefined();
  });

  it("removes element from parent children", () => {
    const doc = setupDoc();
    applyOps(doc, [{ op: "remove_element", key: "heading" }]);
    const spec = yDocToSpec(doc);
    // After removing the only child, children is empty (omitted or empty array)
    const children = spec.elements["container"].children ?? [];
    expect(children).not.toContain("heading");
  });

  it("handles removing non-existent element gracefully", () => {
    const doc = setupDoc();
    const result = applyOps(doc, [
      { op: "remove_element", key: "nonexistent" },
    ]);
    // Should not error — deleting a non-existent key is a no-op in Y.Map
    expect(result.applied).toBe(1);
    expect(result.errors).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// update_props
// ---------------------------------------------------------------------------

describe("ops: update_props", () => {
  it("merges new props into existing", () => {
    const doc = setupDoc();
    applyOps(doc, [
      {
        op: "update_props",
        key: "container",
        props: { variant: "outlined", padding: 4 },
      },
    ]);
    const spec = yDocToSpec(doc);
    expect(spec.elements["container"].props).toEqual({
      className: "p-6",
      variant: "outlined",
      padding: 4,
    });
  });

  it("overwrites existing prop", () => {
    const doc = setupDoc();
    applyOps(doc, [
      {
        op: "update_props",
        key: "container",
        props: { className: "p-8" },
      },
    ]);
    const spec = yDocToSpec(doc);
    expect(spec.elements["container"].props.className).toBe("p-8");
  });

  it("errors on missing element", () => {
    const doc = setupDoc();
    const result = applyOps(doc, [
      { op: "update_props", key: "missing", props: { x: 1 } },
    ]);
    expect(result.errors.length).toBe(1);
  });
});

// ---------------------------------------------------------------------------
// set_prop
// ---------------------------------------------------------------------------

describe("ops: set_prop", () => {
  it("sets a single prop", () => {
    const doc = setupDoc();
    applyOps(doc, [
      { op: "set_prop", key: "heading", prop: "level", value: 3 },
    ]);
    const spec = yDocToSpec(doc);
    expect(spec.elements["heading"].props.level).toBe(3);
  });

  it("adds a new prop", () => {
    const doc = setupDoc();
    applyOps(doc, [
      { op: "set_prop", key: "heading", prop: "variant", value: "hero" },
    ]);
    const spec = yDocToSpec(doc);
    expect(spec.elements["heading"].props.variant).toBe("hero");
  });

  it("errors on missing element", () => {
    const doc = setupDoc();
    const result = applyOps(doc, [
      { op: "set_prop", key: "missing", prop: "x", value: 1 },
    ]);
    expect(result.errors.length).toBe(1);
    expect(result.applied).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// remove_prop
// ---------------------------------------------------------------------------

describe("ops: remove_prop", () => {
  it("removes a prop", () => {
    const doc = setupDoc();
    applyOps(doc, [{ op: "remove_prop", key: "container", prop: "className" }]);
    const spec = yDocToSpec(doc);
    expect(spec.elements["container"].props.className).toBeUndefined();
  });

  it("no-op for non-existent prop", () => {
    const doc = setupDoc();
    const result = applyOps(doc, [
      { op: "remove_prop", key: "container", prop: "nonexistent" },
    ]);
    expect(result.applied).toBe(1);
    expect(result.errors).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// reorder_children
// ---------------------------------------------------------------------------

describe("ops: reorder_children", () => {
  it("replaces children array", () => {
    const doc = setupDoc({
      elements: {
        parent: { type: "Box", props: {}, children: ["a", "b", "c"] },
        a: { type: "Text", props: {} },
        b: { type: "Text", props: {} },
        c: { type: "Text", props: {} },
      },
    });
    applyOps(doc, [
      { op: "reorder_children", key: "parent", children: ["c", "a", "b"] },
    ]);
    const spec = yDocToSpec(doc);
    expect(spec.elements["parent"].children).toEqual(["c", "a", "b"]);
  });

  it("errors on missing element", () => {
    const doc = setupDoc();
    const result = applyOps(doc, [
      { op: "reorder_children", key: "missing", children: [] },
    ]);
    expect(result.errors.length).toBe(1);
  });
});

// ---------------------------------------------------------------------------
// set_root
// ---------------------------------------------------------------------------

describe("ops: set_root", () => {
  it("changes root", () => {
    const doc = setupDoc();
    applyOps(doc, [{ op: "set_root", root: "heading" }]);
    const spec = yDocToSpec(doc);
    expect(spec.root).toBe("heading");
  });
});

// ---------------------------------------------------------------------------
// replace_spec
// ---------------------------------------------------------------------------

describe("ops: replace_spec", () => {
  it("replaces entire spec", () => {
    const doc = setupDoc();
    const newSpec: Spec = {
      root: "new-root",
      elements: {
        "new-root": { type: "Box", props: { className: "new" } },
      },
    };
    applyOps(doc, [{ op: "replace_spec", spec: newSpec }]);
    const spec = yDocToSpec(doc);
    expect(spec.root).toBe("new-root");
    expect(Object.keys(spec.elements)).toEqual(["new-root"]);
    expect(spec.elements["new-root"].type).toBe("Box");
  });
});

// ---------------------------------------------------------------------------
// set_theme
// ---------------------------------------------------------------------------

describe("ops: set_theme", () => {
  it("updates theme params partially", () => {
    const doc = setupDoc();
    applyOps(doc, [{ op: "set_theme", theme: { hue: 180 } }]);
    const theme = yDocToTheme(doc);
    expect(theme.hue).toBe(180);
    // Others unchanged
    expect(theme.chroma).toBe(0.195);
  });

  it("updates multiple theme params at once", () => {
    const doc = setupDoc();
    applyOps(doc, [
      { op: "set_theme", theme: { hue: 30, chroma: 0.1, radius: 12 } },
    ]);
    const theme = yDocToTheme(doc);
    expect(theme.hue).toBe(30);
    expect(theme.chroma).toBe(0.1);
    expect(theme.radius).toBe(12);
  });
});

// ---------------------------------------------------------------------------
// set_theme_css
// ---------------------------------------------------------------------------

describe("ops: set_theme_css", () => {
  it("sets CSS text", () => {
    const doc = setupDoc();
    applyOps(doc, [{ op: "set_theme_css", css: ":root { --hue: 264; }" }]);
    expect(yDocToThemeCSS(doc)).toBe(":root { --hue: 264; }");
  });

  it("replaces existing CSS text", () => {
    const doc = setupDoc();
    applyOps(doc, [{ op: "set_theme_css", css: "old" }]);
    applyOps(doc, [{ op: "set_theme_css", css: "new" }]);
    expect(yDocToThemeCSS(doc)).toBe("new");
  });
});

// ---------------------------------------------------------------------------
// Multiple ops
// ---------------------------------------------------------------------------

describe("ops: batch operations", () => {
  it("multiple ops in single call all applied", () => {
    const doc = setupDoc();
    const result = applyOps(doc, [
      { op: "set_root", root: "container" },
      {
        op: "add_element",
        key: "btn",
        element: { type: "Button", props: { label: "Click" } },
        parentKey: "container",
      },
      { op: "set_prop", key: "heading", prop: "level", value: 1 },
      { op: "set_theme", theme: { hue: 120 } },
    ]);
    expect(result.applied).toBe(4);
    expect(result.errors).toEqual([]);

    const spec = yDocToSpec(doc);
    expect(spec.elements["btn"]).toBeDefined();
    expect(spec.elements["heading"].props.level).toBe(1);
    expect(yDocToTheme(doc).hue).toBe(120);
  });

  it("errors do not prevent subsequent ops", () => {
    const doc = setupDoc();
    const result = applyOps(doc, [
      { op: "set_prop", key: "missing", prop: "x", value: 1 }, // error
      { op: "set_root", root: "heading" }, // should still work
    ]);
    expect(result.applied).toBe(1);
    expect(result.errors.length).toBe(1);
    expect(yDocToSpec(doc).root).toBe("heading");
  });

  it("50 rapid add_element ops applied correctly", () => {
    const doc = setupDoc();
    const ops: SpecOp[] = [];
    for (let i = 0; i < 50; i++) {
      ops.push({
        op: "add_element",
        key: `el-${i}`,
        element: { type: "Text", props: { children: `Item ${i}` } },
        parentKey: "container",
      });
    }
    const result = applyOps(doc, ops);
    expect(result.applied).toBe(50);
    expect(result.errors).toEqual([]);

    const spec = yDocToSpec(doc);
    expect(Object.keys(spec.elements).length).toBe(52); // 2 original + 50
    expect(spec.elements["container"].children!.length).toBe(51); // 1 original + 50
  });
});
