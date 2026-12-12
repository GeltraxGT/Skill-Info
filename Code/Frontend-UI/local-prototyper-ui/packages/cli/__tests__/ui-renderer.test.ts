import { describe, it, expect, vi, beforeEach } from "vitest";

// ---------------------------------------------------------------------------
// Mock @opentui/core — the real module requires native Zig bindings.
// vi.hoisted() ensures mockRendererInstance is available when vi.mock runs.
// ---------------------------------------------------------------------------

const { mockRendererInstance } = vi.hoisted(() => {
  const mockRendererInstance = {
    useMouse: true,
    start: vi.fn(),
    destroy: vi.fn(),
    root: {
      add: vi.fn(),
      onKeyDown: null as any,
    },
    width: 80,
    height: 24,
    on: vi.fn(),
    keyInput: { on: vi.fn() },
  };
  return { mockRendererInstance };
});

vi.mock("@opentui/core", () => ({
  createCliRenderer: vi.fn(async (config: any) => {
    mockRendererInstance.useMouse = config?.useMouse ?? true;
    return mockRendererInstance;
  }),
  SelectRenderable: vi.fn().mockImplementation(() => ({
    focus: vi.fn(),
    on: vi.fn(),
    onMouseDown: null as any,
    onMouseScroll: null as any,
    options: [],
    getSelectedIndex: vi.fn(() => 0),
    setSelectedIndex: vi.fn(),
    moveUp: vi.fn(),
    moveDown: vi.fn(),
    y: 0,
    height: 20,
  })),
  SelectRenderableEvents: {
    SELECTION_CHANGED: "selectionChanged",
    ITEM_SELECTED: "itemSelected",
  },
  ScrollBoxRenderable: vi.fn().mockImplementation(() => ({
    add: vi.fn(),
    scrollTop: 0,
    onMouseDown: null as any,
  })),
  TextRenderable: vi.fn().mockImplementation(() => ({
    text: "",
  })),
  BoxRenderable: vi.fn().mockImplementation(() => ({
    add: vi.fn(),
  })),
}));

// ---------------------------------------------------------------------------
// Import after mocking
// ---------------------------------------------------------------------------

import {
  withRenderer,
  getRenderer,
  enableMouse,
  disableMouse,
} from "../src/ui/renderer.js";
import { attachMouseToSelect } from "../src/ui/mouse-select.js";
import { createCliRenderer } from "@opentui/core";

// ---------------------------------------------------------------------------
// withRenderer
// ---------------------------------------------------------------------------

describe("withRenderer", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("creates a renderer with mouse enabled by default", async () => {
    await withRenderer(async () => {});

    expect(createCliRenderer).toHaveBeenCalledWith(
      expect.objectContaining({
        useMouse: true,
        enableMouseMovement: true,
        screenMode: "alternate-screen",
      }),
    );
  });

  it("creates a renderer with mouse disabled when specified", async () => {
    await withRenderer(async () => {}, { mouse: false });

    expect(createCliRenderer).toHaveBeenCalledWith(
      expect.objectContaining({
        useMouse: false,
        enableMouseMovement: false,
      }),
    );
  });

  it("starts and destroys the renderer", async () => {
    await withRenderer(async () => {});

    expect(mockRendererInstance.start).toHaveBeenCalled();
    expect(mockRendererInstance.destroy).toHaveBeenCalled();
  });

  it("destroys the renderer even if fn throws", async () => {
    await expect(
      withRenderer(async () => {
        throw new Error("test error");
      }),
    ).rejects.toThrow("test error");

    expect(mockRendererInstance.destroy).toHaveBeenCalled();
  });

  it("returns the value from fn", async () => {
    const result = await withRenderer(async () => 42);
    expect(result).toBe(42);
  });

  it("passes the renderer to the callback", async () => {
    let receivedRenderer: any;
    await withRenderer(async (r) => {
      receivedRenderer = r;
    });

    expect(receivedRenderer).toBe(mockRendererInstance);
  });

  it("forwards extra config options", async () => {
    await withRenderer(async () => {}, {
      config: { targetFps: 60 },
    });

    expect(createCliRenderer).toHaveBeenCalledWith(
      expect.objectContaining({
        targetFps: 60,
      }),
    );
  });
});

// ---------------------------------------------------------------------------
// getRenderer
// ---------------------------------------------------------------------------

describe("getRenderer", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("creates a renderer with mouse enabled by default", async () => {
    const renderer = await getRenderer();

    expect(createCliRenderer).toHaveBeenCalledWith(
      expect.objectContaining({
        useMouse: true,
        enableMouseMovement: true,
      }),
    );
    expect(renderer).toBe(mockRendererInstance);
  });

  it("respects mouse: false option", async () => {
    await getRenderer({ mouse: false });

    expect(createCliRenderer).toHaveBeenCalledWith(
      expect.objectContaining({
        useMouse: false,
        enableMouseMovement: false,
      }),
    );
  });
});

