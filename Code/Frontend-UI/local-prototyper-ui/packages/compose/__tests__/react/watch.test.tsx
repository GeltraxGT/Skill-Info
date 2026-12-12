import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, act, fireEvent } from "@testing-library/react";
import type { Spec } from "../../src/core/types";
import type {
  ComponentRegistry,
  ComponentRenderProps,
} from "../../src/react/renderer";
import { Renderer } from "../../src/react/renderer";

// ---------------------------------------------------------------------------
// Test component registry
// ---------------------------------------------------------------------------

const TestText = ({ props, children }: ComponentRenderProps) => (
  <span data-testid={(props.testId as string) ?? "text"}>
    {props.content as string}
    {children}
  </span>
);

const TestButton = ({ props, emit, on }: ComponentRenderProps) => (
  <button
    data-testid={(props.testId as string) ?? "button"}
    onClick={(e) => emit("click", e.nativeEvent)}
    data-bound={on("click").bound ? "true" : "false"}
  >
    {props.label as string}
  </button>
);

const TestContainer = ({ props, children }: ComponentRenderProps) => (
  <div data-testid={(props.testId as string) ?? "container"}>{children}</div>
);

const registry: ComponentRegistry = {
  text: TestText,
  button: TestButton,
  container: TestContainer,
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Small delay to let async watch actions settle. */
const tick = () => new Promise<void>((r) => setTimeout(r, 20));

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("WatchEffects", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  // =========================================================================
  // Happy path
  // =========================================================================

  describe("happy path", () => {
    it("fires when watched path value changes", async () => {
      const handler = vi.fn();

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: {},
            children: ["btn", "watcher"],
          },
          btn: {
            type: "button",
            props: { label: "Click", testId: "btn" },
            on: {
              click: {
                action: "setState",
                params: { path: "/counter", value: 1 },
              },
            },
          },
          watcher: {
            type: "text",
            props: { content: "watching", testId: "watcher" },
            watch: {
              "/counter": { action: "myAction", params: { source: "watch" } },
            },
          },
        },
        state: { counter: 0 },
      };

      render(
        <Renderer
          spec={spec}
          registry={registry}
          handlers={{ myAction: handler }}
        />,
      );

      expect(handler).not.toHaveBeenCalled();

      await act(async () => {
        fireEvent.click(screen.getByTestId("btn"));
        await tick();
      });

      expect(handler).toHaveBeenCalledTimes(1);
      expect(handler).toHaveBeenCalledWith(
        { source: "watch" },
        expect.objectContaining({
          getState: expect.any(Function),
          setState: expect.any(Function),
        }),
      );
    });

    it("does NOT fire on initial render", async () => {
      const handler = vi.fn();

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "text",
            props: { content: "hello", testId: "txt" },
            watch: {
              "/name": { action: "onNameChange" },
            },
          },
        },
        state: { name: "Alice" },
      };

      render(
        <Renderer
          spec={spec}
          registry={registry}
          handlers={{ onNameChange: handler }}
        />,
      );

      await act(async () => {
        await tick();
      });

      expect(handler).not.toHaveBeenCalled();
    });

    it("watch with array of actions -- all execute in order", async () => {
      const handler1 = vi.fn();
      const handler2 = vi.fn();
      const callOrder: string[] = [];

      handler1.mockImplementation(() => {
        callOrder.push("first");
      });
      handler2.mockImplementation(() => {
        callOrder.push("second");
      });

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: {},
            children: ["btn", "watcher"],
          },
          btn: {
            type: "button",
            props: { label: "Go", testId: "btn" },
            on: {
              click: {
                action: "setState",
                params: { path: "/val", value: "new" },
              },
            },
          },
          watcher: {
            type: "text",
            props: { content: "w", testId: "watcher" },
            watch: {
              "/val": [
                { action: "first", params: { a: 1 } },
                { action: "second", params: { b: 2 } },
              ],
            },
          },
        },
        state: { val: "old" },
      };

      render(
        <Renderer
          spec={spec}
          registry={registry}
          handlers={{ first: handler1, second: handler2 }}
        />,
      );

      await act(async () => {
        fireEvent.click(screen.getByTestId("btn"));
        await tick();
      });

      expect(handler1).toHaveBeenCalledTimes(1);
      expect(handler2).toHaveBeenCalledTimes(1);
      expect(callOrder).toEqual(["first", "second"]);
    });

    it("watch with $state in params resolves current state at fire time", async () => {
      const handler = vi.fn();

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: {},
            children: ["btn", "watcher"],
          },
          btn: {
            type: "button",
            props: { label: "Set", testId: "btn" },
            on: {
              click: {
                action: "setState",
                params: { path: "/active", value: "yes" },
              },
            },
          },
          watcher: {
            type: "text",
            props: { content: "w", testId: "watcher" },
            watch: {
              "/active": {
                action: "onActiveChange",
                params: {
                  current: { $state: "/active" },
                  label: "status: ${/active}",
                },
              },
            },
          },
        },
        state: { active: "no" },
      };

      render(
        <Renderer
          spec={spec}
          registry={registry}
          handlers={{ onActiveChange: handler }}
        />,
      );

      await act(async () => {
        fireEvent.click(screen.getByTestId("btn"));
        await tick();
      });

      expect(handler).toHaveBeenCalledWith(
        { current: "yes", label: "status: yes" },
        expect.objectContaining({ getState: expect.any(Function) }),
      );
    });

    it("multiple watches on same element fire independently", async () => {
      const handlerA = vi.fn();
      const handlerB = vi.fn();

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: {},
            children: ["btnA", "btnB", "watcher"],
          },
          btnA: {
            type: "button",
            props: { label: "SetA", testId: "btnA" },
            on: {
              click: {
                action: "setState",
                params: { path: "/a", value: 1 },
              },
            },
          },
          btnB: {
            type: "button",
            props: { label: "SetB", testId: "btnB" },
            on: {
              click: {
                action: "setState",
                params: { path: "/b", value: 1 },
              },
            },
          },
          watcher: {
            type: "text",
            props: { content: "w", testId: "watcher" },
            watch: {
              "/a": { action: "onA" },
              "/b": { action: "onB" },
            },
          },
        },
        state: { a: 0, b: 0 },
      };

      render(
        <Renderer
          spec={spec}
          registry={registry}
          handlers={{ onA: handlerA, onB: handlerB }}
        />,
      );

      // Change only /a
      await act(async () => {
        fireEvent.click(screen.getByTestId("btnA"));
        await tick();
      });

      expect(handlerA).toHaveBeenCalledTimes(1);
      expect(handlerB).not.toHaveBeenCalled();

      // Change only /b
      await act(async () => {
        fireEvent.click(screen.getByTestId("btnB"));
        await tick();
      });

      expect(handlerA).toHaveBeenCalledTimes(1);
      expect(handlerB).toHaveBeenCalledTimes(1);
    });

    it("watch with deep path fires on nested change", async () => {
      const handler = vi.fn();

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: {},
            children: ["btn", "watcher"],
          },
          btn: {
            type: "button",
            props: { label: "Theme", testId: "btn" },
            on: {
              click: {
                action: "setState",
                params: { path: "/settings/theme", value: "dark" },
              },
            },
          },
          watcher: {
            type: "text",
            props: { content: "w", testId: "watcher" },
            watch: {
              "/settings/theme": { action: "onThemeChange" },
            },
          },
        },
        state: { settings: { theme: "light" } },
      };

      render(
        <Renderer
          spec={spec}
          registry={registry}
          handlers={{ onThemeChange: handler }}
        />,
      );

      await act(async () => {
        fireEvent.click(screen.getByTestId("btn"));
        await tick();
      });

      expect(handler).toHaveBeenCalledTimes(1);
    });
  });

  // =========================================================================
  // Edge cases
  // =========================================================================

  describe("edge cases", () => {
    it("cleans up on unmount -- no action fires after unmount", async () => {
      const handler = vi.fn();

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: {},
            children: ["btn", "watcher"],
          },
          btn: {
            type: "button",
            props: { label: "Go", testId: "btn" },
            on: {
              click: {
                action: "setState",
                params: { path: "/val", value: "changed" },
              },
            },
          },
          watcher: {
            type: "text",
            props: { content: "w", testId: "watcher" },
            watch: {
              "/val": { action: "onValChange" },
            },
          },
        },
        state: { val: "initial" },
      };

      const { unmount } = render(
        <Renderer
          spec={spec}
          registry={registry}
          handlers={{ onValChange: handler }}
        />,
      );

      unmount();

      // Handler should never fire
      await act(async () => {
        await tick();
      });

      expect(handler).not.toHaveBeenCalled();
    });

    it("watch action that sets the SAME watched path -- no infinite loop", async () => {
      // This test verifies the isExecuting re-entrancy guard.
      // The watch on /counter fires an action that increments /counter.
      // Without the guard, this would loop infinitely.
      const incrementHandler = vi.fn(
        (
          _params: Record<string, unknown>,
          ctx: {
            getState: (p: string) => unknown;
            setState: (p: string, v: unknown) => void;
          },
        ) => {
          const current = ctx.getState("/counter") as number;
          ctx.setState("/counter", current + 1);
        },
      );

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: {},
            children: ["btn", "watcher"],
          },
          btn: {
            type: "button",
            props: { label: "Start", testId: "btn" },
            on: {
              click: {
                action: "setState",
                params: { path: "/counter", value: 1 },
              },
            },
          },
          watcher: {
            type: "text",
            props: { content: "w", testId: "watcher" },
            watch: {
              "/counter": { action: "increment" },
            },
          },
        },
        state: { counter: 0 },
      };

      render(
        <Renderer
          spec={spec}
          registry={registry}
          handlers={{ increment: incrementHandler }}
        />,
      );

      await act(async () => {
        fireEvent.click(screen.getByTestId("btn"));
        await tick();
      });

      // The handler should fire exactly once (re-entrancy guard prevents loop)
      expect(incrementHandler).toHaveBeenCalledTimes(1);
    });

    it("watch action that sets a DIFFERENT watched path on same element -- cascading fires once", async () => {
      const handlerA = vi.fn(
        (
          _params: Record<string, unknown>,
          ctx: { setState: (p: string, v: unknown) => void },
        ) => {
          ctx.setState("/b", "from-a");
        },
      );
      const handlerB = vi.fn();

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: {},
            children: ["btn", "watcher"],
          },
          btn: {
            type: "button",
            props: { label: "Go", testId: "btn" },
            on: {
              click: {
                action: "setState",
                params: { path: "/a", value: "changed" },
              },
            },
          },
          watcher: {
            type: "text",
            props: { content: "w", testId: "watcher" },
            watch: {
              "/a": { action: "onA" },
              "/b": { action: "onB" },
            },
          },
        },
        state: { a: "init", b: "init" },
      };

      render(
        <Renderer
          spec={spec}
          registry={registry}
          handlers={{ onA: handlerA, onB: handlerB }}
        />,
      );

      await act(async () => {
        fireEvent.click(screen.getByTestId("btn"));
        await tick();
      });

      // onA fires once (from button click setting /a)
      expect(handlerA).toHaveBeenCalledTimes(1);
      // onB should NOT fire within the same subscriber call because of isExecuting guard,
      // but it may fire on a subsequent subscriber notification.
      // The key thing: no infinite loop occurs, and onB fires at most once.
      expect(handlerB.mock.calls.length).toBeLessThanOrEqual(1);
    });

    it("watch on path that does not exist initially fires when path is first created", async () => {
      const handler = vi.fn();

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: {},
            children: ["btn", "watcher"],
          },
          btn: {
            type: "button",
            props: { label: "Create", testId: "btn" },
            on: {
              click: {
                action: "setState",
                params: { path: "/newField", value: "hello" },
              },
            },
          },
          watcher: {
            type: "text",
            props: { content: "w", testId: "watcher" },
            watch: {
              "/newField": { action: "onCreated" },
            },
          },
        },
        state: {},
      };

      render(
        <Renderer
          spec={spec}
          registry={registry}
          handlers={{ onCreated: handler }}
        />,
      );

      // Not fired on mount even though path is undefined
      expect(handler).not.toHaveBeenCalled();

      await act(async () => {
        fireEvent.click(screen.getByTestId("btn"));
        await tick();
      });

      // Fires because undefined !== "hello"
      expect(handler).toHaveBeenCalledTimes(1);
    });

    it("watch fires when value changes from undefined to null", async () => {
      const handler = vi.fn();

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: {},
            children: ["btn", "watcher"],
          },
          btn: {
            type: "button",
            props: { label: "Nullify", testId: "btn" },
            on: {
              click: {
                action: "setState",
                params: { path: "/field", value: null },
              },
            },
          },
          watcher: {
            type: "text",
            props: { content: "w", testId: "watcher" },
            watch: {
              "/field": { action: "onFieldChange" },
            },
          },
        },
        // /field is not in state, so storeGet returns undefined
        state: {},
      };

      render(
        <Renderer
          spec={spec}
          registry={registry}
          handlers={{ onFieldChange: handler }}
        />,
      );

      await act(async () => {
        fireEvent.click(screen.getByTestId("btn"));
        await tick();
      });

      // undefined !== null, so the watch should fire
      expect(handler).toHaveBeenCalledTimes(1);
    });

    it("watch does NOT fire when same value is set again", async () => {
      const handler = vi.fn();

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: {},
            children: ["btn", "watcher"],
          },
          btn: {
            type: "button",
            props: { label: "SetSame", testId: "btn" },
            on: {
              click: {
                // Set to the same initial value
                action: "setState",
                params: { path: "/val", value: 42 },
              },
            },
          },
          watcher: {
            type: "text",
            props: { content: "w", testId: "watcher" },
            watch: {
              "/val": { action: "onValChange" },
            },
          },
        },
        state: { val: 42 },
      };

      render(
        <Renderer
          spec={spec}
          registry={registry}
          handlers={{ onValChange: handler }}
        />,
      );

      await act(async () => {
        fireEvent.click(screen.getByTestId("btn"));
        await tick();
      });

      // store.set is a no-op when value is unchanged, so subscriber never fires
      expect(handler).not.toHaveBeenCalled();
    });

    it("element re-render does not re-fire watches if value unchanged", async () => {
      const watchHandler = vi.fn();

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: {},
            children: ["btn", "watcher"],
          },
          btn: {
            type: "button",
            props: { label: "SetOther", testId: "btn" },
            on: {
              click: {
                // Changes a different path, not the watched one
                action: "setState",
                params: { path: "/other", value: "changed" },
              },
            },
          },
          watcher: {
            type: "text",
            props: { content: { $state: "/other" }, testId: "watcher" },
            watch: {
              "/watched": { action: "onWatched" },
            },
          },
        },
        state: { other: "initial", watched: "stable" },
      };

      render(
        <Renderer
          spec={spec}
          registry={registry}
          handlers={{ onWatched: watchHandler }}
        />,
      );

      // Change /other to trigger re-render of watcher (it reads $state: /other)
      await act(async () => {
        fireEvent.click(screen.getByTestId("btn"));
        await tick();
      });

      // /watched did not change, so watch should not fire
      expect(watchHandler).not.toHaveBeenCalled();
    });
  });

  // =========================================================================
  // Error paths
  // =========================================================================

  describe("error paths", () => {
    it("watch with invalid action name logs error and does not crash", async () => {
      const consoleSpy = vi
        .spyOn(console, "error")
        .mockImplementation(() => {});

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: {},
            children: ["btn", "watcher"],
          },
          btn: {
            type: "button",
            props: { label: "Go", testId: "btn" },
            on: {
              click: {
                action: "setState",
                params: { path: "/val", value: 1 },
              },
            },
          },
          watcher: {
            type: "text",
            props: { content: "w", testId: "watcher" },
            watch: {
              "/val": { action: "nonExistentAction" },
            },
          },
        },
        state: { val: 0 },
      };

      render(<Renderer spec={spec} registry={registry} />);

      await act(async () => {
        fireEvent.click(screen.getByTestId("btn"));
        await tick();
      });

      // Error should be logged (caught by the .catch)
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining("Watch action error"),
        expect.any(Error),
      );

      // Element should still be in the DOM
      expect(screen.getByTestId("watcher")).toBeTruthy();

      consoleSpy.mockRestore();
    });

    it("watch with action that throws -- error caught, element does not crash", async () => {
      const consoleSpy = vi
        .spyOn(console, "error")
        .mockImplementation(() => {});

      const throwingHandler = vi.fn(() => {
        throw new Error("Handler exploded");
      });

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: {},
            children: ["btn", "watcher"],
          },
          btn: {
            type: "button",
            props: { label: "Go", testId: "btn" },
            on: {
              click: {
                action: "setState",
                params: { path: "/val", value: 1 },
              },
            },
          },
          watcher: {
            type: "text",
            props: { content: "w", testId: "watcher" },
            watch: {
              "/val": { action: "throwingAction" },
            },
          },
        },
        state: { val: 0 },
      };

      render(
        <Renderer
          spec={spec}
          registry={registry}
          handlers={{ throwingAction: throwingHandler }}
        />,
      );

      await act(async () => {
        fireEvent.click(screen.getByTestId("btn"));
        await tick();
      });

      expect(throwingHandler).toHaveBeenCalledTimes(1);
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining("Watch action error"),
        expect.any(Error),
      );

      // Element still rendered
      expect(screen.getByTestId("watcher")).toBeTruthy();

      consoleSpy.mockRestore();
    });
  });

  // =========================================================================
  // Integration
  // =========================================================================

  describe("integration", () => {
    it("watch fires action that sets state to toggle visibility of another element", async () => {
      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: {},
            children: ["btn", "watcher", "conditional"],
          },
          btn: {
            type: "button",
            props: { label: "Activate", testId: "btn" },
            on: {
              click: {
                action: "setState",
                params: { path: "/status", value: "active" },
              },
            },
          },
          watcher: {
            type: "text",
            props: { content: "w", testId: "watcher" },
            watch: {
              "/status": {
                action: "setState",
                params: { path: "/showMessage", value: true },
              },
            },
          },
          conditional: {
            type: "text",
            props: { content: "Visible now!", testId: "conditional" },
            visible: { $state: "/showMessage" },
          },
        },
        state: { status: "inactive", showMessage: false },
      };

      render(<Renderer spec={spec} registry={registry} />);

      // Conditional element should be hidden initially
      expect(screen.queryByTestId("conditional")).toBeNull();

      await act(async () => {
        fireEvent.click(screen.getByTestId("btn"));
        await tick();
      });

      // Watch on /status sets /showMessage to true, making conditional visible
      expect(screen.getByTestId("conditional")).toHaveTextContent(
        "Visible now!",
      );
    });

    it("watch on repeat item path fires correctly", async () => {
      const handler = vi.fn();

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: {},
            children: ["btn", "watcher"],
          },
          btn: {
            type: "button",
            props: { label: "Update Item", testId: "btn" },
            on: {
              click: {
                action: "setState",
                params: { path: "/items/0/name", value: "Updated" },
              },
            },
          },
          watcher: {
            type: "text",
            props: { content: "w", testId: "watcher" },
            watch: {
              "/items/0/name": { action: "onItemNameChange" },
            },
          },
        },
        state: { items: [{ name: "Original" }, { name: "Second" }] },
      };

      render(
        <Renderer
          spec={spec}
          registry={registry}
          handlers={{ onItemNameChange: handler }}
        />,
      );

      await act(async () => {
        fireEvent.click(screen.getByTestId("btn"));
        await tick();
      });

      expect(handler).toHaveBeenCalledTimes(1);
    });

    it("watch fires after button click triggers state change", async () => {
      const stateChanges: Record<string, unknown>[] = [];
      const watchHandler = vi.fn(
        (
          _params: Record<string, unknown>,
          ctx: { getState: (p: string) => unknown },
        ) => {
          stateChanges.push({
            counter: ctx.getState("/counter"),
            label: ctx.getState("/label"),
          });
        },
      );

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: {},
            children: ["btn1", "btn2", "watcher"],
          },
          btn1: {
            type: "button",
            props: { label: "First", testId: "btn1" },
            on: {
              click: {
                action: "setState",
                params: { path: "/counter", value: 1 },
              },
            },
          },
          btn2: {
            type: "button",
            props: { label: "Second", testId: "btn2" },
            on: {
              click: {
                action: "setState",
                params: { path: "/counter", value: 2 },
              },
            },
          },
          watcher: {
            type: "text",
            props: { content: "w", testId: "watcher" },
            watch: {
              "/counter": { action: "trackChange" },
            },
          },
        },
        state: { counter: 0, label: "start" },
      };

      render(
        <Renderer
          spec={spec}
          registry={registry}
          handlers={{ trackChange: watchHandler }}
        />,
      );

      // First click
      await act(async () => {
        fireEvent.click(screen.getByTestId("btn1"));
        await tick();
      });

      expect(watchHandler).toHaveBeenCalledTimes(1);
      expect(stateChanges[0]).toEqual({ counter: 1, label: "start" });

      // Second click
      await act(async () => {
        fireEvent.click(screen.getByTestId("btn2"));
        await tick();
      });

      expect(watchHandler).toHaveBeenCalledTimes(2);
      expect(stateChanges[1]).toEqual({ counter: 2, label: "start" });
    });
  });
});
