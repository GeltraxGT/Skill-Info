import { describe, it, expect, vi } from "vitest";
import {
  createStoreAdapter,
  type StoreAdapterConfig,
} from "../../src/core/store-adapter";

function createMockStore(initial: Record<string, unknown> = {}) {
  let state = { ...initial };
  const listeners = new Set<() => void>();

  const config: StoreAdapterConfig = {
    getSnapshot: () => state,
    setSnapshot: (next) => {
      state = next;
      listeners.forEach((l) => l());
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };

  return { config, getState: () => state, listeners };
}

describe("createStoreAdapter", () => {
  it("creates a store with all StateStore methods", () => {
    const { config } = createMockStore();
    const store = createStoreAdapter(config);
    expect(store).toHaveProperty("get");
    expect(store).toHaveProperty("set");
    expect(store).toHaveProperty("update");
    expect(store).toHaveProperty("updateSilent");
    expect(store).toHaveProperty("notify");
    expect(store).toHaveProperty("getSnapshot");
    expect(store).toHaveProperty("subscribe");
  });

  it("get() reads value by path", () => {
    const { config } = createMockStore({
      name: "Alice",
      nested: { value: 42 },
    });
    const store = createStoreAdapter(config);
    expect(store.get("/name")).toBe("Alice");
    expect(store.get("/nested/value")).toBe(42);
  });

  it("set() writes value by path", () => {
    const { config, getState } = createMockStore({ name: "Alice" });
    const store = createStoreAdapter(config);
    store.set("/name", "Bob");
    expect(getState().name).toBe("Bob");
  });

  it("set() does not call setSnapshot when value unchanged", () => {
    const { config } = createMockStore({ name: "Alice" });
    const spy = vi.spyOn(config, "setSnapshot");
    const store = createStoreAdapter(config);
    store.set("/name", "Alice");
    // immutableSetByPath returns same ref when value is equal
    // Implementation detail: it may or may not call setSnapshot
    // depending on reference equality
    expect(spy).toHaveBeenCalledTimes(0);
  });

  it("update() applies multiple path updates", () => {
    const { config, getState } = createMockStore({ a: 1, b: 2 });
    const store = createStoreAdapter(config);
    store.update({ "/a": 10, "/b": 20 });
    expect(getState().a).toBe(10);
    expect(getState().b).toBe(20);
  });

  it("update() calls setSnapshot only once for multiple changes", () => {
    const { config } = createMockStore({ a: 1, b: 2 });
    const spy = vi.spyOn(config, "setSnapshot");
    const store = createStoreAdapter(config);
    store.update({ "/a": 10, "/b": 20 });
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it("updateSilent() returns true when state changed", () => {
    const { config } = createMockStore({ x: 1 });
    const store = createStoreAdapter(config);
    expect(store.updateSilent({ "/x": 2 })).toBe(true);
  });

  it("updateSilent() returns false when state unchanged", () => {
    const { config } = createMockStore({ x: 1 });
    const store = createStoreAdapter(config);
    expect(store.updateSilent({ "/x": 1 })).toBe(false);
  });

  it("notify() is a no-op", () => {
    const { config } = createMockStore();
    const store = createStoreAdapter(config);
    // Should not throw
    expect(() => store.notify()).not.toThrow();
  });

  it("getSnapshot() returns current state", () => {
    const { config } = createMockStore({ key: "value" });
    const store = createStoreAdapter(config);
    expect(store.getSnapshot()).toEqual({ key: "value" });
  });

  it("subscribe() returns unsubscribe function", () => {
    const { config } = createMockStore({ x: 1 });
    const store = createStoreAdapter(config);
    const listener = vi.fn();
    const unsubscribe = store.subscribe(listener);

    store.set("/x", 2);
    expect(listener).toHaveBeenCalledTimes(1);

    unsubscribe();
    store.set("/x", 3);
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("set() triggers subscriber notifications via external store", () => {
    const { config, listeners } = createMockStore({ count: 0 });
    const store = createStoreAdapter(config);
    const listener = vi.fn();

    store.subscribe(listener);
    store.set("/count", 1);

    expect(listener).toHaveBeenCalled();
  });

  it("handles deep nested paths", () => {
    const { config, getState } = createMockStore({ a: { b: { c: "deep" } } });
    const store = createStoreAdapter(config);

    expect(store.get("/a/b/c")).toBe("deep");
    store.set("/a/b/c", "deeper");
    expect(getState().a).toEqual({ b: { c: "deeper" } });
  });
});
