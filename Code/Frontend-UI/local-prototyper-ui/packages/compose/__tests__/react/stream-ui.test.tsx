import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  render,
  screen,
  act,
  waitFor,
  fireEvent,
} from "@testing-library/react";
import type { Spec } from "../../src/core/types";
import type { ComponentRenderProps } from "../../src/react/renderer";
import { StreamUI, StreamUIChat } from "../../src/react/compose";

// ---------------------------------------------------------------------------
// Test component registry
// ---------------------------------------------------------------------------

const TestText = ({ props }: ComponentRenderProps) => (
  <span data-testid={(props.testId as string) ?? "text"}>
    {props.content as string}
  </span>
);

const TestButton = ({ props, emit }: ComponentRenderProps) => (
  <button
    data-testid={(props.testId as string) ?? "button"}
    onClick={(e) => emit("click", e.nativeEvent)}
  >
    {props.label as string}
  </button>
);

const TestContainer = ({ props, children }: ComponentRenderProps) => (
  <div data-testid={(props.testId as string) ?? "container"}>{children}</div>
);

const testRegistry = {
  Text: TestText,
  Button: TestButton,
  Container: TestContainer,
};

// ---------------------------------------------------------------------------
// Test fixtures
// ---------------------------------------------------------------------------

const validSpec: Spec = {
  root: "root",
  elements: {
    root: {
      type: "Container",
      props: { testId: "root-container" },
      children: ["child-1"],
    },
    "child-1": {
      type: "Text",
      props: { content: "Hello World", testId: "hello-text" },
    },
  },
};

const specWithState: Spec = {
  root: "root",
  elements: {
    root: {
      type: "Container",
      props: { testId: "root" },
      children: ["btn"],
    },
    btn: {
      type: "Button",
      props: { label: "Click me", testId: "state-btn" },
      on: {
        click: {
          action: "setState",
          params: { path: "/clicked", value: true },
        },
      },
    },
  },
  state: { clicked: false },
};

// ---------------------------------------------------------------------------
// Helper: mock fetch for streaming tests
// ---------------------------------------------------------------------------

function createMockStreamResponse(jsonlLines: string[]): Response {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      for (const line of jsonlLines) {
        controller.enqueue(encoder.encode(line + "\n"));
      }
      controller.close();
    },
  });
  return new Response(stream, {
    status: 200,
    headers: { "content-type": "application/x-ndjson" },
  });
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("StreamUI", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  // =========================================================================
  // Happy path — static mode
  // =========================================================================

  it("renders a spec in static mode", () => {
    render(<StreamUI spec={validSpec} components={testRegistry} />);
    expect(screen.getByTestId("hello-text")).toHaveTextContent("Hello World");
  });

  it("renders nothing when spec is null", () => {
    const { container } = render(
      <StreamUI spec={null} components={testRegistry} />,
    );
    // Wrapper div exists but no rendered content inside
    expect(container.querySelector("[data-slot='compose']")).toBeTruthy();
  });

  it("renders custom components from the components prop", () => {
    const CustomComp = ({ props }: ComponentRenderProps) => (
      <div data-testid="custom">{props.value as string}</div>
    );
    const spec: Spec = {
      root: "r",
      elements: { r: { type: "MyCustom", props: { value: "works!" } } },
    };
    render(<StreamUI spec={spec} components={{ MyCustom: CustomComp }} />);
    expect(screen.getByTestId("custom")).toHaveTextContent("works!");
  });

  it("merges custom actions with built-in actions", () => {
    const customHandler = vi.fn();
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Button",
          props: { label: "Go", testId: "action-btn" },
          on: { click: { action: "myAction", params: { foo: "bar" } } },
        },
      },
    };
    render(
      <StreamUI
        spec={spec}
        components={testRegistry}
        actions={{ myAction: customHandler }}
      />,
    );
    // Click the button
    act(() => {
      screen.getByTestId("action-btn").click();
    });
    expect(customHandler).toHaveBeenCalledWith(
      { foo: "bar" },
      expect.objectContaining({ getState: expect.any(Function) }),
    );
  });

  it("applies className to the wrapper", () => {
    const { container } = render(
      <StreamUI
        spec={validSpec}
        components={testRegistry}
        className="my-class"
      />,
    );
    const wrapper = container.querySelector("[data-slot='compose']");
    expect(wrapper?.className).toContain("my-class");
  });

  it("fires onStateChange when state changes", async () => {
    const onStateChange = vi.fn();
    render(
      <StreamUI
        spec={specWithState}
        components={testRegistry}
        onStateChange={onStateChange}
      />,
    );
    act(() => {
      screen.getByTestId("state-btn").click();
    });
    await waitFor(() => {
      expect(onStateChange).toHaveBeenCalled();
      const lastCall =
        onStateChange.mock.calls[onStateChange.mock.calls.length - 1];
      expect(lastCall[0]).toEqual({ clicked: true });
    });
  });

  it("uses window.confirm as default confirm handler", async () => {
    const confirmSpy = vi.spyOn(window, "confirm").mockReturnValue(true);
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Button",
          props: { label: "Delete", testId: "confirm-btn" },
          on: {
            click: {
              action: "setState",
              params: { path: "/deleted", value: true },
              confirm: { title: "Are you sure?" },
            },
          },
        },
      },
      state: { deleted: false },
    };
    render(<StreamUI spec={spec} components={testRegistry} />);
    act(() => {
      screen.getByTestId("confirm-btn").click();
    });
    await waitFor(() => {
      expect(confirmSpy).toHaveBeenCalledWith("Are you sure?");
    });
  });

  // =========================================================================
  // Error handling
  // =========================================================================

  it("does not crash with unknown component type (error boundary catches)", () => {
    const onError = vi.fn();
    const spec: Spec = {
      root: "root",
      elements: {
        root: { type: "UnknownWidget", props: { foo: "bar" } },
      },
    };
    // Should not throw — unknown types return null in ElementRenderer
    const { container } = render(
      <StreamUI spec={spec} components={testRegistry} onError={onError} />,
    );
    expect(container.querySelector("[data-slot='compose']")).toBeTruthy();
  });

  // =========================================================================
  // Streaming mode
  // =========================================================================

  it("shows loading skeleton when endpoint is set and streaming", async () => {
    // Mock fetch to never resolve (simulates ongoing streaming)
    vi.stubGlobal("fetch", vi.fn().mockReturnValue(new Promise(() => {})));

    const { container } = render(
      <StreamUI
        endpoint="/api/test"
        components={testRegistry}
        prompt="hello"
      />,
    );

    await waitFor(() => {
      expect(container.querySelector(".animate-pulse")).toBeTruthy();
    });

    vi.unstubAllGlobals();
  });

  it("renders spec after streaming completes", async () => {
    const jsonlLines = [
      JSON.stringify({ op: "add", path: "/root", value: "main" }),
      JSON.stringify({
        op: "add",
        path: "/elements/main",
        value: {
          type: "Text",
          props: { content: "Streamed!", testId: "streamed" },
        },
      }),
    ];

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(createMockStreamResponse(jsonlLines)),
    );

    render(
      <StreamUI endpoint="/api/test" components={testRegistry} prompt="test" />,
    );

    await waitFor(() => {
      expect(screen.getByTestId("streamed")).toHaveTextContent("Streamed!");
    });

    vi.unstubAllGlobals();
  });

  // =========================================================================
  // Type safety
  // =========================================================================

  it("accepts either spec or endpoint (both optional)", () => {
    // Just spec
    const { unmount: u1 } = render(
      <StreamUI spec={validSpec} components={testRegistry} />,
    );
    u1();

    // Just endpoint (no prompt — won't stream)
    vi.stubGlobal("fetch", vi.fn().mockReturnValue(new Promise(() => {})));
    const { unmount: u2 } = render(
      <StreamUI endpoint="/api/test" components={testRegistry} />,
    );
    u2();
    vi.unstubAllGlobals();

    // Neither — renders nothing
    const { container } = render(<StreamUI components={testRegistry} />);
    expect(container.querySelector("[data-slot='compose']")).toBeTruthy();
  });

  // =========================================================================
  // Dev warnings
  // =========================================================================

  it("warns in dev mode when both spec and endpoint are provided", () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    render(
      <StreamUI
        spec={validSpec}
        endpoint="/api/test"
        components={testRegistry}
      />,
    );
    expect(warnSpy).toHaveBeenCalledWith(
      expect.stringContaining('received both "spec" and "endpoint"'),
    );
  });

  // =========================================================================
  // data-slot
  // =========================================================================

  it("has data-slot='compose' on the wrapper", () => {
    const { container } = render(
      <StreamUI spec={validSpec} components={testRegistry} />,
    );
    expect(container.querySelector("[data-slot='compose']")).toBeTruthy();
  });
});

