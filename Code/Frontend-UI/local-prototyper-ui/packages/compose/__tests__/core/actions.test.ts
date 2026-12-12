import { describe, it, expect, vi } from "vitest";
import {
  interpolateString,
  resolveAction,
  executeAction,
  builtInActions,
} from "../../src/core/actions";
import type {
  ActionExecutionContext,
  ResolvedAction,
} from "../../src/core/actions";

// =============================================================================
// interpolateString
// =============================================================================

describe("interpolateString", () => {
  it("replaces ${/path} with state values", () => {
    const result = interpolateString("Hello ${/user/name}!", {
      user: { name: "Alice" },
    });
    expect(result).toBe("Hello Alice!");
  });

  it("replaces missing paths with empty string", () => {
    expect(interpolateString("${/missing}", {})).toBe("");
  });

  it("handles multiple interpolations", () => {
    const result = interpolateString("${/a} and ${/b}", { a: "X", b: "Y" });
    expect(result).toBe("X and Y");
  });

  it("coerces non-string values via String()", () => {
    expect(interpolateString("count: ${/n}", { n: 42 })).toBe("count: 42");
  });

  it("returns original string when no patterns", () => {
    expect(interpolateString("no patterns", {})).toBe("no patterns");
  });
});

// =============================================================================
// resolveAction
// =============================================================================

describe("resolveAction", () => {
  it("resolves basic params", () => {
    const result = resolveAction(
      { action: "setState", params: { path: "/x", value: 42 } },
      {},
    );
    expect(result.action).toBe("setState");
    expect(result.params).toEqual({ path: "/x", value: 42 });
  });

  it("resolves $state expressions in params", () => {
    const result = resolveAction(
      { action: "test", params: { val: { $state: "/name" } } },
      { name: "Alice" },
    );
    expect(result.params.val).toBe("Alice");
  });

  it("interpolates string params with ${/path}", () => {
    const result = resolveAction(
      { action: "test", params: { msg: "Hi ${/name}" } },
      { name: "Bob" },
    );
    expect(result.params.msg).toBe("Hi Bob");
  });

  it("interpolates confirm dialog strings", () => {
    const result = resolveAction(
      {
        action: "delete",
        confirm: {
          title: "Delete ${/item/name}?",
          message: "This will remove ${/item/name}.",
        },
      },
      { item: { name: "Widget" } },
    );
    expect(result.confirm!.title).toBe("Delete Widget?");
    expect(result.confirm!.message).toBe("This will remove Widget.");
  });

  it("passes through onSuccess and onError", () => {
    const result = resolveAction(
      {
        action: "save",
        onSuccess: { action: "notify", params: { msg: "ok" } },
        onError: { action: "alert", params: { msg: "fail" } },
      },
      {},
    );
    expect(result.onSuccess).toEqual({
      action: "notify",
      params: { msg: "ok" },
    });
    expect(result.onError).toEqual({
      action: "alert",
      params: { msg: "fail" },
    });
  });

  it("handles undefined params", () => {
    const result = resolveAction({ action: "noop" }, {});
    expect(result.params).toEqual({});
  });
});

// =============================================================================
// executeAction
// =============================================================================

