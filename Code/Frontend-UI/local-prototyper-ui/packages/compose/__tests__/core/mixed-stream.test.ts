import { describe, it, expect, vi } from "vitest";
import { createMixedStreamParser } from "../../src/core/mixed-stream";
import type { JsonPatch } from "../../src/core/types";

// =============================================================================
// Helper
// =============================================================================

function createCallbacks() {
  const texts: string[] = [];
  const patches: JsonPatch[] = [];
  const errors: Error[] = [];
  return {
    texts,
    patches,
    errors,
    callbacks: {
      onText: (text: string) => texts.push(text),
      onPatch: (patch: JsonPatch) => patches.push(patch),
      onError: (error: Error) => errors.push(error),
    },
  };
}

// =============================================================================
// Fence mode
// =============================================================================

describe("createMixedStreamParser — fence mode", () => {
  it("routes lines inside ```spec fences to onPatch", () => {
    const { patches, texts, callbacks } = createCallbacks();
    const parser = createMixedStreamParser(callbacks);

    parser.push("Hello world\n");
    parser.push("```spec\n");
    parser.push('{"op":"add","path":"/root","value":"main"}\n');
    parser.push(
      '{"op":"add","path":"/elements/main","value":{"type":"card","props":{}}}\n',
    );
    parser.push("```\n");
    parser.push("Done!\n");
    parser.flush();

    expect(texts).toEqual(["Hello world", "Done!"]);
    expect(patches).toHaveLength(2);
    expect(patches[0]).toEqual({ op: "add", path: "/root", value: "main" });
    expect(patches[1]).toEqual({
      op: "add",
      path: "/elements/main",
      value: { type: "card", props: {} },
    });
  });

  it("ignores empty lines inside fences", () => {
    const { patches, callbacks } = createCallbacks();
    const parser = createMixedStreamParser(callbacks);

    parser.push("```spec\n");
    parser.push("\n");
    parser.push("   \n");
    parser.push('{"op":"add","path":"/root","value":"x"}\n');
    parser.push("\n");
    parser.push("```\n");
    parser.flush();

    expect(patches).toHaveLength(1);
  });

  it("fence markers are never passed to onText or onPatch", () => {
    const { texts, patches, callbacks } = createCallbacks();
    const parser = createMixedStreamParser(callbacks);

    parser.push("```spec\n");
    parser.push('{"op":"add","path":"/root","value":"x"}\n');
    parser.push("```\n");
    parser.flush();

    expect(texts).toHaveLength(0);
    expect(patches).toHaveLength(1);
    // Ensure fence markers are not in text
    for (const t of texts) {
      expect(t).not.toContain("```");
    }
  });

  it("calls onError for invalid JSON inside fences", () => {
    const { errors, patches, callbacks } = createCallbacks();
    const parser = createMixedStreamParser(callbacks);

    parser.push("```spec\n");
    parser.push("not valid json\n");
    parser.push('{"op":"add","path":"/root","value":"x"}\n');
    parser.push("```\n");
    parser.flush();

    expect(errors).toHaveLength(1);
    expect(errors[0].message).toContain("Invalid JSON patch inside fence");
    // Valid patch still processed
    expect(patches).toHaveLength(1);
  });
});

// =============================================================================
// Heuristic mode
// =============================================================================

describe("createMixedStreamParser — heuristic mode", () => {
  it("routes JSON lines with op field to onPatch", () => {
    const { patches, texts, callbacks } = createCallbacks();
    const parser = createMixedStreamParser(callbacks);

    parser.push("Here is a UI:\n");
    parser.push('{"op":"add","path":"/root","value":"main"}\n');
    parser.push("Enjoy!\n");
    parser.flush();

    expect(texts).toEqual(["Here is a UI:", "Enjoy!"]);
    expect(patches).toHaveLength(1);
    expect(patches[0]).toEqual({ op: "add", path: "/root", value: "main" });
  });

  it("treats JSON without op field as text", () => {
    const { patches, texts, callbacks } = createCallbacks();
    const parser = createMixedStreamParser(callbacks);

    parser.push('{"name":"test","value":42}\n');
    parser.flush();

    // parseStreamLine returns null for objects without valid op → treated as text
    expect(patches).toHaveLength(0);
    expect(texts).toHaveLength(1);
    expect(texts[0]).toBe('{"name":"test","value":42}');
  });

  it("treats lines not starting with { as text even if they contain JSON", () => {
    const { patches, texts, callbacks } = createCallbacks();
    const parser = createMixedStreamParser(callbacks);

    parser.push('response: {"op":"add","path":"/root","value":"x"}\n');
    parser.flush();

    expect(patches).toHaveLength(0);
    expect(texts).toHaveLength(1);
  });
});

// =============================================================================
// Mixed mode (switching between fence and heuristic)
// =============================================================================

