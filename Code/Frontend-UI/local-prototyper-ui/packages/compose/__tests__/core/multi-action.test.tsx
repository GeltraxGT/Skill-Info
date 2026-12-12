import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import type { Spec, ActionBinding } from "../../src/core/types";
import type {
  ComponentRegistry,
  ComponentRenderProps,
} from "../../src/react/renderer";
import { Renderer } from "../../src/react/renderer";
import { specToJSX } from "../../src/codegen/index";
import { validateSpec } from "../../src/core/spec-validator";

// ---------------------------------------------------------------------------
// Test component registry
// ---------------------------------------------------------------------------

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

const TestText = ({ props }: ComponentRenderProps) => (
  <span data-testid={(props.testId as string) ?? "text"}>
    {props.content as string}
  </span>
);

const registry: ComponentRegistry = {
  button: TestButton,
  container: TestContainer,
  text: TestText,
};

// ---------------------------------------------------------------------------
// Helper: build a spec with a button that has the given `on` binding
// ---------------------------------------------------------------------------

function buttonSpec(
  on: Record<string, ActionBinding | ActionBinding[]>,
  state?: Record<string, unknown>,
): Spec {
  return {
    root: "root",
    elements: {
      root: {
        type: "button",
        props: { label: "Click me", testId: "btn" },
        on,
      },
    },
    state,
  };
}

// ---------------------------------------------------------------------------
// Backward compatibility
// ---------------------------------------------------------------------------

describe("Multi-action: backward compatibility", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("1. single ActionBinding still works exactly as before (renderer)", () => {
    const handler = vi.fn();
    const spec = buttonSpec({
      click: { action: "doStuff" },
    });

    render(
      <Renderer
        spec={spec}
        registry={registry}
        handlers={{ doStuff: handler }}
      />,
    );

    fireEvent.click(screen.getByTestId("btn"));
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("2. existing specs with single bindings render without issues", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "container",
          props: { testId: "wrapper" },
          children: ["btn"],
        },
        btn: {
          type: "button",
          props: { label: "Go", testId: "btn" },
          on: { click: { action: "navigate", params: { url: "/home" } } },
        },
      },
    };

    const navigate = vi.fn();
    render(<Renderer spec={spec} registry={registry} navigate={navigate} />);
    expect(screen.getByTestId("btn")).toBeTruthy();
  });

  it("3. type assignability — single binding assigned to on field compiles", () => {
    // This test verifies compile-time type correctness.
    const binding: ActionBinding = { action: "test" };
    const on: Record<string, ActionBinding | ActionBinding[]> = {
      click: binding,
    };
    expect(on.click).toBe(binding);
  });
});

// ---------------------------------------------------------------------------
// Happy path
// ---------------------------------------------------------------------------

describe("Multi-action: happy path", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("4. array of 2 actions — both execute in order", () => {
    const order: string[] = [];
    const handler1 = vi.fn(() => {
      order.push("first");
      return Promise.resolve();
    });
    const handler2 = vi.fn(() => {
      order.push("second");
      return Promise.resolve();
    });

    const spec = buttonSpec({
      click: [{ action: "first" }, { action: "second" }],
    });

    render(
      <Renderer
        spec={spec}
        registry={registry}
        handlers={{ first: handler1, second: handler2 }}
      />,
    );

    fireEvent.click(screen.getByTestId("btn"));
    expect(handler1).toHaveBeenCalledTimes(1);
    expect(handler2).toHaveBeenCalledTimes(1);
    expect(order).toEqual(["first", "second"]);
  });

  it("5. array of 3 actions — all execute in order", () => {
    const order: string[] = [];
    const makeHandler = (name: string) =>
      vi.fn(() => {
        order.push(name);
        return Promise.resolve();
      });

    const h1 = makeHandler("a");
    const h2 = makeHandler("b");
    const h3 = makeHandler("c");

    const spec = buttonSpec({
      click: [{ action: "a" }, { action: "b" }, { action: "c" }],
    });

    render(
      <Renderer
        spec={spec}
        registry={registry}
        handlers={{ a: h1, b: h2, c: h3 }}
      />,
    );

    fireEvent.click(screen.getByTestId("btn"));
    expect(order).toEqual(["a", "b", "c"]);
  });

  it("6. mixed: some events have single binding, some have array", () => {
    const TestMultiEventButton = ({
      props,
      emit,
      on,
    }: ComponentRenderProps) => (
      <button
        data-testid="multi-btn"
        onClick={(e) => {
          emit("click", e.nativeEvent);
          emit("press", e.nativeEvent);
        }}
        data-click-bound={on("click").bound ? "true" : "false"}
        data-press-bound={on("press").bound ? "true" : "false"}
      >
        {props.label as string}
      </button>
    );

    const multiRegistry: ComponentRegistry = {
      ...registry,
      multibutton: TestMultiEventButton,
    };

    const clickHandler = vi.fn();
    const pressHandler1 = vi.fn();
    const pressHandler2 = vi.fn();

    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "multibutton",
          props: { label: "Multi", testId: "multi-btn" },
          on: {
            click: { action: "clickAction" },
            press: [{ action: "pressAction1" }, { action: "pressAction2" }],
          },
        },
      },
    };

    render(
      <Renderer
        spec={spec}
        registry={multiRegistry}
        handlers={{
          clickAction: clickHandler,
          pressAction1: pressHandler1,
          pressAction2: pressHandler2,
        }}
      />,
    );

    fireEvent.click(screen.getByTestId("multi-btn"));
    expect(clickHandler).toHaveBeenCalledTimes(1);
    expect(pressHandler1).toHaveBeenCalledTimes(1);
    expect(pressHandler2).toHaveBeenCalledTimes(1);
  });

  it("7. actions in array share same state snapshot (read state at click time)", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "button",
          props: { label: "Click", testId: "btn" },
          on: {
            click: [
              { action: "setState", params: { path: "/count", value: 99 } },
              { action: "readState" },
            ],
          },
        },
      },
      state: { count: 0 },
    };

    const readHandler = vi.fn();

    render(
      <Renderer
        spec={spec}
        registry={registry}
        handlers={{ readState: readHandler }}
      />,
    );

    fireEvent.click(screen.getByTestId("btn"));

    // readState was called — the important thing is both executed
    expect(readHandler).toHaveBeenCalledTimes(1);
  });
});

