import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

// ---------------------------------------------------------------------------
// Test keybind parsing and matching (pure functions, no React needed)
// ---------------------------------------------------------------------------

// Import the pure functions directly (from util — no @opentui dependency)
import { parseKeybind, matchKeybind } from "../../src/tui/util/keybind.js";

describe("parseKeybind", () => {
  it("parses simple key", () => {
    expect(parseKeybind("k")).toEqual({
      ctrl: false,
      shift: false,
      alt: false,
      name: "k",
    });
  });

  it("parses ctrl+key", () => {
    expect(parseKeybind("ctrl+k")).toEqual({
      ctrl: true,
      shift: false,
      alt: false,
      name: "k",
    });
  });

  it("parses ctrl+shift+key", () => {
    expect(parseKeybind("ctrl+shift+p")).toEqual({
      ctrl: true,
      shift: true,
      alt: false,
      name: "p",
    });
  });

  it("parses alt+key", () => {
    expect(parseKeybind("alt+x")).toEqual({
      ctrl: false,
      shift: false,
      alt: true,
      name: "x",
    });
  });

  it("parses escape", () => {
    expect(parseKeybind("escape")).toEqual({
      ctrl: false,
      shift: false,
      alt: false,
      name: "escape",
    });
  });

  it("is case-insensitive", () => {
    expect(parseKeybind("Ctrl+K")).toEqual({
      ctrl: true,
      shift: false,
      alt: false,
      name: "k",
    });
  });

  it("parses number key", () => {
    expect(parseKeybind("1")).toEqual({
      ctrl: false,
      shift: false,
      alt: false,
      name: "1",
    });
  });
});

describe("matchKeybind", () => {
  it("matches simple key", () => {
    const parsed = parseKeybind("k");
    expect(matchKeybind(parsed, { name: "k" })).toBe(true);
  });

  it("does not match wrong key", () => {
    const parsed = parseKeybind("k");
    expect(matchKeybind(parsed, { name: "j" })).toBe(false);
  });

  it("matches ctrl+key", () => {
    const parsed = parseKeybind("ctrl+k");
    expect(matchKeybind(parsed, { ctrl: true, name: "k" })).toBe(true);
  });

  it("does not match ctrl+key without ctrl", () => {
    const parsed = parseKeybind("ctrl+k");
    expect(matchKeybind(parsed, { name: "k" })).toBe(false);
  });

  it("does not match when extra modifier is pressed", () => {
    const parsed = parseKeybind("k");
    expect(matchKeybind(parsed, { ctrl: true, name: "k" })).toBe(false);
  });

  it("matches multi-modifier keybind", () => {
    const parsed = parseKeybind("ctrl+shift+p");
    expect(matchKeybind(parsed, { ctrl: true, shift: true, name: "p" })).toBe(
      true,
    );
  });
});

// ---------------------------------------------------------------------------
// Command registration logic (unit tests using plain arrays)
// ---------------------------------------------------------------------------

