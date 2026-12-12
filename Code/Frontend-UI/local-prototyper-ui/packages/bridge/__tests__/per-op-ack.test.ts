// =============================================================================
// Tests — Per-Op Acknowledgment (Receipts)
// =============================================================================

import { describe, it, expect } from "vitest";
import * as Y from "yjs";
import { applyOps, type OpReceipt } from "../src/yjs/ops.js";
import { specToYDoc, yDocToSpec } from "../src/yjs/doc-schema.js";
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
  return { hue: 264, chroma: 0.24, grayChroma: 0.01, radius: 0.625 };
}

function setupDoc(): Y.Doc {
  const doc = new Y.Doc();
  const spec: Spec = {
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
  };
  specToYDoc(doc, spec, makeTheme(), makeMeta());
  return doc;
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("per-op acknowledgment", () => {
  it("each op gets a receipt", () => {
    const doc = setupDoc();
    const result = applyOps(doc, [
      { op: "set_root", root: "container" },
      { op: "set_prop", key: "heading", prop: "level", value: 3 },
    ]);

    expect(result.receipts).toHaveLength(2);
    expect(result.receipts[0]).toEqual({ op: "set_root", ok: true });
    expect(result.receipts[1]).toEqual({
      op: "set_prop",
      key: "heading",
      ok: true,
    });
  });

  it("failed op has error in receipt", () => {
    const doc = setupDoc();
    const result = applyOps(doc, [
      { op: "set_prop", key: "nonexistent", prop: "x", value: 1 },
    ]);

    expect(result.receipts).toHaveLength(1);
    expect(result.receipts[0].ok).toBe(false);
    expect(result.receipts[0].error).toBeDefined();
    expect(result.receipts[0].key).toBe("nonexistent");
  });

  it("mixed success/failure batch", () => {
    const doc = setupDoc();
    const result = applyOps(doc, [
      { op: "set_prop", key: "heading", prop: "level", value: 1 }, // success
      { op: "set_prop", key: "missing", prop: "x", value: 1 }, // error
      { op: "set_root", root: "heading" }, // success
    ]);

    expect(result.applied).toBe(2);
    expect(result.errors.length).toBe(1);
    expect(result.receipts).toHaveLength(3);

    expect(result.receipts[0]).toEqual({
      op: "set_prop",
      key: "heading",
      ok: true,
    });
    expect(result.receipts[1].ok).toBe(false);
    expect(result.receipts[1].key).toBe("missing");
    expect(result.receipts[2]).toEqual({ op: "set_root", ok: true });
  });

  it("add_element receipt includes key", () => {
    const doc = setupDoc();
    const result = applyOps(doc, [
      {
        op: "add_element",
        key: "btn",
        element: { type: "Button", props: { label: "Click" } },
        parentKey: "container",
      },
    ]);

    expect(result.receipts[0]).toEqual({
      op: "add_element",
      key: "btn",
      ok: true,
    });
  });

  it("remove_element receipt includes key", () => {
    const doc = setupDoc();
    const result = applyOps(doc, [{ op: "remove_element", key: "heading" }]);

    expect(result.receipts[0]).toEqual({
      op: "remove_element",
      key: "heading",
      ok: true,
    });
  });

  it("replace_spec receipt has no key", () => {
    const doc = setupDoc();
    const result = applyOps(doc, [
      {
        op: "replace_spec",
        spec: {
          root: "box",
          elements: { box: { type: "Box", props: {} } },
        },
      },
    ]);

    expect(result.receipts[0]).toEqual({ op: "replace_spec", ok: true });
    expect(result.receipts[0].key).toBeUndefined();
  });

  it("set_theme receipt has no key", () => {
    const doc = setupDoc();
    const result = applyOps(doc, [{ op: "set_theme", theme: { hue: 180 } }]);

    expect(result.receipts[0]).toEqual({ op: "set_theme", ok: true });
    expect(result.receipts[0].key).toBeUndefined();
  });

  it("result structure is backward compatible", () => {
    const doc = setupDoc();
    const result = applyOps(doc, [{ op: "set_root", root: "heading" }]);

    // Old properties still work
    expect(result.applied).toBe(1);
    expect(result.errors).toEqual([]);

    // New properties
    expect(result.receipts).toBeDefined();
    expect(Array.isArray(result.receipts)).toBe(true);
  });
});
