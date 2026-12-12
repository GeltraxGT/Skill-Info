import { describe, it, expect } from "vitest";
import {
  buildSpecFromParts,
  getTextFromParts,
  isSpecDataPart,
} from "../../src/ai-sdk/helpers";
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
// isSpecDataPart
// =============================================================================

describe("isSpecDataPart", () => {
  it("returns true for valid spec data parts", () => {
    const part = specPart(addPatch("/root", "el-0"));
    expect(isSpecDataPart(part)).toBe(true);
  });

  it("returns false for text parts", () => {
    const part = textPart("hello");
    expect(isSpecDataPart(part)).toBe(false);
  });

  it("returns false for unknown parts", () => {
    const part: UIMessagePart = { type: "image", url: "test.png" };
    expect(isSpecDataPart(part)).toBe(false);
  });

  it("returns false for parts with correct type but no patch", () => {
    const part = { type: SPEC_DATA_PART_TYPE } as unknown as UIMessagePart;
    expect(isSpecDataPart(part)).toBe(false);
  });
});

// =============================================================================
// buildSpecFromParts
// =============================================================================

describe("buildSpecFromParts", () => {
  it("compiles spec from spec data parts", () => {
    const parts: UIMessagePart[] = [
      specPart(addPatch("/root", "el-0")),
      specPart(addPatch("/elements", {})),
      specPart(
        addPatch("/elements/el-0", { type: "text", props: { content: "hi" } }),
      ),
    ];

    const spec = buildSpecFromParts(parts);
    expect(spec).not.toBeNull();
    expect(spec!.root).toBe("el-0");
    expect(spec!.elements["el-0"]).toEqual({
      type: "text",
      props: { content: "hi" },
    });
  });

  it("returns null when no spec parts", () => {
    const parts: UIMessagePart[] = [textPart("Hello"), textPart("World")];
    expect(buildSpecFromParts(parts)).toBeNull();
  });

  it("returns null for empty parts array", () => {
    expect(buildSpecFromParts([])).toBeNull();
  });

  it("ignores non-spec parts", () => {
    const parts: UIMessagePart[] = [
      textPart("Before"),
      specPart(addPatch("/root", "main")),
      textPart("After"),
      { type: "image", url: "test.png" },
      specPart(addPatch("/elements", {})),
      specPart(addPatch("/elements/main", { type: "Card", props: {} })),
    ];

    const spec = buildSpecFromParts(parts);
    expect(spec).not.toBeNull();
    expect(spec!.root).toBe("main");
    expect(spec!.elements["main"]!.type).toBe("Card");
  });

  it("handles incremental patches", () => {
    const parts: UIMessagePart[] = [
      specPart(addPatch("/root", "el-0")),
      specPart(addPatch("/elements", {})),
      specPart(
        addPatch("/elements/el-0", { type: "text", props: { content: "v1" } }),
      ),
      specPart(
        JSON.stringify({
          op: "replace",
          path: "/elements/el-0/props/content",
          value: "v2",
        }),
      ),
    ];

    const spec = buildSpecFromParts(parts);
    expect(spec!.elements["el-0"]!.props.content).toBe("v2");
  });
});

// =============================================================================
// getTextFromParts
// =============================================================================

describe("getTextFromParts", () => {
  it("concatenates text parts", () => {
    const parts: UIMessagePart[] = [textPart("Hello "), textPart("World")];
    expect(getTextFromParts(parts)).toBe("Hello World");
  });

  it("returns empty string for no text parts", () => {
    const parts: UIMessagePart[] = [specPart(addPatch("/root", "el-0"))];
    expect(getTextFromParts(parts)).toBe("");
  });

  it("returns empty string for empty array", () => {
    expect(getTextFromParts([])).toBe("");
  });

  it("skips non-text parts", () => {
    const parts: UIMessagePart[] = [
      textPart("A"),
      specPart(addPatch("/root", "el-0")),
      textPart("B"),
      { type: "image", url: "test.png" },
      textPart("C"),
    ];
    expect(getTextFromParts(parts)).toBe("ABC");
  });
});
