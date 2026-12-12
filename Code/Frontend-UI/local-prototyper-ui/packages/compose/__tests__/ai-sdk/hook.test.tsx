import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useStreamUIMessage } from "../../src/ai-sdk/hook";
import { SPEC_DATA_PART_TYPE } from "../../src/ai-sdk/types";
import type {
  UIMessagePart,
  SpecDataPart,
  TextPart,
} from "../../src/ai-sdk/types";

// =============================================================================
// Helpers
// =============================================================================

function addPatch(path: string, value: unknown): string {
  return JSON.stringify({ op: "add", path, value });
}

function specPart(patch: string): SpecDataPart {
  return { type: SPEC_DATA_PART_TYPE, patch };
}

function textPart(text: string): TextPart {
  return { type: "text", text };
}

// =============================================================================
// useStreamUIMessage
// =============================================================================

describe("useStreamUIMessage", () => {
  it("returns null spec and empty text for empty parts", () => {
    const { result } = renderHook(() => useStreamUIMessage([]));
    expect(result.current.spec).toBeNull();
    expect(result.current.text).toBe("");
  });

  it("compiles spec from spec data parts", () => {
    const parts: UIMessagePart[] = [
      specPart(addPatch("/root", "el-0")),
      specPart(addPatch("/elements", {})),
      specPart(
        addPatch("/elements/el-0", { type: "text", props: { content: "hi" } }),
      ),
    ];

    const { result } = renderHook(() => useStreamUIMessage(parts));

    expect(result.current.spec).not.toBeNull();
    expect(result.current.spec!.root).toBe("el-0");
    expect(result.current.spec!.elements["el-0"]!.type).toBe("text");
  });

  it("extracts text from text parts", () => {
    const parts: UIMessagePart[] = [textPart("Hello "), textPart("World")];

    const { result } = renderHook(() => useStreamUIMessage(parts));

    expect(result.current.text).toBe("Hello World");
    expect(result.current.spec).toBeNull();
  });

  it("handles mixed text and spec parts", () => {
    const parts: UIMessagePart[] = [
      textPart("Here is your UI:"),
      specPart(addPatch("/root", "main")),
      specPart(addPatch("/elements", {})),
      specPart(addPatch("/elements/main", { type: "Card", props: {} })),
    ];

    const { result } = renderHook(() => useStreamUIMessage(parts));

    expect(result.current.text).toBe("Here is your UI:");
    expect(result.current.spec).not.toBeNull();
    expect(result.current.spec!.root).toBe("main");
  });

  it("updates spec when new patches arrive", () => {
    const initialParts: UIMessagePart[] = [
      specPart(addPatch("/root", "el-0")),
      specPart(addPatch("/elements", {})),
      specPart(addPatch("/elements/el-0", { type: "text", props: {} })),
    ];

    const { result, rerender } = renderHook(
      ({ parts }) => useStreamUIMessage(parts),
      { initialProps: { parts: initialParts } },
    );

    expect(result.current.spec!.root).toBe("el-0");

    const updatedParts: UIMessagePart[] = [
      ...initialParts,
      specPart(
        addPatch("/elements/el-1", {
          type: "button",
          props: { label: "Click" },
        }),
      ),
    ];

    act(() => {
      rerender({ parts: updatedParts });
    });

    expect(result.current.spec!.elements["el-1"]!.type).toBe("button");
  });
});