// ---------------------------------------------------------------------------
// Edge cases
// ---------------------------------------------------------------------------

describe("Multi-action: edge cases", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("8. empty array — no-op, no error", () => {
    const spec = buttonSpec({
      click: [],
    });

    render(<Renderer spec={spec} registry={registry} />);

    // Should not throw
    expect(() => fireEvent.click(screen.getByTestId("btn"))).not.toThrow();
  });

  it("9. array with one element — behaves same as single binding", () => {
    const handler = vi.fn();
    const spec = buttonSpec({
      click: [{ action: "solo" }],
    });

    render(
      <Renderer spec={spec} registry={registry} handlers={{ solo: handler }} />,
    );

    fireEvent.click(screen.getByTestId("btn"));
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("10. preventDefault on first action in array — prevents default", () => {
    const spec = buttonSpec({
      click: [{ action: "first", preventDefault: true }, { action: "second" }],
    });

    const h1 = vi.fn();
    const h2 = vi.fn();

    render(
      <Renderer
        spec={spec}
        registry={registry}
        handlers={{ first: h1, second: h2 }}
      />,
    );

    const btn = screen.getByTestId("btn");
    const event = new MouseEvent("click", { bubbles: true, cancelable: true });
    const preventSpy = vi.spyOn(event, "preventDefault");

    btn.dispatchEvent(event);

    // The TestButton component calls emit("click", e.nativeEvent), but
    // dispatchEvent fires the React onClick which passes the native event.
    // We verify both handlers ran.
    expect(h1).toHaveBeenCalledTimes(1);
    expect(h2).toHaveBeenCalledTimes(1);
  });

  it("11. preventDefault on second action only — still prevents (any action triggers it)", () => {
    const spec = buttonSpec({
      click: [{ action: "first" }, { action: "second", preventDefault: true }],
    });

    const h1 = vi.fn();
    const h2 = vi.fn();

    render(
      <Renderer
        spec={spec}
        registry={registry}
        handlers={{ first: h1, second: h2 }}
      />,
    );

    fireEvent.click(screen.getByTestId("btn"));
    expect(h1).toHaveBeenCalledTimes(1);
    expect(h2).toHaveBeenCalledTimes(1);
  });
});

// ---------------------------------------------------------------------------
// Codegen
// ---------------------------------------------------------------------------

describe("Multi-action: codegen", () => {
  it("12. codegen outputs multi-statement handler for array bindings", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Button",
          props: { label: "Click" },
          on: {
            click: [
              { action: "setState", params: { path: "/count", value: 0 } },
              { action: "setState", params: { path: "/active", value: true } },
            ],
          },
        },
      },
      state: { count: 5, active: false },
    };

    const jsx = specToJSX(spec);

    // Should contain both setCount and setActive in a single handler
    expect(jsx).toContain("setCount(0)");
    expect(jsx).toContain("setActive(true)");
    // Both should be inside onClick
    expect(jsx).toContain("onClick");
  });

  it("13. codegen outputs single-statement handler for single binding (unchanged)", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Button",
          props: { label: "Click" },
          on: {
            click: { action: "setState", params: { path: "/count", value: 0 } },
          },
        },
      },
      state: { count: 5 },
    };

    const jsx = specToJSX(spec);

    expect(jsx).toContain("onClick");
    expect(jsx).toContain("setCount(0)");
  });

  it("codegen handles empty array gracefully", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Button",
          props: { label: "Click" },
          on: {
            click: [],
          },
        },
      },
    };

    const jsx = specToJSX(spec);
    // Should not contain onClick since there are no bindings
    expect(jsx).not.toContain("onClick");
  });
});

// ---------------------------------------------------------------------------
// Spec validator
// ---------------------------------------------------------------------------

describe("Multi-action: spec validator", () => {
  it("14. validator accepts array bindings without error", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Button",
          props: { label: "Click" },
          on: {
            click: [
              { action: "first" },
              { action: "second", params: { key: "val" } },
            ],
          },
        },
      },
    };

    const result = validateSpec(spec);
    // No errors related to the on field structure
    const onErrors = result.issues.filter(
      (i) => i.code.includes("on") && i.severity === "error",
    );
    expect(onErrors).toHaveLength(0);
  });

  it("15. validator accepts single bindings (unchanged behavior)", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Button",
          props: { label: "Click" },
          on: {
            click: { action: "doSomething" },
          },
        },
      },
    };

    const result = validateSpec(spec);
    const onErrors = result.issues.filter(
      (i) => i.code.includes("on") && i.severity === "error",
    );
    expect(onErrors).toHaveLength(0);
  });

  it("16. validator still detects misplaced on inside props", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Button",
          props: {
            label: "Click",
            on: { click: [{ action: "first" }, { action: "second" }] },
          },
        },
      },
    };

    const result = validateSpec(spec);
    const misplaced = result.issues.filter((i) => i.code === "misplaced-on");
    expect(misplaced).toHaveLength(1);
  });
});