// =============================================================================
// StreamUIChat
// =============================================================================

describe("StreamUIChat", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    // Mock scrollIntoView (not available in jsdom)
    Element.prototype.scrollIntoView = vi.fn();
    // Mock fetch to never resolve by default (prevents actual network calls)
    vi.stubGlobal("fetch", vi.fn().mockReturnValue(new Promise(() => {})));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders chat input and send button", () => {
    render(<StreamUIChat endpoint="/api/test" />);
    expect(screen.getByRole("textbox")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Send" })).toBeTruthy();
  });

  it("uses custom placeholder", () => {
    render(
      <StreamUIChat endpoint="/api/test" placeholder="Ask me anything..." />,
    );
    const input = screen.getByRole("textbox") as HTMLInputElement;
    expect(input.placeholder).toBe("Ask me anything...");
  });

  it("has data-slot='compose-chat' on wrapper", () => {
    const { container } = render(<StreamUIChat endpoint="/api/test" />);
    expect(container.querySelector("[data-slot='compose-chat']")).toBeTruthy();
  });

  it("applies className to wrapper", () => {
    const { container } = render(
      <StreamUIChat endpoint="/api/test" className="my-chat" />,
    );
    const wrapper = container.querySelector("[data-slot='compose-chat']");
    expect(wrapper?.className).toContain("my-chat");
  });

  it("disables input and send button while streaming", async () => {
    // Mock fetch that returns an ongoing stream (never closes)
    vi.stubGlobal(
      "fetch",
      vi.fn().mockReturnValue(
        new Promise<Response>((resolve) => {
          const stream = new ReadableStream({
            start() {
              /* never close */
            },
          });
          resolve(
            new Response(stream, {
              status: 200,
              headers: { "content-type": "application/x-ndjson" },
            }),
          );
        }),
      ),
    );

    render(<StreamUIChat endpoint="/api/test" />);

    const input = screen.getByRole("textbox") as HTMLInputElement;
    const sendBtn = screen.getByRole("button", { name: "Send" });

    // Type a prompt and submit
    fireEvent.change(input, { target: { value: "Build a form" } });
    fireEvent.submit(input.closest("form")!);

    // After submitting, input and button should be disabled while streaming
    await waitFor(() => {
      expect(input.disabled).toBe(true);
      expect(sendBtn).toBeDisabled();
    });
  });
});
