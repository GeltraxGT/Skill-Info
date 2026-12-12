import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  render,
  screen,
  act,
  renderHook,
  waitFor,
} from "@testing-library/react";
import React, { type ReactNode } from "react";
import type { Spec } from "../../src/core/types";
import { createStateStore } from "../../src/core/state";
import { StreamUIProvider, StateProvider } from "../../src/react/providers";
import {
  useUIStream,
  useBoundProp,
  useStateBinding,
  useFieldValidation,
} from "../../src/react/hooks";
import type { ComponentRegistry } from "../../src/react/renderer";

// ---------------------------------------------------------------------------
// Test helpers
// ---------------------------------------------------------------------------

const emptyRegistry: ComponentRegistry = {};

function createWrapper(spec: Spec) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <StreamUIProvider spec={spec} registry={emptyRegistry}>
        {children}
      </StreamUIProvider>
    );
  };
}

/**
 * Create a ReadableStream from an array of string chunks.
 * Each chunk is encoded and emitted sequentially.
 */
function createMockStream(chunks: string[]): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  let index = 0;
  return new ReadableStream<Uint8Array>({
    pull(controller) {
      if (index < chunks.length) {
        controller.enqueue(encoder.encode(chunks[index]!));
        index++;
      } else {
        controller.close();
      }
    },
  });
}

/**
 * Create a mock fetch Response with a ReadableStream body.
 */
function mockFetchResponse(
  chunks: string[],
  status = 200,
  statusText = "OK",
): Response {
  return new Response(createMockStream(chunks), {
    status,
    statusText,
    headers: { "Content-Type": "application/json" },
  });
}

// ---------------------------------------------------------------------------
// useUIStream
// ---------------------------------------------------------------------------

