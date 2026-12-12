import { describe, it, expect, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import React, { type ReactNode } from "react";
import {
  StreamUIProvider,
  StateProvider,
  ActionProvider,
  RepeatScopeProvider,
  FunctionsProvider,
  useStreamUIState,
  useStreamUIStateOptional,
  useStreamUIActions,
  useRepeatScope,
  useStreamUIFunctions,
  useSpecContext,
} from "../../src/react/providers";
import { createStateStore } from "../../src/core/state";
import type { Spec, StateModel } from "../../src/core/types";

const emptyRegistry = {};

function createSimpleSpec(state?: StateModel): Spec {
  return {
    root: "r",
    elements: {
      r: { type: "Text", props: { content: "hello" }, children: [] },
    },
    state,
  };
}

function createWrapper(spec: Spec) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <StreamUIProvider spec={spec} registry={emptyRegistry}>
        {children}
      </StreamUIProvider>
    );
  };
}

// =============================================================================
// useStreamUIState
// =============================================================================

describe("useStreamUIState", () => {
  it("throws when used outside StreamUIProvider", () => {
    expect(() => {
      renderHook(() => useStreamUIState());
    }).toThrow("useComposeState must be used within ComposeProvider");
  });

  it("returns store and snapshot", () => {
    const spec = createSimpleSpec({ name: "Alice" });
    const { result } = renderHook(() => useStreamUIState(), {
      wrapper: createWrapper(spec),
    });

    expect(result.current.store).toBeDefined();
    expect(result.current.snapshot).toEqual({ name: "Alice" });
  });

  it("updates snapshot when store changes", () => {
    const spec = createSimpleSpec({ count: 0 });
    const { result } = renderHook(() => useStreamUIState(), {
      wrapper: createWrapper(spec),
    });

    expect(result.current.snapshot.count).toBe(0);

    act(() => {
      result.current.store.set("/count", 5);
    });

    expect(result.current.snapshot.count).toBe(5);
  });
});

// =============================================================================
// useStreamUIStateOptional
// =============================================================================

describe("useStreamUIStateOptional", () => {
  it("returns null when used outside provider", () => {
    const { result } = renderHook(() => useStreamUIStateOptional());
    expect(result.current).toBeNull();
  });

  it("returns state when used inside provider", () => {
    const spec = createSimpleSpec({ x: 1 });
    const { result } = renderHook(() => useStreamUIStateOptional(), {
      wrapper: createWrapper(spec),
    });
    expect(result.current).not.toBeNull();
    expect(result.current!.snapshot).toEqual({ x: 1 });
  });
});

// =============================================================================
// StateProvider
// =============================================================================

describe("StateProvider", () => {
  it("provides state store to children", () => {
    const store = createStateStore({ key: "value" });

    const { result } = renderHook(() => useStreamUIState(), {
      wrapper: ({ children }) => (
        <StateProvider store={store}>{children}</StateProvider>
      ),
    });

    expect(result.current.snapshot).toEqual({ key: "value" });
  });

  it("subscribes to store updates", () => {
    const store = createStateStore({ x: 0 });

    const { result } = renderHook(() => useStreamUIState(), {
      wrapper: ({ children }) => (
        <StateProvider store={store}>{children}</StateProvider>
      ),
    });

    act(() => {
      store.set("/x", 42);
    });

    expect(result.current.snapshot.x).toBe(42);
  });
});

// =============================================================================
// useStreamUIActions
// =============================================================================

describe("useStreamUIActions", () => {
  it("throws when used outside provider", () => {
    expect(() => {
      renderHook(() => useStreamUIActions());
    }).toThrow("useComposeActions must be used within ComposeProvider");
  });

  it("provides action context inside StreamUIProvider", () => {
    const spec = createSimpleSpec();
    const { result } = renderHook(() => useStreamUIActions(), {
      wrapper: createWrapper(spec),
    });

    expect(result.current).toBeDefined();
    expect(typeof result.current.executeAction).toBe("function");
    expect(result.current.handlers).toBeDefined();
  });

  it("includes built-in actions", () => {
    const spec = createSimpleSpec();
    const { result } = renderHook(() => useStreamUIActions(), {
      wrapper: createWrapper(spec),
    });

    // builtInActions should include setState, toggleState, etc.
    expect(result.current.handlers).toHaveProperty("setState");
  });

  it("merges custom handlers with built-ins", () => {
    const customHandler = vi.fn();
    const spec = createSimpleSpec();

    const { result } = renderHook(() => useStreamUIActions(), {
      wrapper: ({ children }) => (
        <StreamUIProvider
          spec={spec}
          registry={emptyRegistry}
          handlers={{ myAction: customHandler }}
        >
          {children}
        </StreamUIProvider>
      ),
    });

    expect(result.current.handlers).toHaveProperty("myAction");
    expect(result.current.handlers).toHaveProperty("setState");
  });
});

