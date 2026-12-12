import { describe, it, expect, vi } from "vitest";
import { immutableSetByPath, createStateStore } from "../../src/core/state";

// =============================================================================
// immutableSetByPath
// =============================================================================

describe("immutableSetByPath", () => {
  it("returns value as root for empty path", () => {
    const root = { a: 1 };
    const newRoot = { b: 2 };
    expect(immutableSetByPath(root, "", newRoot)).toBe(newRoot);
  });

  it("returns original root when value is identical (identity optimization)", () => {
    const root = { a: 1, b: { c: 2 } };
    const result = immutableSetByPath(root, "/a", 1);
    expect(result).toBe(root);
  });

  it("sets a top-level property immutably", () => {
    const root = { a: 1, b: 2 };
    const result = immutableSetByPath(root, "/a", 10);
    expect(result).not.toBe(root);
    expect(result.a).toBe(10);
    expect(root.a).toBe(1); // original unchanged
  });

  it("preserves structural sharing for unchanged branches", () => {
    const nested = { c: 3 };
    const root: Record<string, unknown> = { a: 1, b: nested };
    const result = immutableSetByPath(root, "/a", 10);
    expect(result.b).toBe(nested); // same reference
  });

  it("sets a nested property with cloning along the path", () => {
    const root: Record<string, unknown> = { a: { b: { c: 1 } } };
    const result = immutableSetByPath(root, "/a/b/c", 99);
    expect((result.a as any).b.c).toBe(99);
    expect((root.a as any).b.c).toBe(1); // original unchanged
  });

  it("creates intermediate objects when missing", () => {
    const root: Record<string, unknown> = {};
    const result = immutableSetByPath(root, "/x/y", "val");
    expect((result.x as any).y).toBe("val");
  });

  it("handles arrays along the path", () => {
    const root: Record<string, unknown> = {
      items: [{ name: "a" }, { name: "b" }],
    };
    const result = immutableSetByPath(root, "/items/1/name", "updated");
    expect((result.items as any)[1].name).toBe("updated");
    expect((root.items as any)[1].name).toBe("b"); // original unchanged
    // Array should be cloned
    expect(result.items).not.toBe(root.items);
  });

  it('appends to array with "-"', () => {
    const root: Record<string, unknown> = { arr: [1, 2] };
    const result = immutableSetByPath(root, "/arr/-", 3);
    expect(result.arr).toEqual([1, 2, 3]);
  });
});

// =============================================================================
// createStateStore
// =============================================================================

describe("createStateStore", () => {
  it("starts with initial state", () => {
    const store = createStateStore({ count: 0 });
    expect(store.get("/count")).toBe(0);
  });

  it("get returns undefined for missing paths", () => {
    const store = createStateStore({});
    expect(store.get("/missing")).toBeUndefined();
  });

  it("set updates a value", () => {
    const store = createStateStore({ x: 1 });
    store.set("/x", 2);
    expect(store.get("/x")).toBe(2);
  });

  it("set notifies subscribers", () => {
    const store = createStateStore({ x: 1 });
    const listener = vi.fn();
    store.subscribe(listener);
    store.set("/x", 2);
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("set is a no-op when value is identical", () => {
    const store = createStateStore({ x: 1 });
    const listener = vi.fn();
    store.subscribe(listener);
    store.set("/x", 1);
    expect(listener).not.toHaveBeenCalled();
  });

  it("update batches multiple writes into a single notification", () => {
    const store = createStateStore({ a: 1, b: 2 });
    const listener = vi.fn();
    store.subscribe(listener);
    store.update({ "/a": 10, "/b": 20 });
    expect(listener).toHaveBeenCalledTimes(1);
    expect(store.get("/a")).toBe(10);
    expect(store.get("/b")).toBe(20);
  });

  it("update is a no-op when no values change", () => {
    const store = createStateStore({ a: 1 });
    const listener = vi.fn();
    store.subscribe(listener);
    store.update({ "/a": 1 });
    expect(listener).not.toHaveBeenCalled();
  });

  it("subscribe returns an unsubscribe function", () => {
    const store = createStateStore({ x: 0 });
    const listener = vi.fn();
    const unsub = store.subscribe(listener);
    store.set("/x", 1);
    expect(listener).toHaveBeenCalledTimes(1);

    unsub();
    store.set("/x", 2);
    expect(listener).toHaveBeenCalledTimes(1); // not called again
  });

  it("getSnapshot returns the current state object", () => {
    const store = createStateStore({ a: 1 });
    const snap1 = store.getSnapshot();
    store.set("/a", 2);
    const snap2 = store.getSnapshot();
    expect(snap1).not.toBe(snap2);
    expect(snap2.a).toBe(2);
  });
});