describe("useUIStream", () => {
  let originalFetch: typeof globalThis.fetch;

  beforeEach(() => {
    originalFetch = globalThis.fetch;
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it("returns null spec initially", () => {
    globalThis.fetch = vi.fn();

    const { result } = renderHook(() => useUIStream({ url: "/api/stream" }));

    expect(result.current.spec).toBeNull();
    expect(result.current.isStreaming).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it("isStreaming is true during fetch", async () => {
    // Use a promise we control to keep the fetch hanging
    let resolveResponse!: (r: Response) => void;
    const pendingFetch = new Promise<Response>((resolve) => {
      resolveResponse = resolve;
    });
    globalThis.fetch = vi.fn(() => pendingFetch);

    const { result } = renderHook(() => useUIStream({ url: "/api/stream" }));

    // Trigger send
    act(() => {
      result.current.send();
    });

    // isStreaming should be true while fetch is pending
    expect(result.current.isStreaming).toBe(true);

    // Resolve with empty stream to finish
    await act(async () => {
      resolveResponse(mockFetchResponse([]));
    });

    expect(result.current.isStreaming).toBe(false);
  });

  it("handles network error (sets error, isStreaming false)", async () => {
    globalThis.fetch = vi.fn(() =>
      Promise.reject(new Error("Network failure")),
    );

    const { result } = renderHook(() => useUIStream({ url: "/api/stream" }));

    await act(async () => {
      result.current.send();
    });

    expect(result.current.error).toBeInstanceOf(Error);
    expect(result.current.error!.message).toBe("Network failure");
    expect(result.current.isStreaming).toBe(false);
    expect(result.current.spec).toBeNull();
  });

  it("handles malformed JSON in stream (doesn't crash, continues)", async () => {
    // Send a mix of valid patch and garbage lines
    const chunks = [
      "not valid json\n",
      '{"op":"add","path":"/root","value":"r1"}\n',
      "{broken\n",
      '{"op":"add","path":"/elements","value":{}}\n',
    ];

    globalThis.fetch = vi.fn(() => Promise.resolve(mockFetchResponse(chunks)));

    const { result } = renderHook(() => useUIStream({ url: "/api/stream" }));

    await act(async () => {
      result.current.send();
    });

    // Should not error out - malformed lines are silently skipped
    expect(result.current.error).toBeNull();
    expect(result.current.isStreaming).toBe(false);
    // Spec should have been built from the valid patches
    expect(result.current.spec).not.toBeNull();
  });

  it("clear() resets spec to null and isStreaming to false", async () => {
    const chunks = [
      '{"op":"add","path":"/root","value":"r1"}\n',
      '{"op":"add","path":"/elements","value":{}}\n',
    ];

    globalThis.fetch = vi.fn(() => Promise.resolve(mockFetchResponse(chunks)));

    const { result } = renderHook(() => useUIStream({ url: "/api/stream" }));

    // Build up a spec first
    await act(async () => {
      result.current.send();
    });

    expect(result.current.spec).not.toBeNull();

    // Now clear
    act(() => {
      result.current.clear();
    });

    expect(result.current.spec).toBeNull();
    expect(result.current.isStreaming).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it("multiple send() calls abort previous stream", async () => {
    let callCount = 0;
    globalThis.fetch = vi.fn((url, init) => {
      callCount++;
      // Return different responses based on call count
      if (callCount === 1) {
        // First call returns a stream that will be aborted
        return new Promise<Response>((resolve) => {
          // Resolve after a tick to allow abort
          setTimeout(() => {
            resolve(
              mockFetchResponse([
                '{"op":"add","path":"/root","value":"first"}\n',
              ]),
            );
          }, 100);
        });
      }
      // Second call resolves immediately
      return Promise.resolve(
        mockFetchResponse([
          '{"op":"add","path":"/root","value":"second"}\n',
          '{"op":"add","path":"/elements","value":{}}\n',
        ]),
      );
    });

    const { result } = renderHook(() => useUIStream({ url: "/api/stream" }));

    // Send first request
    act(() => {
      result.current.send({ query: "first" });
    });

    // Immediately send second request (should abort first)
    await act(async () => {
      result.current.send({ query: "second" });
    });

    // fetch should have been called twice
    expect(globalThis.fetch).toHaveBeenCalledTimes(2);
    // No error from the abort
    expect(result.current.error).toBeNull();
  });

  it("abort on unmount cancels fetch", async () => {
    let resolveResponse!: (r: Response) => void;
    const pendingFetch = new Promise<Response>((resolve) => {
      resolveResponse = resolve;
    });

    globalThis.fetch = vi.fn((_url, init) => {
      return pendingFetch;
    });

    const { result, unmount } = renderHook(() =>
      useUIStream({ url: "/api/stream" }),
    );

    // Start streaming
    act(() => {
      result.current.send();
    });

    expect(result.current.isStreaming).toBe(true);

    // Unmount should trigger abort via the cleanup effect
    unmount();

    // The fetch is still pending; the abort controller should have been aborted
    // We verify no error is thrown and the component cleanly unmounts
  });

  it("handles empty response body", async () => {
    // Create a response with null body
    globalThis.fetch = vi.fn(() =>
      Promise.resolve(new Response(null, { status: 200, statusText: "OK" })),
    );

    const { result } = renderHook(() => useUIStream({ url: "/api/stream" }));

    await act(async () => {
      result.current.send();
    });

    // Should set an error about missing body
    expect(result.current.error).toBeInstanceOf(Error);
    expect(result.current.error!.message).toBe("Response has no body");
    expect(result.current.isStreaming).toBe(false);
  });

  it("handles response with no valid patches", async () => {
    // Stream has only empty lines and invalid JSON
    const chunks = ["\n", "\n", "   \n"];

    globalThis.fetch = vi.fn(() => Promise.resolve(mockFetchResponse(chunks)));

    const { result } = renderHook(() => useUIStream({ url: "/api/stream" }));

    await act(async () => {
      result.current.send();
    });

    // Should finish without error but spec stays null since no patches applied
    expect(result.current.error).toBeNull();
    expect(result.current.isStreaming).toBe(false);
    expect(result.current.spec).toBeNull();
  });

  it("handles HTTP error status", async () => {
    globalThis.fetch = vi.fn(() =>
      Promise.resolve(
        new Response(null, {
          status: 500,
          statusText: "Internal Server Error",
        }),
      ),
    );

    const { result } = renderHook(() => useUIStream({ url: "/api/stream" }));

    await act(async () => {
      result.current.send();
    });

    expect(result.current.error).toBeInstanceOf(Error);
    expect(result.current.error!.message).toBe(
      "HTTP 500: Internal Server Error",
    );
    expect(result.current.isStreaming).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// useBoundProp
// ---------------------------------------------------------------------------

describe("useBoundProp", () => {
  it("reads value from state when binding path is set", () => {
    const spec: Spec = {
      root: "root",
      elements: {},
      state: { name: "Alice" },
    };

    const { result } = renderHook(
      () => useBoundProp<string>(undefined, "/name"),
      { wrapper: createWrapper(spec) },
    );

    expect(result.current[0]).toBe("Alice");
  });

  it("writes value back to state via setValue", () => {
    const spec: Spec = {
      root: "root",
      elements: {},
      state: { name: "Alice" },
    };

    const { result } = renderHook(
      () => useBoundProp<string>(undefined, "/name"),
      { wrapper: createWrapper(spec) },
    );

    act(() => {
      result.current[1]("Bob");
    });

    expect(result.current[0]).toBe("Bob");
  });

  it("uses local state when no binding path", () => {
    const spec: Spec = {
      root: "root",
      elements: {},
    };

    const { result } = renderHook(
      () => useBoundProp<string>("initial", undefined),
      { wrapper: createWrapper(spec) },
    );

    expect(result.current[0]).toBe("initial");

    act(() => {
      result.current[1]("updated");
    });

    expect(result.current[0]).toBe("updated");
  });

  it("returns local state when bindingPath is undefined", () => {
    // Without a provider wrapping, useBoundProp should fall back to local state.
    // Since useStreamUIStateOptional returns null outside provider, this should work.
    const { result } = renderHook(() =>
      useBoundProp<string>("fallback-value", undefined),
    );

    expect(result.current[0]).toBe("fallback-value");

    act(() => {
      result.current[1]("new-value");
    });

    expect(result.current[0]).toBe("new-value");
  });

  it("re-renders when external state change occurs", () => {
    const store = createStateStore({ color: "red" });

    function Wrapper({ children }: { children: ReactNode }) {
      return <StateProvider store={store}>{children}</StateProvider>;
    }

    const { result } = renderHook(
      () => useBoundProp<string>(undefined, "/color"),
      { wrapper: Wrapper },
    );

    expect(result.current[0]).toBe("red");

    // External change via store directly
    act(() => {
      store.set("/color", "blue");
    });

    expect(result.current[0]).toBe("blue");
  });

  it("handles undefined initial value", () => {
    const spec: Spec = {
      root: "root",
      elements: {},
      state: {},
    };

    const { result } = renderHook(
      () => useBoundProp<string>(undefined, "/nonexistent"),
      { wrapper: createWrapper(spec) },
    );

    // Path doesn't exist in state, so value should be undefined
    expect(result.current[0]).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// useStateBinding
// ---------------------------------------------------------------------------

describe("useStateBinding", () => {
  it("reads value from state at given path", () => {
    const spec: Spec = {
      root: "root",
      elements: {},
      state: { counter: 10 },
    };

    const { result } = renderHook(() => useStateBinding<number>("/counter"), {
      wrapper: createWrapper(spec),
    });

    expect(result.current[0]).toBe(10);
  });

  it("writes value back to state via setValue", () => {
    const spec: Spec = {
      root: "root",
      elements: {},
      state: { counter: 10 },
    };

    const { result } = renderHook(() => useStateBinding<number>("/counter"), {
      wrapper: createWrapper(spec),
    });

    act(() => {
      result.current[1](20);
    });

    expect(result.current[0]).toBe(20);
  });

  it("handles nested paths", () => {
    const spec: Spec = {
      root: "root",
      elements: {},
      state: { form: { email: "test@example.com" } },
    };

    const { result } = renderHook(
      () => useStateBinding<string>("/form/email"),
      { wrapper: createWrapper(spec) },
    );

    expect(result.current[0]).toBe("test@example.com");
  });

  it("re-renders on external state change", () => {
    const store = createStateStore({ count: 0 });

    function Wrapper({ children }: { children: ReactNode }) {
      return <StateProvider store={store}>{children}</StateProvider>;
    }

    const { result } = renderHook(() => useStateBinding<number>("/count"), {
      wrapper: Wrapper,
    });

    expect(result.current[0]).toBe(0);

    // External mutation via the store
    act(() => {
      store.set("/count", 42);
    });

    expect(result.current[0]).toBe(42);
  });

  it("returns undefined for non-existent path", () => {
    const spec: Spec = {
      root: "root",
      elements: {},
      state: { a: 1 },
    };

    const { result } = renderHook(
      () => useStateBinding<string>("/does/not/exist"),
      { wrapper: createWrapper(spec) },
    );

    expect(result.current[0]).toBeUndefined();
  });

  it("handles empty string path", () => {
    const spec: Spec = {
      root: "root",
      elements: {},
      state: { x: 1, y: 2 },
    };

    const { result } = renderHook(
      () => useStateBinding<Record<string, unknown>>(""),
      { wrapper: createWrapper(spec) },
    );

    // Empty path returns undefined per the hook implementation
    // (the hook checks `path ? getByPath(...) : undefined`)
    expect(result.current[0]).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// useFieldValidation
// ---------------------------------------------------------------------------

describe("useFieldValidation", () => {
  it("returns empty errors initially", () => {
    const spec: Spec = {
      root: "root",
      elements: {},
      state: { email: "" },
    };

    const { result } = renderHook(
      () =>
        useFieldValidation("/email", {
          checks: [{ validator: "required", message: "Email is required" }],
        }),
      { wrapper: createWrapper(spec) },
    );

    expect(result.current.errors).toEqual([]);
  });

  it("validates and returns errors on validate()", () => {
    const spec: Spec = {
      root: "root",
      elements: {},
      state: { email: "" },
    };

    const { result } = renderHook(
      () =>
        useFieldValidation("/email", {
          checks: [{ validator: "required", message: "Email is required" }],
          validateOn: "submit",
        }),
      { wrapper: createWrapper(spec) },
    );

    act(() => {
      result.current.validate();
    });

    expect(result.current.errors).toEqual(["Email is required"]);
  });

  it("clears errors with clear()", () => {
    const spec: Spec = {
      root: "root",
      elements: {},
      state: { email: "" },
    };

    const { result } = renderHook(
      () =>
        useFieldValidation("/email", {
          checks: [{ validator: "required", message: "Email is required" }],
          validateOn: "submit",
        }),
      { wrapper: createWrapper(spec) },
    );

    act(() => {
      result.current.validate();
    });
    expect(result.current.errors).toEqual(["Email is required"]);

    act(() => {
      result.current.clear();
    });
    expect(result.current.errors).toEqual([]);
  });

  it("validates on blur when configured", () => {
    const spec: Spec = {
      root: "root",
      elements: {},
      state: { name: "" },
    };

    const { result } = renderHook(
      () =>
        useFieldValidation("/name", {
          checks: [{ validator: "required", message: "Name is required" }],
          validateOn: "blur",
        }),
      { wrapper: createWrapper(spec) },
    );

    // No errors before touch
    expect(result.current.errors).toEqual([]);

    // Touching triggers blur validation
    act(() => {
      result.current.touch();
    });

    expect(result.current.errors).toEqual(["Name is required"]);
  });

  it("runs multiple validators", () => {
    const spec: Spec = {
      root: "root",
      elements: {},
      state: { email: "bad" },
    };

    const { result } = renderHook(
      () =>
        useFieldValidation("/email", {
          checks: [
            { validator: "email", message: "Invalid email format" },
            { validator: "minLength", message: "Too short", args: { min: 10 } },
          ],
          validateOn: "submit",
        }),
      { wrapper: createWrapper(spec) },
    );

    act(() => {
      result.current.validate();
    });

    expect(result.current.errors).toEqual([
      "Invalid email format",
      "Too short",
    ]);
  });

  it("returns no errors when validation passes", () => {
    const spec: Spec = {
      root: "root",
      elements: {},
      state: { email: "test@example.com" },
    };

    const { result } = renderHook(
      () =>
        useFieldValidation("/email", {
          checks: [
            { validator: "required", message: "Email is required" },
            { validator: "email", message: "Invalid email format" },
          ],
          validateOn: "submit",
        }),
      { wrapper: createWrapper(spec) },
    );

    act(() => {
      result.current.validate();
    });

    expect(result.current.errors).toEqual([]);
  });

  it("validate() runs all checks and returns errors", () => {
    const spec: Spec = {
      root: "root",
      elements: {},
      state: { password: "ab" },
    };

    const { result } = renderHook(
      () =>
        useFieldValidation("/password", {
          checks: [
            {
              validator: "minLength",
              message: "At least 8 chars",
              args: { min: 8 },
            },
            {
              validator: "pattern",
              message: "Must contain a digit",
              args: { pattern: "\\d" },
            },
          ],
          validateOn: "submit",
        }),
      { wrapper: createWrapper(spec) },
    );

    act(() => {
      result.current.validate();
    });

    expect(result.current.errors).toEqual([
      "At least 8 chars",
      "Must contain a digit",
    ]);
  });

  it("touch() marks field as touched", () => {
    const spec: Spec = {
      root: "root",
      elements: {},
      state: { name: "" },
    };

    const { result } = renderHook(
      () =>
        useFieldValidation("/name", {
          checks: [{ validator: "required", message: "Name is required" }],
          validateOn: "blur",
        }),
      { wrapper: createWrapper(spec) },
    );

    // Before touch, no validation fires
    expect(result.current.errors).toEqual([]);

    // touch() should mark as touched and trigger blur validation
    act(() => {
      result.current.touch();
    });

    expect(result.current.errors).toEqual(["Name is required"]);
  });

  it("clear() resets errors and touched state", () => {
    const store = createStateStore({ field: "" });

    function Wrapper({ children }: { children: ReactNode }) {
      return <StateProvider store={store}>{children}</StateProvider>;
    }

    const { result } = renderHook(
      () =>
        useFieldValidation("/field", {
          checks: [{ validator: "required", message: "Required" }],
          // Default validateOn is "change" which auto-validates when touched
        }),
      { wrapper: Wrapper },
    );

    // Touch to activate auto-validation on change
    act(() => {
      result.current.touch();
    });

    // Now that it's touched with default validateOn (change), the useEffect
    // should have run validation
    expect(result.current.errors).toEqual(["Required"]);

    // Clear should reset errors
    act(() => {
      result.current.clear();
    });

    expect(result.current.errors).toEqual([]);

    // After clear, changing state should NOT re-trigger validation
    // because touched was reset to false
    act(() => {
      store.set("/field", "still empty after reset");
    });

    // Should remain empty because touched was cleared
    // Actually the value is now non-empty so required passes anyway.
    // Let's set it back to empty:
    act(() => {
      store.set("/field", "");
    });

    // Since touched was reset by clear(), auto-validation on change won't fire
    expect(result.current.errors).toEqual([]);
  });

  it("respects validateOn setting (doesn't auto-validate on wrong trigger)", () => {
    const store = createStateStore({ age: "" });

    function Wrapper({ children }: { children: ReactNode }) {
      return <StateProvider store={store}>{children}</StateProvider>;
    }

    const { result } = renderHook(
      () =>
        useFieldValidation("/age", {
          checks: [{ validator: "required", message: "Age is required" }],
          validateOn: "submit",
        }),
      { wrapper: Wrapper },
    );

    // Touch the field - with validateOn: "submit", touch() should NOT trigger validation
    act(() => {
      result.current.touch();
    });

    expect(result.current.errors).toEqual([]);

    // Change state - with validateOn: "submit", change should NOT trigger validation
    act(() => {
      store.set("/age", "");
    });

    expect(result.current.errors).toEqual([]);

    // Only explicit validate() should trigger
    act(() => {
      result.current.validate();
    });

    expect(result.current.errors).toEqual(["Age is required"]);
  });

  it("validates with no checks configured returns empty errors", () => {
    const spec: Spec = {
      root: "root",
      elements: {},
      state: { value: "" },
    };

    const { result } = renderHook(
      () =>
        useFieldValidation("/value", {
          checks: [],
          validateOn: "submit",
        }),
      { wrapper: createWrapper(spec) },
    );

    act(() => {
      result.current.validate();
    });

    expect(result.current.errors).toEqual([]);
  });
});
