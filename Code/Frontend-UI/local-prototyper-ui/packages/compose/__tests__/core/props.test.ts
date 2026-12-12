import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  resolvePropValue,
  resolveElementProps,
  resolveBindings,
  resolveActionParam,
  isStateExpression,
  isItemExpression,
  isIndexExpression,
  isBindStateExpression,
  isBindItemExpression,
  isCondExpression,
  isComputedExpression,
  isTemplateExpression,
  _resetWarnings,
} from "../../src/core/props";
import type { PropResolutionContext } from "../../src/core/props";

beforeEach(() => {
  _resetWarnings();
});

// =============================================================================
// Type guards
// =============================================================================

describe("type guards", () => {
  it("isStateExpression", () => {
    expect(isStateExpression({ $state: "/x" })).toBe(true);
    expect(isStateExpression({ $state: 123 })).toBe(false);
    expect(isStateExpression(null)).toBe(false);
    expect(isStateExpression("string")).toBe(false);
  });

  it("isItemExpression", () => {
    expect(isItemExpression({ $item: "name" })).toBe(true);
    expect(isItemExpression({ $item: 5 })).toBe(false);
  });

  it("isIndexExpression", () => {
    expect(isIndexExpression({ $index: true })).toBe(true);
    expect(isIndexExpression({ $index: false })).toBe(false);
    expect(isIndexExpression({ $index: 1 })).toBe(false);
  });

  it("isBindStateExpression", () => {
    expect(isBindStateExpression({ $bindState: "/form/x" })).toBe(true);
    expect(isBindStateExpression({})).toBe(false);
  });

  it("isBindItemExpression", () => {
    expect(isBindItemExpression({ $bindItem: "field" })).toBe(true);
    expect(isBindItemExpression({})).toBe(false);
  });

  it("isCondExpression", () => {
    expect(isCondExpression({ $cond: true, $then: "yes" })).toBe(true);
    expect(isCondExpression({ $cond: true })).toBe(false); // missing $then
  });

  it("isComputedExpression", () => {
    expect(isComputedExpression({ $computed: "myFn" })).toBe(true);
    expect(isComputedExpression({ $computed: 42 })).toBe(false);
  });

  it("isTemplateExpression", () => {
    expect(isTemplateExpression({ $template: "Hello ${/name}" })).toBe(true);
    expect(isTemplateExpression({ $template: 123 })).toBe(false);
  });
});

// =============================================================================
// resolvePropValue
// =============================================================================

