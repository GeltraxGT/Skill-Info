import { describe, it, expect, vi } from "vitest";
import { flattenToPointers } from "../../src/core/state";

describe("flattenToPointers", () => {
  it("flattens a simple flat object", () => {
    expect(flattenToPointers({ name: "Alice", age: 30 })).toEqual({
      "/name": "Alice",
      "/age": 30,
    });
  });

  it("flattens a nested object", () => {
    expect(flattenToPointers({ user: { name: "Alice" } })).toEqual({
      "/user/name": "Alice",
    });
  });

  it("flattens an array", () => {
    expect(flattenToPointers({ items: ["a", "b"] })).toEqual({
      "/items/0": "a",
      "/items/1": "b",
    });
  });

  it("flattens mixed nesting correctly", () => {
    const obj = {
      users: [
        { name: "Alice", scores: [10, 20] },
        { name: "Bob", scores: [30] },
      ],
      meta: { count: 2 },
    };
    expect(flattenToPointers(obj)).toEqual({
      "/users/0/name": "Alice",
      "/users/0/scores/0": 10,
      "/users/0/scores/1": 20,
      "/users/1/name": "Bob",
      "/users/1/scores/0": 30,
      "/meta/count": 2,
    });
  });

  it("returns empty object for empty input", () => {
    expect(flattenToPointers({})).toEqual({});
  });

  it("stops recursion at maxDepth", () => {
    // Build a deeply nested object: { a: { a: { a: ... } } }
    let deep: Record<string, unknown> = { value: "leaf" };
    for (let i = 0; i < 5; i++) {
      deep = { a: deep };
    }
    // depth 0 = root, depth 5 = { value: 'leaf' }, depth 6 = 'leaf'
    // With maxDepth=3, we stop before reaching the leaf
    const result = flattenToPointers(deep, "", 3);
    expect(result).toEqual({});

    // With sufficient depth, the leaf is found
    const full = flattenToPointers(deep, "", 20);
    expect(full["/a/a/a/a/a/value"]).toBe("leaf");
  });

  it("uses a custom prefix", () => {
    expect(flattenToPointers({ x: 1 }, "/state")).toEqual({
      "/state/x": 1,
    });
  });

  it("handles null values as leaves", () => {
    expect(flattenToPointers({ a: null, b: "ok" })).toEqual({
      "/a": null,
      "/b": "ok",
    });
  });

  it("handles boolean and undefined leaves", () => {
    expect(flattenToPointers({ flag: true, missing: undefined })).toEqual({
      "/flag": true,
      "/missing": undefined,
    });
  });

  it("handles circular references without crashing", () => {
    const obj: Record<string, unknown> = { name: "root" };
    obj.self = obj; // circular reference
    const result = flattenToPointers(obj);
    expect(result["/name"]).toBe("root");
    // Circular ref is skipped, no infinite loop
  });

  it("handles diamond-shaped references (two paths to same object)", () => {
    const shared = { value: 42 };
    const obj = { a: shared, b: shared };
    const result = flattenToPointers(obj);
    // shared is only flattened once (first encounter via /a)
    expect(result["/a/value"]).toBe(42);
    // Second path (/b) is skipped because shared was already seen
    expect(result["/b/value"]).toBeUndefined();
  });

  it("deeply nested object (25 levels) stops at depth 20", () => {
    let deep: Record<string, unknown> = { leaf: "found" };
    for (let i = 0; i < 25; i++) {
      deep = { nested: deep };
    }
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const result = flattenToPointers(deep);
    // At depth 20, recursion stops before reaching the leaf at depth 26
    expect(Object.keys(result)).toHaveLength(0);
    warnSpy.mockRestore();
  });

  it("circular reference in array does not crash", () => {
    const arr: unknown[] = [1, 2];
    const obj: Record<string, unknown> = { items: arr };
    (arr as unknown[])[2] = obj; // circular: arr -> obj -> arr
    const result = flattenToPointers(obj);
    expect(result["/items/0"]).toBe(1);
    expect(result["/items/1"]).toBe(2);
    // Circular ref at index 2 is skipped
  });
});