describe("createMixedStreamParser — mixed mode", () => {
  it("switches between heuristic and fence mode", () => {
    const { patches, texts, callbacks } = createCallbacks();
    const parser = createMixedStreamParser(callbacks);

    // Heuristic patch
    parser.push('{"op":"add","path":"/root","value":"r1"}\n');
    // Text
    parser.push("Now entering fence:\n");
    // Fence
    parser.push("```spec\n");
    parser.push('{"op":"replace","path":"/root","value":"r2"}\n');
    parser.push("```\n");
    // Back to heuristic
    parser.push("After fence\n");
    parser.push('{"op":"replace","path":"/root","value":"r3"}\n');
    parser.flush();

    expect(patches).toHaveLength(3);
    expect(patches[0].value).toBe("r1");
    expect(patches[1].value).toBe("r2");
    expect(patches[2].value).toBe("r3");
    expect(texts).toEqual(["Now entering fence:", "After fence"]);
  });

  it("handles multiple fence blocks", () => {
    const { patches, texts, callbacks } = createCallbacks();
    const parser = createMixedStreamParser(callbacks);

    parser.push("Text A\n");
    parser.push("```spec\n");
    parser.push('{"op":"add","path":"/root","value":"a"}\n');
    parser.push("```\n");
    parser.push("Text B\n");
    parser.push("```spec\n");
    parser.push('{"op":"add","path":"/state","value":{}}\n');
    parser.push("```\n");
    parser.push("Text C\n");
    parser.flush();

    expect(patches).toHaveLength(2);
    expect(texts).toEqual(["Text A", "Text B", "Text C"]);
  });
});

// =============================================================================
// Partial chunks across lines
// =============================================================================

describe("createMixedStreamParser — partial chunks", () => {
  it("buffers incomplete lines across push() calls", () => {
    const { patches, texts, callbacks } = createCallbacks();
    const parser = createMixedStreamParser(callbacks);

    // Split a patch line across two chunks
    parser.push('{"op":"add","pa');
    parser.push('th":"/root","value":"x"}\n');
    parser.push("hello\n");
    parser.flush();

    expect(patches).toHaveLength(1);
    expect(patches[0]).toEqual({ op: "add", path: "/root", value: "x" });
    expect(texts).toEqual(["hello"]);
  });

  it("buffers fence markers split across chunks", () => {
    const { patches, texts, callbacks } = createCallbacks();
    const parser = createMixedStreamParser(callbacks);

    parser.push("``");
    parser.push("`spec\n");
    parser.push('{"op":"add","path":"/root","value":"y"}\n');
    parser.push("`");
    parser.push("``\n");
    parser.push("done\n");
    parser.flush();

    expect(patches).toHaveLength(1);
    expect(texts).toEqual(["done"]);
  });

  it("handles single characters streamed one at a time", () => {
    const { patches, callbacks } = createCallbacks();
    const parser = createMixedStreamParser(callbacks);

    const line = '{"op":"add","path":"/root","value":"z"}\n';
    for (const char of line) {
      parser.push(char);
    }
    parser.flush();

    expect(patches).toHaveLength(1);
    expect(patches[0].value).toBe("z");
  });

  it("flush processes remaining buffer content", () => {
    const { texts, callbacks } = createCallbacks();
    const parser = createMixedStreamParser(callbacks);

    parser.push("trailing text without newline");
    parser.flush();

    expect(texts).toEqual(["trailing text without newline"]);
  });
});

// =============================================================================
// Edge cases
// =============================================================================

describe("createMixedStreamParser — edge cases", () => {
  it("handles empty input", () => {
    const { texts, patches, callbacks } = createCallbacks();
    const parser = createMixedStreamParser(callbacks);

    parser.push("");
    parser.flush();

    expect(texts).toHaveLength(0);
    expect(patches).toHaveLength(0);
  });

  it("handles only newlines", () => {
    const { texts, patches, callbacks } = createCallbacks();
    const parser = createMixedStreamParser(callbacks);

    parser.push("\n\n\n");
    parser.flush();

    // Empty lines outside fences are passed as text
    // parseStreamLine returns null for empty/whitespace, so processLine
    // falls through to onText with the empty string
    expect(patches).toHaveLength(0);
  });

  it("works without onError callback", () => {
    const texts: string[] = [];
    const patches: JsonPatch[] = [];
    const parser = createMixedStreamParser({
      onText: (t) => texts.push(t),
      onPatch: (p) => patches.push(p),
      // no onError
    });

    parser.push("```spec\n");
    parser.push("bad json\n");
    parser.push("```\n");
    parser.flush();

    // Should not throw
    expect(patches).toHaveLength(0);
  });

  it("```spec with extra text after it still triggers fence mode", () => {
    const { patches, texts, callbacks } = createCallbacks();
    const parser = createMixedStreamParser(callbacks);

    parser.push("```spec json\n");
    parser.push('{"op":"add","path":"/root","value":"x"}\n');
    parser.push("```\n");
    parser.flush();

    // ```spec with trailing content still starts with "```spec"
    expect(patches).toHaveLength(1);
    expect(texts).toHaveLength(0);
  });
});