describe("resolvePropValue", () => {
  const baseCtx: PropResolutionContext = {
    stateModel: {
      name: "Alice",
      count: 5,
      nested: { val: 42 },
      items: [{ label: "first" }],
      flag: true,
    },
  };

  it("passes through primitives", () => {
    expect(resolvePropValue(null, baseCtx)).toBeNull();
    expect(resolvePropValue(undefined, baseCtx)).toBeUndefined();
    expect(resolvePropValue(true, baseCtx)).toBe(true);
    expect(resolvePropValue(42, baseCtx)).toBe(42);
    expect(resolvePropValue("hello", baseCtx)).toBe("hello");
  });

  it("resolves $state expression", () => {
    expect(resolvePropValue({ $state: "/name" }, baseCtx)).toBe("Alice");
    expect(resolvePropValue({ $state: "/nested/val" }, baseCtx)).toBe(42);
  });

  it("resolves $item expression", () => {
    const ctx: PropResolutionContext = {
      ...baseCtx,
      repeatItem: { label: "hello", nested: { x: 1 } },
      repeatIndex: 2,
    };
    expect(resolvePropValue({ $item: "label" }, ctx)).toBe("hello");
    expect(resolvePropValue({ $item: "" }, ctx)).toBe(ctx.repeatItem);
  });

  it("returns undefined for $item without repeat scope", () => {
    expect(resolvePropValue({ $item: "x" }, baseCtx)).toBeUndefined();
  });

  it("resolves $index expression", () => {
    const ctx: PropResolutionContext = { ...baseCtx, repeatIndex: 7 };
    expect(resolvePropValue({ $index: true }, ctx)).toBe(7);
  });

  it("resolves $index to 0 when no repeat index", () => {
    expect(resolvePropValue({ $index: true }, baseCtx)).toBe(0);
  });

  it("resolves $bindState (same as $state for value)", () => {
    expect(resolvePropValue({ $bindState: "/name" }, baseCtx)).toBe("Alice");
  });

  it("resolves $bindItem with repeat base path", () => {
    const ctx: PropResolutionContext = {
      ...baseCtx,
      repeatItem: { label: "first" },
      repeatIndex: 0,
      repeatBasePath: "/items/0",
    };
    expect(resolvePropValue({ $bindItem: "label" }, ctx)).toBe("first");
  });

  it("resolves $cond expression — true branch", () => {
    expect(
      resolvePropValue(
        { $cond: { $state: "/flag" }, $then: "yes", $else: "no" },
        baseCtx,
      ),
    ).toBe("yes");
  });

  it("resolves $cond expression — false branch", () => {
    const ctx: PropResolutionContext = {
      stateModel: { flag: false },
    };
    expect(
      resolvePropValue(
        { $cond: { $state: "/flag" }, $then: "yes", $else: "no" },
        ctx,
      ),
    ).toBe("no");
  });

  it("resolves $cond with undefined $else", () => {
    const ctx: PropResolutionContext = { stateModel: { flag: false } };
    expect(
      resolvePropValue({ $cond: { $state: "/flag" }, $then: "yes" }, ctx),
    ).toBeUndefined();
  });

  it("resolves $computed expression", () => {
    const ctx: PropResolutionContext = {
      ...baseCtx,
      functions: {
        double: (args) => (args.n as number) * 2,
      },
    };
    expect(
      resolvePropValue(
        { $computed: "double", args: { n: { $state: "/count" } } },
        ctx,
      ),
    ).toBe(10);
  });

  it("returns undefined for unknown $computed", () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(resolvePropValue({ $computed: "unknown" }, baseCtx)).toBeUndefined();
    warnSpy.mockRestore();
  });

  it("resolves $template expression", () => {
    expect(resolvePropValue({ $template: "Hello ${/name}!" }, baseCtx)).toBe(
      "Hello Alice!",
    );
  });

  it("resolves $template with missing path as empty string", () => {
    expect(resolvePropValue({ $template: "val=${/missing}" }, baseCtx)).toBe(
      "val=",
    );
  });

  it("recursively resolves arrays", () => {
    const result = resolvePropValue(
      [{ $state: "/name" }, "literal", { $state: "/count" }],
      baseCtx,
    );
    expect(result).toEqual(["Alice", "literal", 5]);
  });

  it("recursively resolves plain objects", () => {
    const result = resolvePropValue(
      { label: { $state: "/name" }, count: { $state: "/count" } },
      baseCtx,
    );
    expect(result).toEqual({ label: "Alice", count: 5 });
  });
});

// =============================================================================
// resolveElementProps
// =============================================================================

describe("resolveElementProps", () => {
  it("resolves all props", () => {
    const ctx: PropResolutionContext = {
      stateModel: { title: "My Page", show: true },
    };
    const result = resolveElementProps(
      { label: { $state: "/title" }, visible: { $state: "/show" } },
      ctx,
    );
    expect(result).toEqual({ label: "My Page", visible: true });
  });
});

// =============================================================================
// resolveBindings
// =============================================================================

describe("resolveBindings", () => {
  it("extracts $bindState bindings", () => {
    const bindings = resolveBindings({
      value: { $bindState: "/form/email" },
      label: "Email",
    });
    expect(bindings).toEqual({ value: "/form/email" });
  });

  it("extracts $bindItem bindings with context", () => {
    const ctx: PropResolutionContext = {
      stateModel: {},
      repeatBasePath: "/items/0",
    };
    const bindings = resolveBindings({ value: { $bindItem: "name" } }, ctx);
    expect(bindings).toEqual({ value: "/items/0/name" });
  });

  it("returns raw field name for $bindItem without context", () => {
    const bindings = resolveBindings({ value: { $bindItem: "name" } });
    expect(bindings).toEqual({ value: "name" });
  });
});

// =============================================================================
// resolveActionParam
// =============================================================================

describe("resolveActionParam", () => {
  it("resolves $item to absolute state path (not value)", () => {
    const ctx: PropResolutionContext = {
      stateModel: {},
      repeatItem: { name: "test" },
      repeatIndex: 2,
      repeatBasePath: "/todos/2",
    };
    expect(resolveActionParam({ $item: "name" }, ctx)).toBe("/todos/2/name");
  });

  it("resolves $index to repeat index directly", () => {
    const ctx: PropResolutionContext = {
      stateModel: {},
      repeatIndex: 3,
    };
    expect(resolveActionParam({ $index: true }, ctx)).toBe(3);
  });

  it("delegates other expressions to resolvePropValue", () => {
    const ctx: PropResolutionContext = {
      stateModel: { x: 42 },
    };
    expect(resolveActionParam({ $state: "/x" }, ctx)).toBe(42);
    expect(resolveActionParam("literal", ctx)).toBe("literal");
  });
});
