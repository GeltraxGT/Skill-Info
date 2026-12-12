import { describe, it, expect } from "vitest";
import {
  parseJsonPointer,
  getByPath,
  setByPath,
  addByPath,
  removeByPath,
} from "../../src/core/path";

// =============================================================================
// parseJsonPointer
// =============================================================================

describe("parseJsonPointer", () => {
  it("returns empty array for empty string", () => {
    expect(parseJsonPointer("")).toEqual([]);
  });

  it('returns [""] for "/"', () => {
    expect(parseJsonPointer("/")).toEqual([""]);
  });

  it("parses a single segment", () => {
    expect(parseJsonPointer("/foo")).toEqual(["foo"]);
  });

  it("parses multiple segments", () => {
    expect(parseJsonPointer("/foo/bar/baz")).toEqual(["foo", "bar", "baz"]);
  });

  it("handles numeric segments", () => {
    expect(parseJsonPointer("/items/0/name")).toEqual(["items", "0", "name"]);
  });

  it("unescapes ~1 to /", () => {
    expect(parseJsonPointer("/a~1b")).toEqual(["a/b"]);
  });

  it("unescapes ~0 to ~", () => {
    expect(parseJsonPointer("/a~0b")).toEqual(["a~b"]);
  });

  it("unescapes ~1 before ~0 (order matters)", () => {
    // ~01 should become ~1 (not ~/): first ~1->/, then ~0->~
    // Actually: "~01" → replace ~1 first → "~0/" ... wait
    // The input "~01": replace ~1 → finds "~01" has "01" after ~, no match for ~1
    // Let me re-read: replace(/~1/g, "/") on "~01" → "~01" has no "~1" substring?
    // "~01" = "~", "0", "1" — the regex ~1 matches the last two chars "~01"? No.
    // "~01": chars are ~, 0, 1. The regex /~1/ looks for ~ followed by 1.
    // In "~01", ~ is at 0, 0 is at 1, 1 is at 2. So ~1 is NOT a substring (it's ~0 then 1).
    // So "~01" → after ~1 replace: "~01" (no change) → after ~0 replace: "~1"
    // Wait, that doesn't seem right for RFC 6901. Let me check:
    // RFC 6901: ~0 represents ~, ~1 represents /
    // So the token "~01" means: ~0 = ~, then literal 1 → "~1"
    expect(parseJsonPointer("/~01")).toEqual(["~1"]);
  });

  it("handles path without leading /", () => {
    expect(parseJsonPointer("foo/bar")).toEqual(["foo", "bar"]);
  });
});

// =============================================================================
// getByPath
// =============================================================================

describe("getByPath", () => {
  const obj = {
    user: { name: "Alice", tags: ["admin", "user"] },
    items: [{ id: 1 }, { id: 2 }],
  };

  it("returns root for empty path", () => {
    expect(getByPath(obj, "")).toBe(obj);
  });

  it('returns undefined for "/" path (looks up empty-string key)', () => {
    expect(getByPath(obj, "/")).toBeUndefined();
  });

  it("reads a nested property", () => {
    expect(getByPath(obj, "/user/name")).toBe("Alice");
  });

  it("reads an array element by index", () => {
    expect(getByPath(obj, "/user/tags/0")).toBe("admin");
  });

  it("reads nested array objects", () => {
    expect(getByPath(obj, "/items/1/id")).toBe(2);
  });

  it("returns undefined for missing key", () => {
    expect(getByPath(obj, "/nonexistent")).toBeUndefined();
  });

  it("returns undefined for deep missing key", () => {
    expect(getByPath(obj, "/user/missing/deep")).toBeUndefined();
  });

  it("returns undefined when traversing through a primitive", () => {
    expect(getByPath(obj, "/user/name/length")).toBeUndefined();
  });

  it("returns undefined for null input", () => {
    expect(getByPath(null, "/foo")).toBeUndefined();
  });
});

// =============================================================================
// setByPath
// =============================================================================

describe("setByPath", () => {
  it("sets a top-level property", () => {
    const obj: Record<string, unknown> = {};
    setByPath(obj, "/name", "Alice");
    expect(obj.name).toBe("Alice");
  });

  it("sets a nested property, creating intermediates", () => {
    const obj: Record<string, unknown> = {};
    setByPath(obj, "/a/b/c", 42);
    expect((obj as any).a.b.c).toBe(42);
  });

  it("creates array intermediates for numeric segments", () => {
    const obj: Record<string, unknown> = {};
    setByPath(obj, "/list/0", "first");
    expect(Array.isArray((obj as any).list)).toBe(true);
    expect((obj as any).list[0]).toBe("first");
  });

  it('appends to array with "-"', () => {
    const obj: Record<string, unknown> = { arr: [1, 2] };
    setByPath(obj, "/arr/-", 3);
    expect((obj as any).arr).toEqual([1, 2, 3]);
  });

  it("overwrites existing value", () => {
    const obj: Record<string, unknown> = { x: "old" };
    setByPath(obj, "/x", "new");
    expect(obj.x).toBe("new");
  });

  it("is a no-op for empty path", () => {
    const obj: Record<string, unknown> = { a: 1 };
    setByPath(obj, "", "ignored");
    expect(obj).toEqual({ a: 1 });
  });
});

// =============================================================================
// addByPath
// =============================================================================

describe("addByPath", () => {
  it("adds a property to an object", () => {
    const obj: Record<string, unknown> = { a: 1 };
    addByPath(obj, "/b", 2);
    expect(obj.b).toBe(2);
  });

  it("inserts into an array at index (splice)", () => {
    const obj: Record<string, unknown> = { arr: [1, 3] };
    addByPath(obj, "/arr/1", 2);
    expect((obj as any).arr).toEqual([1, 2, 3]);
  });

  it('appends to array with "-"', () => {
    const obj: Record<string, unknown> = { arr: ["a"] };
    addByPath(obj, "/arr/-", "b");
    expect((obj as any).arr).toEqual(["a", "b"]);
  });

  it("creates intermediate containers", () => {
    const obj: Record<string, unknown> = {};
    addByPath(obj, "/x/y", "val");
    expect((obj as any).x.y).toBe("val");
  });
});

// =============================================================================
// removeByPath
// =============================================================================

describe("removeByPath", () => {
  it("removes a property from an object", () => {
    const obj: Record<string, unknown> = { a: 1, b: 2 };
    removeByPath(obj, "/a");
    expect(obj).toEqual({ b: 2 });
  });

  it("splices an element from an array", () => {
    const obj: Record<string, unknown> = { arr: [1, 2, 3] };
    removeByPath(obj, "/arr/1");
    expect((obj as any).arr).toEqual([1, 3]);
  });

  it("is a no-op for missing intermediate", () => {
    const obj: Record<string, unknown> = { a: 1 };
    removeByPath(obj, "/missing/deep");
    expect(obj).toEqual({ a: 1 });
  });

  it("is a no-op for empty path", () => {
    const obj: Record<string, unknown> = { a: 1 };
    removeByPath(obj, "");
    expect(obj).toEqual({ a: 1 });
  });

  it("handles out-of-bounds array index gracefully", () => {
    const obj: Record<string, unknown> = { arr: [1] };
    removeByPath(obj, "/arr/5");
    expect((obj as any).arr).toEqual([1]);
  });
});