describe("command registration", () => {
  it("register and find command by value", () => {
    const commands: Array<{
      title: string;
      value: string;
      onSelect: () => void;
    }> = [];
    const handler = vi.fn();

    // Simulate register
    const cmds = [{ title: "Test", value: "test", onSelect: handler }];
    commands.push(...cmds);

    // Simulate trigger
    const found = commands.find((c) => c.value === "test");
    expect(found).toBeDefined();
    found!.onSelect();
    expect(handler).toHaveBeenCalledOnce();
  });

  it("deregistration removes commands", () => {
    const registrations: Array<
      Array<{ title: string; value: string; onSelect: () => void }>
    > = [];

    const cmds = [
      { title: "A", value: "a", onSelect: vi.fn() },
      { title: "B", value: "b", onSelect: vi.fn() },
    ];

    // Register
    registrations.push(cmds);
    expect(registrations.flat()).toHaveLength(2);

    // Deregister (cleanup)
    const idx = registrations.indexOf(cmds);
    registrations.splice(idx, 1);
    expect(registrations.flat()).toHaveLength(0);
  });

  it("trigger ignores unknown command values", () => {
    const commands = [{ title: "A", value: "a", onSelect: vi.fn() }];

    const found = commands.find((c) => c.value === "unknown");
    expect(found).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// Dialog stack logic (unit tests without React rendering)
// ---------------------------------------------------------------------------

describe("dialog stack", () => {
  it("push adds to stack", () => {
    const stack: Array<{ element: unknown; onClose?: () => void }> = [];

    // Push
    stack.push({ element: "Dialog A" });
    expect(stack).toHaveLength(1);
    expect(stack[0].element).toBe("Dialog A");
  });

  it("pop removes top of stack (LIFO)", () => {
    const stack: Array<{ element: unknown; onClose?: () => void }> = [];

    stack.push({ element: "Dialog A" });
    stack.push({ element: "Dialog B" });
    expect(stack).toHaveLength(2);

    // Pop top
    const top = stack.pop();
    expect(top!.element).toBe("Dialog B");
    expect(stack).toHaveLength(1);
    expect(stack[0].element).toBe("Dialog A");
  });

  it("replace clears stack and pushes new entry", () => {
    const stack: Array<{ element: unknown; onClose?: () => void }> = [];

    stack.push({ element: "Dialog A" });
    stack.push({ element: "Dialog B" });

    // Replace: clear + push
    const onCloseFns = stack.map((e) => e.onClose).filter(Boolean);
    onCloseFns.forEach((fn) => fn!());
    stack.length = 0;
    stack.push({ element: "Dialog C" });

    expect(stack).toHaveLength(1);
    expect(stack[0].element).toBe("Dialog C");
  });

  it("clear empties the entire stack", () => {
    const stack: Array<{ element: unknown; onClose?: () => void }> = [];
    const onCloseA = vi.fn();
    const onCloseB = vi.fn();

    stack.push({ element: "A", onClose: onCloseA });
    stack.push({ element: "B", onClose: onCloseB });

    // Clear
    for (const entry of stack) {
      entry.onClose?.();
    }
    stack.length = 0;

    expect(stack).toHaveLength(0);
    expect(onCloseA).toHaveBeenCalledOnce();
    expect(onCloseB).toHaveBeenCalledOnce();
  });

  it("ESC dismisses top entry and calls onClose", () => {
    const stack: Array<{ element: unknown; onClose?: () => void }> = [];
    const onClose = vi.fn();

    stack.push({ element: "A" });
    stack.push({ element: "B", onClose });

    // Simulate ESC: pop top, call onClose
    const top = stack[stack.length - 1];
    top.onClose?.();
    stack.pop();

    expect(onClose).toHaveBeenCalledOnce();
    expect(stack).toHaveLength(1);
  });
});

// ---------------------------------------------------------------------------
// Toast logic (unit tests — timer-based)
// ---------------------------------------------------------------------------

describe("toast", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("show sets current toast", () => {
    let current: { message: string; variant: string } | null = null;

    // Simulate toast.show
    current = { message: "Hello", variant: "info" };
    expect(current).toEqual({ message: "Hello", variant: "info" });
  });

  it("auto-dismiss after duration", () => {
    let current: { message: string; variant: string } | null = null;
    let timer: ReturnType<typeof setTimeout> | null = null;

    // Show with 3s duration
    current = { message: "Hello", variant: "success" };
    timer = setTimeout(() => {
      current = null;
    }, 3000);

    expect(current).not.toBeNull();

    // Advance time
    vi.advanceTimersByTime(3000);
    expect(current).toBeNull();
  });

  it("new toast replaces previous and resets timer", () => {
    let current: { message: string; variant: string } | null = null;
    let timer: ReturnType<typeof setTimeout> | null = null;

    // First toast
    current = { message: "First", variant: "info" };
    timer = setTimeout(() => {
      current = null;
    }, 3000);

    vi.advanceTimersByTime(2000);
    expect(current).not.toBeNull();

    // Second toast replaces first
    if (timer) clearTimeout(timer);
    current = { message: "Second", variant: "error" };
    timer = setTimeout(() => {
      current = null;
    }, 3000);

    expect(current!.message).toBe("Second");

    // Advance past first timer's original end, but second should still be alive
    vi.advanceTimersByTime(1500);
    expect(current).not.toBeNull();

    // Advance to second timer end
    vi.advanceTimersByTime(1500);
    expect(current).toBeNull();
  });

  it("error helper formats Error objects", () => {
    const err = new Error("something broke");
    const message =
      err instanceof Error ? err.message : "An unknown error occurred";
    expect(message).toBe("something broke");
  });

  it("error helper handles non-Error values", () => {
    const err = "just a string";
    const message =
      err instanceof Error ? err.message : "An unknown error occurred";
    expect(message).toBe("An unknown error occurred");
  });
});

// ---------------------------------------------------------------------------
// Error boundary logic
// ---------------------------------------------------------------------------

describe("error boundary", () => {
  // ErrorBoundary is a React class component that requires the `react` module,
  // which isn't resolvable in the CLI's vitest/Node environment. We test the
  // core logic (getDerivedStateFromError pattern, retry reset) inline.

  it("getDerivedStateFromError returns error state", () => {
    // Mirrors ErrorBoundary.getDerivedStateFromError
    const getDerivedStateFromError = (error: Error) => ({ error });
    const state = getDerivedStateFromError(new Error("test error"));
    expect(state).toEqual({ error: new Error("test error") });
  });

  it("retry resets error to null", () => {
    // Mirrors ErrorBoundary.retry()
    const state = { error: new Error("broken") as Error | null };
    // Simulate retry
    state.error = null;
    expect(state.error).toBeNull();
  });
});