describe("executeAction", () => {
  function makeCtx(): ActionExecutionContext {
    const state: Record<string, unknown> = {};
    return {
      getState: (path) => state[path],
      setState: (path, value) => {
        state[path] = value;
      },
    };
  }

  it("calls the matching handler", async () => {
    const handler = vi.fn();
    const resolved: ResolvedAction = { action: "myAction", params: { x: 1 } };
    await executeAction(resolved, { myAction: handler }, makeCtx());
    expect(handler).toHaveBeenCalledWith({ x: 1 }, expect.any(Object));
  });

  it("throws for unknown action", async () => {
    const resolved: ResolvedAction = { action: "unknown", params: {} };
    await expect(executeAction(resolved, {}, makeCtx())).rejects.toThrow(
      "unknown",
    );
  });

  it("chains onSuccess handler", async () => {
    const mainHandler = vi.fn();
    const successHandler = vi.fn();
    const resolved: ResolvedAction = {
      action: "main",
      params: {},
      onSuccess: { action: "success" },
    };
    await executeAction(
      resolved,
      { main: mainHandler, success: successHandler },
      makeCtx(),
    );
    expect(successHandler).toHaveBeenCalled();
  });

  it("chains onError handler when main throws", async () => {
    const mainHandler = vi.fn().mockRejectedValue(new Error("boom"));
    const errorHandler = vi.fn();
    const resolved: ResolvedAction = {
      action: "main",
      params: {},
      onError: { action: "handleErr" },
    };
    await executeAction(
      resolved,
      { main: mainHandler, handleErr: errorHandler },
      makeCtx(),
    );
    expect(errorHandler).toHaveBeenCalledWith(
      expect.objectContaining({ error: "boom" }),
      expect.any(Object),
    );
  });

  it("re-throws when main throws and no onError", async () => {
    const mainHandler = vi.fn().mockRejectedValue(new Error("fail"));
    const resolved: ResolvedAction = { action: "main", params: {} };
    await expect(
      executeAction(resolved, { main: mainHandler }, makeCtx()),
    ).rejects.toThrow("fail");
  });

  it("onSuccess with navigate calls ctx.navigate", async () => {
    const nav = vi.fn();
    const ctx: ActionExecutionContext = {
      getState: () => undefined,
      setState: () => {},
      navigate: nav,
    };
    const resolved: ResolvedAction = {
      action: "main",
      params: {},
      onSuccess: { navigate: "/dashboard" },
    };
    await executeAction(resolved, { main: vi.fn() }, ctx);
    expect(nav).toHaveBeenCalledWith("/dashboard");
  });

  it("onSuccess with navigate is a no-op when ctx.navigate is undefined", async () => {
    const ctx = makeCtx();
    const resolved: ResolvedAction = {
      action: "main",
      params: {},
      onSuccess: { navigate: "/dashboard" },
    };
    await expect(
      executeAction(resolved, { main: vi.fn() }, ctx),
    ).resolves.toBeUndefined();
  });

  it("onSuccess with set updates multiple state paths", async () => {
    const state: Record<string, unknown> = {};
    const ctx: ActionExecutionContext = {
      getState: (path) => state[path],
      setState: (path, value) => {
        state[path] = value;
      },
    };
    const resolved: ResolvedAction = {
      action: "main",
      params: {},
      onSuccess: { set: { "/status": "done", "/count": 0 } },
    };
    await executeAction(resolved, { main: vi.fn() }, ctx);
    expect(state["/status"]).toBe("done");
    expect(state["/count"]).toBe(0);
  });

  it("onError with set substitutes $error.message", async () => {
    const state: Record<string, unknown> = {};
    const ctx: ActionExecutionContext = {
      getState: (path) => state[path],
      setState: (path, value) => {
        state[path] = value;
      },
    };
    const resolved: ResolvedAction = {
      action: "main",
      params: {},
      onError: { set: { "/error": "$error.message", "/failed": true } },
    };
    await executeAction(
      resolved,
      { main: vi.fn().mockRejectedValue(new Error("something broke")) },
      ctx,
    );
    expect(state["/error"]).toBe("something broke");
    expect(state["/failed"]).toBe(true);
  });

  it("onError with action chains to error handler", async () => {
    const errorHandler = vi.fn();
    const resolved: ResolvedAction = {
      action: "main",
      params: {},
      onError: { action: "handleError" },
    };
    await executeAction(
      resolved,
      {
        main: vi.fn().mockRejectedValue(new Error("oops")),
        handleError: errorHandler,
      },
      makeCtx(),
    );
    expect(errorHandler).toHaveBeenCalledWith(
      expect.objectContaining({ error: "oops" }),
      expect.any(Object),
    );
  });
});

// =============================================================================
// builtInActions
// =============================================================================

describe("builtInActions", () => {
  function makeCtx(
    initialState: Record<string, unknown> = {},
  ): ActionExecutionContext {
    const state = { ...initialState };
    return {
      getState: (path) => state[path],
      setState: (path, value) => {
        state[path] = value;
      },
    };
  }

  it("setState sets a value", () => {
    const ctx = makeCtx();
    builtInActions.setState!({ path: "/x", value: 42 }, ctx);
    expect(ctx.getState("/x")).toBe(42);
  });

  it("pushState appends to existing array", () => {
    const ctx = makeCtx({ "/arr": [1, 2] });
    builtInActions.pushState!({ path: "/arr", value: 3 }, ctx);
    expect(ctx.getState("/arr")).toEqual([1, 2, 3]);
  });

  it("pushState creates array if not existing", () => {
    const ctx = makeCtx();
    builtInActions.pushState!({ path: "/arr", value: "a" }, ctx);
    expect(ctx.getState("/arr")).toEqual(["a"]);
  });

  it("removeState splices element from array", () => {
    const ctx = makeCtx({ "/arr": ["a", "b", "c"] });
    builtInActions.removeState!({ path: "/arr", index: 1 }, ctx);
    expect(ctx.getState("/arr")).toEqual(["a", "c"]);
  });

  it("removeState is a no-op for non-array", () => {
    const ctx = makeCtx({ "/x": "string" });
    builtInActions.removeState!({ path: "/x", index: 0 }, ctx);
    expect(ctx.getState("/x")).toBe("string");
  });

  it("toggleState flips a boolean", () => {
    const ctx = makeCtx({ "/flag": false });
    builtInActions.toggleState!({ path: "/flag" }, ctx);
    expect(ctx.getState("/flag")).toBe(true);
  });

  it("navigate calls ctx.navigate", () => {
    const nav = vi.fn();
    const ctx: ActionExecutionContext = {
      getState: () => undefined,
      setState: () => {},
      navigate: nav,
    };
    builtInActions.navigate!({ url: "/page" }, ctx);
    expect(nav).toHaveBeenCalledWith("/page");
  });

  it("navigate is a no-op when ctx.navigate is undefined", () => {
    const ctx = makeCtx();
    expect(() => builtInActions.navigate!({ url: "/page" }, ctx)).not.toThrow();
  });
});
