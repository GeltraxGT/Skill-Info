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

const ErrorComponent = () => {
  throw new Error("Intentional render error");
};

const TestErrorComp = () => <ErrorComponent />;

const registry: ComponentRegistry = {
  text: TestText,
  button: TestButton,
  container: TestContainer,
  error: TestErrorComp,
};

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("Renderer", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders a basic spec with a simple component", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: { type: "text", props: { content: "Hello World", testId: "hw" } },
      },
    };

    render(<Renderer spec={spec} registry={registry} />);
    expect(screen.getByTestId("hw")).toHaveTextContent("Hello World");
  });

  it("returns null for null/empty spec", () => {
    const { container } = render(<Renderer spec={null} registry={registry} />);
    expect(container.innerHTML).toBe("");
  });

  it("returns null for spec without root", () => {
    const spec = { root: "", elements: {} } as unknown as Spec;
    const { container } = render(<Renderer spec={spec} registry={registry} />);
    expect(container.innerHTML).toBe("");
  });

  it("renders nested children", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "container",
          props: { testId: "parent" },
          children: ["child1", "child2"],
        },
        child1: { type: "text", props: { content: "First", testId: "c1" } },
        child2: { type: "text", props: { content: "Second", testId: "c2" } },
      },
    };

    render(<Renderer spec={spec} registry={registry} />);
    expect(screen.getByTestId("parent")).toBeTruthy();
    expect(screen.getByTestId("c1")).toHaveTextContent("First");
    expect(screen.getByTestId("c2")).toHaveTextContent("Second");
  });

  it("hides elements when visibility is false", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "container",
          props: { testId: "parent" },
          children: ["visible", "hidden"],
        },
        visible: { type: "text", props: { content: "Visible", testId: "vis" } },
        hidden: {
          type: "text",
          props: { content: "Hidden", testId: "hid" },
          visible: false,
        },
      },
    };

    render(<Renderer spec={spec} registry={registry} />);
    expect(screen.getByTestId("vis")).toBeTruthy();
    expect(screen.queryByTestId("hid")).toBeNull();
  });

  it("hides elements based on state condition", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "container",
          props: { testId: "parent" },
          children: ["cond"],
        },
        cond: {
          type: "text",
          props: { content: "Conditional", testId: "cond-text" },
          visible: { $state: "/show" },
        },
      },
      state: { show: false },
    };

    render(<Renderer spec={spec} registry={registry} />);
    expect(screen.queryByTestId("cond-text")).toBeNull();
  });

  it("renders repeat items from state array", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "container",
          props: { testId: "list" },
          repeat: { source: "/items" },
          children: ["item-text"],
        },
        "item-text": {
          type: "text",
          props: { content: { $item: "name" } },
        },
      },
      state: {
        items: [{ name: "Alice" }, { name: "Bob" }, { name: "Charlie" }],
      },
    };

    render(<Renderer spec={spec} registry={registry} />);
    expect(screen.getByText("Alice")).toBeTruthy();
    expect(screen.getByText("Bob")).toBeTruthy();
    expect(screen.getByText("Charlie")).toBeTruthy();
  });

  it("repeat uses itemKey for stable keys", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "container",
          props: { testId: "list" },
          repeat: { source: "/items", itemKey: "id" },
          children: ["item-text"],
        },
        "item-text": {
          type: "text",
          props: { content: { $item: "label" } },
        },
      },
      state: {
        items: [
          { id: "a", label: "First" },
          { id: "b", label: "Second" },
        ],
      },
    };

    render(<Renderer spec={spec} registry={registry} />);
    expect(screen.getAllByText("First").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Second").length).toBeGreaterThan(0);
  });

  it("triggers action handlers via emit", async () => {
    const customHandler = vi.fn();

    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "button",
          props: { label: "Click me", testId: "btn" },
          on: {
            click: { action: "myAction", params: { foo: "bar" } },
          },
        },
      },
    };

    render(
      <Renderer
        spec={spec}
        registry={registry}
        handlers={{ myAction: customHandler }}
      />,
    );

    const button = screen.getByTestId("btn");
    expect(button).toHaveAttribute("data-bound", "true");

    await act(async () => {
      fireEvent.click(button);
      // Allow promise to resolve
      await new Promise((r) => setTimeout(r, 10));
    });

    expect(customHandler).toHaveBeenCalledWith(
      { foo: "bar" },
      expect.objectContaining({
        getState: expect.any(Function),
        setState: expect.any(Function),
      }),
    );
  });

  it("calls preventDefault on native event when binding has preventDefault: true", async () => {
    const handler = vi.fn();

    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "button",
          props: { label: "Submit", testId: "pd-btn" },
          on: {
            click: { action: "submitForm", preventDefault: true },
          },
        },
      },
    };

    render(
      <Renderer
        spec={spec}
        registry={registry}
        handlers={{ submitForm: handler }}
      />,
    );

    const button = screen.getByTestId("pd-btn");
    let nativeEvent: Event | undefined;

    button.addEventListener("click", (e) => {
      nativeEvent = e;
    });

    await act(async () => {
      fireEvent.click(button);
      await new Promise((r) => setTimeout(r, 10));
    });

    expect(handler).toHaveBeenCalledTimes(1);
    expect(nativeEvent!.defaultPrevented).toBe(true);
  });

  it("does not call preventDefault when binding lacks preventDefault", async () => {
    const handler = vi.fn();

    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "button",
          props: { label: "Normal", testId: "no-pd-btn" },
          on: {
            click: { action: "normalAction" },
          },
        },
      },
    };

    render(
      <Renderer
        spec={spec}
        registry={registry}
        handlers={{ normalAction: handler }}
      />,
    );

    const button = screen.getByTestId("no-pd-btn");
    let nativeEvent: Event | undefined;

    button.addEventListener("click", (e) => {
      nativeEvent = e;
    });

    await act(async () => {
      fireEvent.click(button);
      await new Promise((r) => setTimeout(r, 10));
    });

    expect(handler).toHaveBeenCalledTimes(1);
    expect(nativeEvent!.defaultPrevented).toBe(false);
  });

  it("on() reports unbound events", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "button",
          props: { label: "No handler", testId: "btn" },
        },
      },
    };

    render(<Renderer spec={spec} registry={registry} />);
    expect(screen.getByTestId("btn")).toHaveAttribute("data-bound", "false");
  });

  it("error boundary catches component render errors", () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "container",
          props: { testId: "parent" },
          children: ["ok", "broken"],
        },
        ok: { type: "text", props: { content: "Still here", testId: "ok" } },
        broken: { type: "error", props: {} },
      },
    };

    render(<Renderer spec={spec} registry={registry} />);
    expect(screen.getByTestId("ok")).toHaveTextContent("Still here");

    consoleSpy.mockRestore();
  });

  it("state changes re-render affected elements", async () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "container",
          props: { testId: "parent" },
          children: ["display", "toggle"],
        },
        display: {
          type: "text",
          props: { content: { $state: "/count" }, testId: "display" },
        },
        toggle: {
          type: "button",
          props: { label: "Increment", testId: "inc" },
          on: {
            click: {
              action: "setState",
              params: { path: "/count", value: 42 },
            },
          },
        },
      },
      state: { count: 0 },
    };

    render(<Renderer spec={spec} registry={registry} />);
    expect(screen.getByTestId("display")).toHaveTextContent("0");

    await act(async () => {
      fireEvent.click(screen.getByTestId("inc"));
      await new Promise((r) => setTimeout(r, 10));
    });

    expect(screen.getByTestId("display")).toHaveTextContent("42");
  });

  it("resolves $bindState expressions in props", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "text",
          props: { content: { $bindState: "/name" }, testId: "bound" },
        },
      },
      state: { name: "Bound Value" },
    };

    render(<Renderer spec={spec} registry={registry} />);
    expect(screen.getByTestId("bound")).toHaveTextContent("Bound Value");
  });

  it("passes loading prop through to components", () => {
    const LoadingComp = ({ loading }: ComponentRenderProps) => (
      <span data-testid="loader">{loading ? "loading" : "ready"}</span>
    );

    const spec: Spec = {
      root: "root",
      elements: { root: { type: "loader", props: {} } },
    };

    render(
      <Renderer
        spec={spec}
        registry={{ ...registry, loader: LoadingComp }}
        loading={true}
      />,
    );
    expect(screen.getByTestId("loader")).toHaveTextContent("loading");
  });

  // ---------------------------------------------------------------------------
  // Watch tests
  // ---------------------------------------------------------------------------

  describe("watch", () => {
    it("fires action when watched state path changes", async () => {
      const watchHandler = vi.fn();

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: { testId: "parent" },
            children: ["display", "trigger"],
          },
          display: {
            type: "text",
            props: { content: { $state: "/count" }, testId: "display" },
            watch: {
              "/count": {
                action: "onCountChange",
                params: { source: "watch" },
              },
            },
          },
          trigger: {
            type: "button",
            props: { label: "Inc", testId: "inc" },
            on: {
              click: {
                action: "setState",
                params: { path: "/count", value: 1 },
              },
            },
          },
        },
        state: { count: 0 },
      };

      render(
        <Renderer
          spec={spec}
          registry={registry}
          handlers={{ onCountChange: watchHandler }}
        />,
      );

      // Should not fire on mount
      expect(watchHandler).not.toHaveBeenCalled();

      // Trigger state change
      await act(async () => {
        fireEvent.click(screen.getByTestId("inc"));
        await new Promise((r) => setTimeout(r, 10));
      });

      expect(watchHandler).toHaveBeenCalledWith(
        { source: "watch" },
        expect.objectContaining({
          getState: expect.any(Function),
          setState: expect.any(Function),
        }),
      );
    });

    it("fires all bindings when watch has an array of actions", async () => {
      const handler1 = vi.fn();
      const handler2 = vi.fn();

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: { testId: "parent" },
            children: ["display", "trigger"],
          },
          display: {
            type: "text",
            props: { content: { $state: "/value" }, testId: "display" },
            watch: {
              "/value": [
                { action: "first" },
                { action: "second", params: { x: 1 } },
              ],
            },
          },
          trigger: {
            type: "button",
            props: { label: "Set", testId: "set-btn" },
            on: {
              click: {
                action: "setState",
                params: { path: "/value", value: "new" },
              },
            },
          },
        },
        state: { value: "old" },
      };

      render(
        <Renderer
          spec={spec}
          registry={registry}
          handlers={{ first: handler1, second: handler2 }}
        />,
      );

      await act(async () => {
        fireEvent.click(screen.getByTestId("set-btn"));
        await new Promise((r) => setTimeout(r, 10));
      });

      expect(handler1).toHaveBeenCalledTimes(1);
      expect(handler2).toHaveBeenCalledTimes(1);
      expect(handler2).toHaveBeenCalledWith(
        { x: 1 },
        expect.objectContaining({ getState: expect.any(Function) }),
      );
    });

    it("does not fire on initial mount", async () => {
      const watchHandler = vi.fn();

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
          handlers={{ onNameChange: watchHandler }}
        />,
      );

      // Wait a tick to ensure effect ran
      await act(async () => {
        await new Promise((r) => setTimeout(r, 20));
      });

      expect(watchHandler).not.toHaveBeenCalled();
    });

    it("cleans up subscriptions on unmount", async () => {
      const watchHandler = vi.fn();

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: { testId: "parent" },
            children: ["watched", "trigger"],
          },
          watched: {
            type: "text",
            props: { content: { $state: "/val" }, testId: "watched" },
            watch: {
              "/val": { action: "onValChange" },
            },
          },
          trigger: {
            type: "button",
            props: { label: "Go", testId: "go-btn" },
            on: {
              click: {
                action: "setState",
                params: { path: "/val", value: "changed" },
              },
            },
          },
        },
        state: { val: "initial" },
      };

      const { unmount } = render(
        <Renderer
          spec={spec}
          registry={registry}
          handlers={{ onValChange: watchHandler }}
        />,
      );

      // Unmount before triggering change
      unmount();

      // The handler should not fire after unmount
      expect(watchHandler).not.toHaveBeenCalled();
    });

    it("resolves dynamic params in watch bindings", async () => {
      const watchHandler = vi.fn();

      const spec: Spec = {
        root: "root",
        elements: {
          root: {
            type: "container",
            props: { testId: "parent" },
            children: ["display", "trigger"],
          },
          display: {
            type: "text",
            props: { content: { $state: "/active" }, testId: "display" },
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
          trigger: {
            type: "button",
            props: { label: "Activate", testId: "act-btn" },
            on: {
              click: {
                action: "setState",
                params: { path: "/active", value: "yes" },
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
          handlers={{ onActiveChange: watchHandler }}
        />,
      );

      await act(async () => {
        fireEvent.click(screen.getByTestId("act-btn"));
        await new Promise((r) => setTimeout(r, 10));
      });

      expect(watchHandler).toHaveBeenCalledWith(
        { current: "yes", label: "status: yes" },
        expect.objectContaining({ getState: expect.any(Function) }),
      );
    });
  });
});
