import { describe, it, expect, vi } from "vitest";
import { createStoreAdapter } from "../../src/core/store-adapter";

/** Simple in-memory store for testing. */
function createSimpleStore(initial: Record<string, unknown> = {}) {
  let state = { ...initial };
  const listeners = new Set<() => void>();

  return {
    getSnapshot: () => state,
    setSnapshot: (next: Record<string, unknown>) => {
      state = next;
      for (const l of listeners) l();
    },
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    // For test assertions
    get _state() {
      return state;
    },
  };
}

describe("createStoreAdapter", () => {
  it("get reads from underlying store", () => {
    const store = createSimpleStore({ name: "Alice", nested: { x: 42 } });
    const adapter = createStoreAdapter(store);

    expect(adapter.get("/name")).toBe("Alice");
    expect(adapter.get("/nested/x")).toBe(42);
  });

  it("set writes through to underlying store", () => {
    const store = createSimpleStore({ count: 0 });
    const adapter = createStoreAdapter(store);

    adapter.set("/count", 5);
    expect(store._state.count).toBe(5);
  });

  it("set is no-op when value unchanged", () => {
    const store = createSimpleStore({ count: 5 });
    const setSnapshot = vi.spyOn(store, "setSnapshot");
    const adapter = createStoreAdapter(store);

    adapter.set("/count", 5);
    expect(setSnapshot).not.toHaveBeenCalled();
  });

  it("update batches multiple writes", () => {
    const store = createSimpleStore({ a: 1, b: 2 });
    const setSnapshot = vi.spyOn(store, "setSnapshot");
    const adapter = createStoreAdapter(store);

    adapter.update({ "/a": 10, "/b": 20 });
    // setSnapshot should be called once (batched)
    expect(setSnapshot).toHaveBeenCalledTimes(1);
    expect(adapter.get("/a")).toBe(10);
    expect(adapter.get("/b")).toBe(20);
  });

  it("update is no-op when no values changed", () => {
    const store = createSimpleStore({ a: 1, b: 2 });
    const setSnapshot = vi.spyOn(store, "setSnapshot");
    const adapter = createStoreAdapter(store);

    adapter.update({ "/a": 1, "/b": 2 });
    expect(setSnapshot).not.toHaveBeenCalled();
  });

  it("subscribe forwards to underlying subscribe", () => {
    const store = createSimpleStore({ count: 0 });
    const adapter = createStoreAdapter(store);
    const listener = vi.fn();

    const unsub = adapter.subscribe(listener);
    adapter.set("/count", 1);
    expect(listener).toHaveBeenCalledTimes(1);

    unsub();
    adapter.set("/count", 2);
    expect(listener).toHaveBeenCalledTimes(1); // no more calls after unsub
  });

  it("getSnapshot returns current state", () => {
    const store = createSimpleStore({ x: 1 });
    const adapter = createStoreAdapter(store);

    expect(adapter.getSnapshot()).toEqual({ x: 1 });
    adapter.set("/x", 2);
    expect(adapter.getSnapshot()).toEqual({ x: 2 });
  });

  it("works with Zustand-like pattern", () => {
    // Simulate Zustand: getState/setState/subscribe
    let state: Record<string, unknown> = { todos: [] };
    const listeners = new Set<() => void>();

    const zustandLike = {
      getSnapshot: () => state,
      setSnapshot: (next: Record<string, unknown>) => {
        state = next;
        for (const l of listeners) l();
      },
      subscribe: (listener: () => void) => {
        listeners.add(listener);
        return () => listeners.delete(listener);
      },
    };

    const adapter = createStoreAdapter(zustandLike);
    adapter.set("/todos", [{ id: 1, text: "Test" }]);
    expect(adapter.get("/todos")).toEqual([{ id: 1, text: "Test" }]);
  });

  it("handles nested path creation", () => {
    const store = createSimpleStore({});
    const adapter = createStoreAdapter(store);

    adapter.set("/user/name", "Alice");
    expect(adapter.get("/user/name")).toBe("Alice");
  });
});