// =============================================================================
// RepeatScopeProvider / useRepeatScope
// =============================================================================

describe("useRepeatScope", () => {
  it("returns null outside provider", () => {
    const { result } = renderHook(() => useRepeatScope());
    expect(result.current).toBeNull();
  });

  it("returns item, index, and basePath", () => {
    const item = { id: "1", name: "Alice" };

    const { result } = renderHook(() => useRepeatScope(), {
      wrapper: ({ children }) => (
        <RepeatScopeProvider item={item} index={2} basePath="/users">
          {children}
        </RepeatScopeProvider>
      ),
    });

    expect(result.current).toEqual({
      repeatItem: item,
      repeatIndex: 2,
      repeatBasePath: "/users",
    });
  });

  it("propagates nested scope (inner wins)", () => {
    const outer = { id: "outer" };
    const inner = { id: "inner" };

    const { result } = renderHook(() => useRepeatScope(), {
      wrapper: ({ children }) => (
        <RepeatScopeProvider item={outer} index={0} basePath="/outer">
          <RepeatScopeProvider item={inner} index={1} basePath="/inner">
            {children}
          </RepeatScopeProvider>
        </RepeatScopeProvider>
      ),
    });

    expect(result.current?.repeatItem).toEqual(inner);
    expect(result.current?.repeatIndex).toBe(1);
    expect(result.current?.repeatBasePath).toBe("/inner");
  });
});

// =============================================================================
// FunctionsProvider / useStreamUIFunctions
// =============================================================================

describe("useStreamUIFunctions", () => {
  it("returns empty object outside provider", () => {
    const { result } = renderHook(() => useStreamUIFunctions());
    expect(result.current).toEqual({});
  });

  it("returns provided functions", () => {
    const fns = { double: (x: number) => x * 2 };

    const { result } = renderHook(() => useStreamUIFunctions(), {
      wrapper: ({ children }) => (
        <FunctionsProvider functions={fns as any}>{children}</FunctionsProvider>
      ),
    });

    expect(result.current).toHaveProperty("double");
  });
});

// =============================================================================
// useSpecContext
// =============================================================================

describe("useSpecContext", () => {
  it("throws when used outside provider", () => {
    expect(() => {
      renderHook(() => useSpecContext());
    }).toThrow("useSpecContext must be used within ComposeProvider");
  });

  it("returns spec and registry", () => {
    const spec = createSimpleSpec();
    const { result } = renderHook(() => useSpecContext(), {
      wrapper: createWrapper(spec),
    });

    expect(result.current.spec).toBe(spec);
    expect(result.current.registry).toBe(emptyRegistry);
  });
});

// =============================================================================
// StreamUIProvider — state sync
// =============================================================================

describe("StreamUIProvider state sync", () => {
  it("initializes state from spec.state", () => {
    const spec = createSimpleSpec({ greeting: "hello" });
    const { result } = renderHook(() => useStreamUIState(), {
      wrapper: createWrapper(spec),
    });

    expect(result.current.snapshot.greeting).toBe("hello");
  });

  it("calls onStateChange when state changes", () => {
    const onStateChange = vi.fn();
    const spec = createSimpleSpec({ x: 0 });

    const { result } = renderHook(() => useStreamUIState(), {
      wrapper: ({ children }) => (
        <StreamUIProvider
          spec={spec}
          registry={emptyRegistry}
          onStateChange={onStateChange}
        >
          {children}
        </StreamUIProvider>
      ),
    });

    act(() => {
      result.current.store.set("/x", 1);
    });

    expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ x: 1 }),
    );
  });

  it("handles spec without state", () => {
    const spec: Spec = {
      root: "r",
      elements: { r: { type: "Text", props: {}, children: [] } },
    };

    const { result } = renderHook(() => useStreamUIState(), {
      wrapper: createWrapper(spec),
    });

    expect(result.current.snapshot).toEqual({});
  });
});
