// =============================================================================
// Tests — File-based Y.Doc Persistence
// =============================================================================

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import * as os from "node:os";
import * as Y from "yjs";
import { saveYDoc, loadYDoc, deleteYDoc } from "../src/persistence.js";
import { specToYDoc, yDocToSpec, yDocToMeta } from "../src/yjs/doc-schema.js";
import type { SessionMeta, ThemeParams, Spec } from "../src/types.js";

let tmpDir: string;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bridge-persist-"));
});

afterEach(() => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

describe("persistence", () => {
  it("save and load Y.Doc round-trip", () => {
    const doc = new Y.Doc();
    const spec: Spec = {
      root: "box",
      elements: {
        box: { type: "Box", props: { className: "p-4" }, children: ["txt"] },
        txt: { type: "Text", props: { children: "Persisted!" } },
      },
    };
    const theme: ThemeParams = {
      hue: 200,
      chroma: 0.2,
      grayChroma: 0.01,
      radius: 4,
    };
    const meta: SessionMeta = {
      id: "persist-1",
      name: "Persist Test",
      description: "Testing persistence",
      revision: 3,
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-02T00:00:00.000Z",
    };
    specToYDoc(doc, spec, theme, meta);

    saveYDoc(tmpDir, "persist-1", doc);

    // Load into a fresh doc
    const doc2 = new Y.Doc();
    const loaded = loadYDoc(tmpDir, "persist-1", doc2);
    expect(loaded).toBe(true);

    const resultSpec = yDocToSpec(doc2);
    expect(resultSpec).toEqual(spec);

    const resultMeta = yDocToMeta(doc2);
    expect(resultMeta.id).toBe("persist-1");
    expect(resultMeta.revision).toBe(3);
  });

  it("load non-existent returns false", () => {
    const doc = new Y.Doc();
    const loaded = loadYDoc(tmpDir, "nonexistent", doc);
    expect(loaded).toBe(false);
  });

  it("delete removes file", () => {
    const doc = new Y.Doc();
    specToYDoc(
      doc,
      { root: "x", elements: { x: { type: "X", props: {} } } },
      { hue: 0, chroma: 0, grayChroma: 0, radius: 0 },
      {
        id: "del-1",
        name: "",
        description: "",
        revision: 0,
        createdAt: "",
        updatedAt: "",
      },
    );
    saveYDoc(tmpDir, "del-1", doc);

    const filePath = path.join(tmpDir, "del-1.ydoc");
    expect(fs.existsSync(filePath)).toBe(true);

    deleteYDoc(tmpDir, "del-1");
    expect(fs.existsSync(filePath)).toBe(false);
  });

  it("delete non-existent file is no-op", () => {
    // Should not throw
    deleteYDoc(tmpDir, "nonexistent");
  });

  it("save creates directory if needed", () => {
    const nestedDir = path.join(tmpDir, "sub", "deep");
    const doc = new Y.Doc();
    specToYDoc(
      doc,
      { root: "x", elements: { x: { type: "X", props: {} } } },
      { hue: 0, chroma: 0, grayChroma: 0, radius: 0 },
      {
        id: "nested-1",
        name: "",
        description: "",
        revision: 0,
        createdAt: "",
        updatedAt: "",
      },
    );
    saveYDoc(nestedDir, "nested-1", doc);
    expect(fs.existsSync(path.join(nestedDir, "nested-1.ydoc"))).toBe(true);
  });
});
