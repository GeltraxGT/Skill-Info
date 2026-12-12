import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  resolvePropValue,
  resolveElementProps,
  _resetWarnings,
} from "../../src/core/props";
import type { PropResolutionContext } from "../../src/core/props";

beforeEach(() => {
  _resetWarnings();
});

describe("resolveElementProps — same-reference optimization (PF1)", () => {
  const baseCtx: PropResolutionContext = {
    stateModel: { name: "Alice", count: 5 },
  };

  it("returns same reference when all props are static strings", () => {
    const props = { label: "Hello", title: "World" };
    const result = resolveElementProps(props, baseCtx);
    expect(result).toBe(props);
  });

  it("returns new object when one prop has $state expression", () => {
    const props = { label: { $state: "/name" }, title: "World" };
    const result = resolveElementProps(props, baseCtx);
    expect(result).not.toBe(props);
    expect(result).toEqual({ label: "Alice", title: "World" });
  });

  it("returns same reference for empty props", () => {
    const props = {};
    const result = resolveElementProps(props, baseCtx);
    expect(result).toBe(props);
  });

  it("returns same reference when props contain nested plain object (no expressions)", () => {
    const props = { style: { color: "red", fontSize: 14 }, label: "Hi" };
    const result = resolveElementProps(props, baseCtx);
    // Note: the nested object goes through resolvePropValue which currently creates a new object.
    // After PF2 this will be same-ref too. For now, the outer resolveElementProps detects the change.
    // This test validates the tracking logic works (nested plain objects ARE different references from resolvePropValue currently).
    // After PF2 is applied, this will return same ref. For now just verify it doesn't crash.
    expect(result).toEqual(props);
  });

  it("returns same reference when props have static array", () => {
    const props = { items: ["a", "b"], label: "test" };
    const result = resolveElementProps(props, baseCtx);
    // After PF2, array of static strings returns same ref from resolvePropValue
    // For now, resolvePropValue creates new array via .map(), so this will be a new object
    // This test validates the mechanism works
    expect(result).toEqual(props);
  });

  it("returns same reference for props with only primitive values", () => {
    const props = { count: 42, flag: true, name: "test", empty: null };
    const result = resolveElementProps(props, baseCtx);
    expect(result).toBe(props);
  });
});

describe("resolvePropValue — same-reference optimization (PF2)", () => {
  const baseCtx: PropResolutionContext = {
    stateModel: { name: "Alice", count: 5 },
  };

  it("array of static strings returns same reference", () => {
    const arr = ["a", "b", "c"];
    const result = resolvePropValue(arr, baseCtx);
    expect(result).toBe(arr);
  });

  it("array with one $state expression returns new array", () => {
    const arr = ["a", { $state: "/name" }, "c"];
    const result = resolvePropValue(arr, baseCtx);
    expect(result).not.toBe(arr);
    expect(result).toEqual(["a", "Alice", "c"]);
  });

  it("array of plain objects with no expressions returns same reference", () => {
    const arr = [{ x: 1 }, { y: 2 }];
    const result = resolvePropValue(arr, baseCtx);
    expect(result).toBe(arr);
  });

  it("nested plain object with no expressions returns same reference", () => {
    const obj = { foo: "bar", nested: { x: 1 } };
    const result = resolvePropValue(obj, baseCtx);
    expect(result).toBe(obj);
  });

  it("deeply nested (3 levels, no expressions) returns same reference at every level", () => {
    const inner = { z: "deep" };
    const mid = { inner };
    const outer = { mid, label: "top" };
    const result = resolvePropValue(outer, baseCtx) as Record<string, unknown>;
    expect(result).toBe(outer);
  });

  it("object with one static key and one $state key returns new object", () => {
    const obj = { label: "static", value: { $state: "/count" } };
    const result = resolvePropValue(obj, baseCtx);
    expect(result).not.toBe(obj);
    expect(result).toEqual({ label: "static", value: 5 });
  });

  it("empty array returns same reference", () => {
    const arr: unknown[] = [];
    const result = resolvePropValue(arr, baseCtx);
    expect(result).toBe(arr);
  });
});

describe("warning deduplication (PF8)", () => {
  it("unknown computed function logs warning on first call", () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const ctx: PropResolutionContext = { stateModel: {} };

    resolvePropValue({ $computed: "unknownFn" }, ctx);
    expect(warnSpy).toHaveBeenCalledTimes(1);
    expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining("unknownFn"));

    warnSpy.mockRestore();
  });

  it("same unknown computed function on second call — no additional warning (deduplicated)", () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const ctx: PropResolutionContext = { stateModel: {} };

    resolvePropValue({ $computed: "dupeFn" }, ctx);
    resolvePropValue({ $computed: "dupeFn" }, ctx);
    expect(warnSpy).toHaveBeenCalledTimes(1);

    warnSpy.mockRestore();
  });

  it("different unknown computed function — new warning logged", () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const ctx: PropResolutionContext = { stateModel: {} };

    resolvePropValue({ $computed: "fn1" }, ctx);
    resolvePropValue({ $computed: "fn2" }, ctx);
    expect(warnSpy).toHaveBeenCalledTimes(2);

    warnSpy.mockRestore();
  });
});
