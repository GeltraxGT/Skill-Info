import { describe, it, expect } from "vitest";
import { applyPatch, applyPatches, deepEqual } from "../../src/core/patch";

// =============================================================================
// deepEqual
// =============================================================================

describe("deepEqual", () => {
  it("returns true for identical primitives", () => {
    expect(deepEqual(1, 1)).toBe(true);
    expect(deepEqual("a", "a")).toBe(true);
    expect(deepEqual(true, true)).toBe(true);
    expect(deepEqual(null, null)).toBe(true);
  });

  it("returns false for different primitives", () => {
    expect(deepEqual(1, 2)).toBe(false);
    expect(deepEqual("a", "b")).toBe(false);
    expect(deepEqual(true, false)).toBe(false);
  });

  it("returns false for different types", () => {
    expect(deepEqual(1, "1")).toBe(false);
    expect(deepEqual(null, undefined)).toBe(false);
    expect(deepEqual(null, {})).toBe(false);
  });

  it("compares arrays element by element", () => {
    expect(deepEqual([1, 2], [1, 2])).toBe(true);
    expect(deepEqual([1, 2], [1, 3])).toBe(false);
    expect(deepEqual([1], [1, 2])).toBe(false);
  });

  it("returns false when comparing array to object", () => {
    expect(deepEqual([1], { 0: 1 })).toBe(false);
    expect(deepEqual({ 0: 1 }, [1])).toBe(false);
  });

  it("compares nested objects", () => {
    expect(deepEqual({ a: { b: 1 } }, { a: { b: 1 } })).toBe(true);
    expect(deepEqual({ a: { b: 1 } }, { a: { b: 2 } })).toBe(false);
  });

  it("returns false for objects with different keys", () => {
    expect(deepEqual({ a: 1 }, { a: 1, b: 2 })).toBe(false);
  });
});

// =============================================================================
// applyPatch — add
// =============================================================================

describe("applyPatch — add", () => {
  it("adds a new property", () => {
    const target: Record<string, unknown> = { a: 1 };
    applyPatch(target, { op: "add", path: "/b", value: 2 });
    expect(target.b).toBe(2);
  });

  it("inserts into an array", () => {
    const target: Record<string, unknown> = { arr: [1, 3] };
    applyPatch(target, { op: "add", path: "/arr/1", value: 2 });
    expect(target.arr).toEqual([1, 2, 3]);
  });

  it('appends to array with "-"', () => {
    const target: Record<string, unknown> = { arr: [1] };
    applyPatch(target, { op: "add", path: "/arr/-", value: 2 });
    expect(target.arr).toEqual([1, 2]);
  });
});

// =============================================================================
// applyPatch — replace
// =============================================================================

describe("applyPatch — replace", () => {
  it("replaces an existing value", () => {
    const target: Record<string, unknown> = { x: "old" };
    applyPatch(target, { op: "replace", path: "/x", value: "new" });
    expect(target.x).toBe("new");
  });

  it("replaces a nested value", () => {
    const target: Record<string, unknown> = { a: { b: 1 } };
    applyPatch(target, { op: "replace", path: "/a/b", value: 99 });
    expect((target.a as any).b).toBe(99);
  });
});

// =============================================================================
// applyPatch — remove
// =============================================================================

describe("applyPatch — remove", () => {
  it("removes a property", () => {
    const target: Record<string, unknown> = { a: 1, b: 2 };
    applyPatch(target, { op: "remove", path: "/a" });
    expect(target).toEqual({ b: 2 });
  });

  it("removes an array element", () => {
    const target: Record<string, unknown> = { arr: [1, 2, 3] };
    applyPatch(target, { op: "remove", path: "/arr/1" });
    expect(target.arr).toEqual([1, 3]);
  });
});

// =============================================================================
// applyPatch — move
// =============================================================================

describe("applyPatch — move", () => {
  it("moves a value from one path to another", () => {
    const target: Record<string, unknown> = { a: 1, b: 2 };
    applyPatch(target, { op: "move", path: "/c", from: "/a" });
    expect(target).toEqual({ b: 2, c: 1 });
  });

  it("throws when from is missing", () => {
    const target: Record<string, unknown> = {};
    expect(() => applyPatch(target, { op: "move", path: "/x" })).toThrow(
      '"from"',
    );
  });
});

// =============================================================================
// applyPatch — copy
// =============================================================================

describe("applyPatch — copy", () => {
  it("copies a value to a new location", () => {
    const target: Record<string, unknown> = { a: 1 };
    applyPatch(target, { op: "copy", path: "/b", from: "/a" });
    expect(target).toEqual({ a: 1, b: 1 });
  });

  it("throws when from is missing", () => {
    const target: Record<string, unknown> = {};
    expect(() => applyPatch(target, { op: "copy", path: "/x" })).toThrow(
      '"from"',
    );
  });
});

// =============================================================================
// applyPatch — test
// =============================================================================

describe("applyPatch — test", () => {
  it("passes when value matches", () => {
    const target: Record<string, unknown> = { x: 42 };
    expect(() =>
      applyPatch(target, { op: "test", path: "/x", value: 42 }),
    ).not.toThrow();
  });

  it("throws when value does not match", () => {
    const target: Record<string, unknown> = { x: 42 };
    expect(() =>
      applyPatch(target, { op: "test", path: "/x", value: 99 }),
    ).toThrow("test");
  });

  it("works with deep objects", () => {
    const target: Record<string, unknown> = { obj: { a: [1, 2] } };
    expect(() =>
      applyPatch(target, { op: "test", path: "/obj", value: { a: [1, 2] } }),
    ).not.toThrow();
  });
});

// =============================================================================
// applyPatches
// =============================================================================

describe("applyPatches", () => {
  it("applies multiple operations in order", () => {
    const target: Record<string, unknown> = {};
    applyPatches(target, [
      { op: "add", path: "/a", value: 1 },
      { op: "add", path: "/b", value: 2 },
      { op: "replace", path: "/a", value: 10 },
    ]);
    expect(target).toEqual({ a: 10, b: 2 });
  });

  it("stops on test failure", () => {
    const target: Record<string, unknown> = { x: 1 };
    expect(() =>
      applyPatches(target, [
        { op: "test", path: "/x", value: 999 },
        { op: "add", path: "/y", value: 2 },
      ]),
    ).toThrow();
    // /y should not have been added
    expect(target.y).toBeUndefined();
  });
});