// ---------------------------------------------------------------------------
// enableMouse / disableMouse
// ---------------------------------------------------------------------------

describe("enableMouse / disableMouse", () => {
  it("sets useMouse to true", async () => {
    const renderer = await getRenderer({ mouse: false });
    expect(renderer.useMouse).toBe(false);

    enableMouse(renderer);
    expect(renderer.useMouse).toBe(true);
  });

  it("sets useMouse to false", async () => {
    const renderer = await getRenderer();
    expect(renderer.useMouse).toBe(true);

    disableMouse(renderer);
    expect(renderer.useMouse).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// attachMouseToSelect
// ---------------------------------------------------------------------------

describe("attachMouseToSelect", () => {
  it("attaches onMouseDown handler to the select", () => {
    const select = {
      onMouseDown: null as any,
      onMouseScroll: null as any,
      options: [
        { name: "A", description: "a", value: "a" },
        { name: "B", description: "b", value: "b" },
      ],
      getSelectedIndex: vi.fn(() => 0),
      setSelectedIndex: vi.fn(),
      moveUp: vi.fn(),
      moveDown: vi.fn(),
      y: 0,
      height: 20,
    } as any;

    attachMouseToSelect(select);

    expect(select.onMouseDown).toBeTypeOf("function");
    expect(select.onMouseScroll).toBeTypeOf("function");
  });

  it("calls setSelectedIndex on click", () => {
    const select = {
      onMouseDown: null as any,
      onMouseScroll: null as any,
      options: [
        { name: "A", description: "a", value: "a" },
        { name: "B", description: "b", value: "b" },
        { name: "C", description: "c", value: "c" },
      ],
      getSelectedIndex: vi.fn(() => 0),
      setSelectedIndex: vi.fn(),
      moveUp: vi.fn(),
      moveDown: vi.fn(),
      y: 0,
      height: 20,
    } as any;

    attachMouseToSelect(select, { linesPerItem: 2 });

    // Simulate click on the second item (y=2, which is item index 1 at linesPerItem=2)
    const event = { y: 2, button: 0 };
    select.onMouseDown(event);

    expect(select.setSelectedIndex).toHaveBeenCalledWith(1);
  });

  it("calls onConfirm when double-clicking already-selected item", () => {
    const onConfirm = vi.fn();
    const select = {
      onMouseDown: null as any,
      onMouseScroll: null as any,
      options: [
        { name: "A", description: "a", value: "a" },
        { name: "B", description: "b", value: "b" },
      ],
      getSelectedIndex: vi.fn(() => 0),
      setSelectedIndex: vi.fn(),
      moveUp: vi.fn(),
      moveDown: vi.fn(),
      y: 0,
      height: 20,
    } as any;

    attachMouseToSelect(select, { linesPerItem: 2, onConfirm });

    // First click selects the item
    const event = { y: 0, button: 0 };
    select.onMouseDown(event);
    expect(onConfirm).not.toHaveBeenCalled();

    // Second click on same item within threshold → confirm (double-click)
    select.onMouseDown(event);
    expect(onConfirm).toHaveBeenCalledWith(0);
  });

  it("calls moveUp on scroll up", () => {
    const select = {
      onMouseDown: null as any,
      onMouseScroll: null as any,
      options: [{ name: "A", description: "a", value: "a" }],
      getSelectedIndex: vi.fn(() => 0),
      setSelectedIndex: vi.fn(),
      moveUp: vi.fn(),
      moveDown: vi.fn(),
      y: 0,
      height: 20,
    } as any;

    attachMouseToSelect(select);

    // Button 4 = scroll up in terminal mouse protocols
    select.onMouseScroll({ button: 4 });
    expect(select.moveUp).toHaveBeenCalledWith(1);
  });

  it("calls moveDown on scroll down", () => {
    const select = {
      onMouseDown: null as any,
      onMouseScroll: null as any,
      options: [{ name: "A", description: "a", value: "a" }],
      getSelectedIndex: vi.fn(() => 0),
      setSelectedIndex: vi.fn(),
      moveUp: vi.fn(),
      moveDown: vi.fn(),
      y: 0,
      height: 20,
    } as any;

    attachMouseToSelect(select);

    // Button 5 = scroll down
    select.onMouseScroll({ button: 5 });
    expect(select.moveDown).toHaveBeenCalledWith(1);
  });
});
