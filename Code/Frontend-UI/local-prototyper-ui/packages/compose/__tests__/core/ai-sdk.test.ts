import { describe, it, expect, vi } from "vitest";
import type { Spec, JsonPatch } from "../../src/core/types";
import type { AIStreamUIOptions } from "../../src/core/ai-sdk";
import { createStreamUITransform, pipeStreamUI } from "../../src/core/ai-sdk";

// =============================================================================
// Helpers
// =============================================================================

/** Create a simple add-element patch line. */
function addPatch(path: string, value: unknown): string {
  return JSON.stringify({ op: "add", path, value });
}

/** Create a replace patch line. */
function replacePatch(path: string, value: unknown): string {
  return JSON.stringify({ op: "replace", path, value });
}

/** Build a minimal spec via patches (root + one element). */
function minimalPatchLines(): string {
  return (
    [
      addPatch("/root", "el-0"),
      addPatch("/elements", {}),
      addPatch("/elements/el-0", { type: "text", props: { content: "hello" } }),
    ].join("\n") + "\n"
  );
}

/** Create a ReadableStream from an array of string chunks. */
function createStringStream(chunks: string[]): ReadableStream<string> {
  let index = 0;
  return new ReadableStream<string>({
    pull(controller) {
      if (index < chunks.length) {
        controller.enqueue(chunks[index]!);
        index++;
      } else {
        controller.close();
      }
    },
  });
}

// =============================================================================
// createStreamUITransform — Non-mixed mode
// =============================================================================

describe("createStreamUITransform (non-mixed)", () => {
  it("should return null when no patches are pushed", () => {
    const transform = createStreamUITransform();
    const result = transform.push("");
    expect(result).toBeNull();
    expect(transform.getSpec()).toBeNull();
  });

  it("should compile a spec from complete JSONL lines", () => {
    const transform = createStreamUITransform();
    const result = transform.push(minimalPatchLines());
    expect(result).not.toBeNull();
    expect(result!.root).toBe("el-0");
    expect(result!.elements["el-0"]).toEqual({
      type: "text",
      props: { content: "hello" },
    });
  });

  it("should handle chunks split across multiple push calls", () => {
    const transform = createStreamUITransform();
    const fullLine = addPatch("/root", "el-0");
    // Split in the middle of the JSON
    const mid = Math.floor(fullLine.length / 2);

    expect(transform.push(fullLine.slice(0, mid))).toBeNull();
    const result = transform.push(fullLine.slice(mid) + "\n");
    expect(result).not.toBeNull();
    expect(result!.root).toBe("el-0");
  });

  it("should fire onSpec callback on first valid spec", () => {
    const onSpec = vi.fn();
    const transform = createStreamUITransform({ onSpec });

    transform.push(addPatch("/root", "el-0") + "\n");
    expect(onSpec).toHaveBeenCalledTimes(1);
    expect(onSpec.mock.calls[0]![0].root).toBe("el-0");

    // Subsequent patches should NOT fire onSpec again
    transform.push(addPatch("/elements", {}) + "\n");
    expect(onSpec).toHaveBeenCalledTimes(1);
  });

  it("should fire onPatch callback for each applied patch", () => {
    const onPatch = vi.fn();
    const transform = createStreamUITransform({ onPatch });

    transform.push(minimalPatchLines());
    expect(onPatch).toHaveBeenCalledTimes(3);

    // Verify patch structure
    const firstCall = onPatch.mock.calls[0] as [JsonPatch, Spec];
    expect(firstCall[0].op).toBe("add");
    expect(firstCall[0].path).toBe("/root");
    // Second arg is the spec
    expect(firstCall[1].root).toBe("el-0");
  });

  it("should fire onComplete callback on flush with a valid spec", () => {
    const onComplete = vi.fn();
    const transform = createStreamUITransform({ onComplete });

    transform.push(minimalPatchLines());
    expect(onComplete).not.toHaveBeenCalled();

    transform.flush();
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onComplete.mock.calls[0]![0].root).toBe("el-0");
  });

  it("should NOT fire onComplete on flush when no spec exists", () => {
    const onComplete = vi.fn();
    const transform = createStreamUITransform({ onComplete });

    transform.flush();
    expect(onComplete).not.toHaveBeenCalled();
  });

  it("should fire onError for invalid JSON lines", () => {
    const onError = vi.fn();
    const transform = createStreamUITransform({ onError });

    transform.push("not valid json\n");
    expect(onError).toHaveBeenCalledTimes(1);
    expect(onError.mock.calls[0]![0]).toBeInstanceOf(Error);
    expect(onError.mock.calls[0]![0].message).toContain("not valid json");
  });

  it("should skip empty lines without firing onError", () => {
    const onError = vi.fn();
    const transform = createStreamUITransform({ onError });

    transform.push("\n\n\n");
    expect(onError).not.toHaveBeenCalled();
  });

  it("should skip lines that are valid JSON but not patches", () => {
    const onError = vi.fn();
    const transform = createStreamUITransform({ onError });

    // Valid JSON but missing op field
    transform.push('{"foo": "bar"}\n');
    expect(onError).toHaveBeenCalledTimes(1);
  });

  it("should return current spec from getSpec()", () => {
    const transform = createStreamUITransform();
    expect(transform.getSpec()).toBeNull();

    transform.push(addPatch("/root", "el-0") + "\n");
    expect(transform.getSpec()).not.toBeNull();
    expect(transform.getSpec()!.root).toBe("el-0");
  });

  it("should clear state on reset()", () => {
    const onSpec = vi.fn();
    const transform = createStreamUITransform({ onSpec });

    transform.push(minimalPatchLines());
    expect(transform.getSpec()).not.toBeNull();

    transform.reset();
    expect(transform.getSpec()).toBeNull();

    // After reset, onSpec should fire again for the new first spec
    transform.push(addPatch("/root", "reset-el") + "\n");
    expect(onSpec).toHaveBeenCalledTimes(2);
    expect(onSpec.mock.calls[1]![0].root).toBe("reset-el");
  });

  it("should flush buffered content that lacks a trailing newline", () => {
    const transform = createStreamUITransform();

    // Push without trailing newline — stays in buffer
    transform.push(addPatch("/root", "el-0"));
    expect(transform.getSpec()).toBeNull();

    // Flush should process the buffered line
    const result = transform.flush();
    expect(result).not.toBeNull();
    expect(result!.root).toBe("el-0");
  });

  it("should handle incremental patches updating the same spec", () => {
    const transform = createStreamUITransform();

    transform.push(addPatch("/root", "el-0") + "\n");
    transform.push(addPatch("/elements", {}) + "\n");
    transform.push(
      addPatch("/elements/el-0", {
        type: "button",
        props: { label: "Click" },
      }) + "\n",
    );

    const spec = transform.getSpec();
    expect(spec).not.toBeNull();
    expect(spec!.elements["el-0"]!.type).toBe("button");

    // Now replace a prop
    transform.push(
      replacePatch("/elements/el-0/props/label", "Updated") + "\n",
    );
    const updated = transform.getSpec();
    expect(updated!.elements["el-0"]!.props.label).toBe("Updated");
  });
});

// =============================================================================
// createStreamUITransform — Mixed mode
// =============================================================================

describe("createStreamUITransform (mixed mode)", () => {
  it("should route text chunks to onText callback", () => {
    const onText = vi.fn();
    const transform = createStreamUITransform({ mixed: true, onText });

    transform.push("Hello world\n");
    expect(onText).toHaveBeenCalledWith("Hello world");
  });

  it("should compile patches from fenced blocks", () => {
    const onPatch = vi.fn();
    const transform = createStreamUITransform({ mixed: true, onPatch });

    const input =
      [
        "Here is some UI:",
        "```spec",
        addPatch("/root", "el-0"),
        addPatch("/elements", {}),
        addPatch("/elements/el-0", { type: "text", props: {} }),
        "```",
        "",
      ].join("\n") + "\n";

    transform.push(input);
    expect(onPatch).toHaveBeenCalledTimes(3);
    expect(transform.getSpec()).not.toBeNull();
    expect(transform.getSpec()!.root).toBe("el-0");
  });

  it("should fire onSpec on first patch in mixed mode", () => {
    const onSpec = vi.fn();
    const transform = createStreamUITransform({ mixed: true, onSpec });

    transform.push("```spec\n");
    transform.push(addPatch("/root", "el-0") + "\n");
    expect(onSpec).toHaveBeenCalledTimes(1);

    transform.push(addPatch("/elements", {}) + "\n");
    expect(onSpec).toHaveBeenCalledTimes(1); // only once
  });

  it("should handle mixed text and patches together", () => {
    const onText = vi.fn();
    const onPatch = vi.fn();
    const transform = createStreamUITransform({ mixed: true, onText, onPatch });

    transform.push(
      "Before\n```spec\n" + addPatch("/root", "r") + "\n```\nAfter\n",
    );
    expect(onText).toHaveBeenCalledWith("Before");
    expect(onText).toHaveBeenCalledWith("After");
    expect(onPatch).toHaveBeenCalledTimes(1);
  });

  it("should fire onComplete on flush in mixed mode", () => {
    const onComplete = vi.fn();
    const transform = createStreamUITransform({ mixed: true, onComplete });

    transform.push("```spec\n" + addPatch("/root", "el-0") + "\n```\n");
    transform.flush();
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("should fire onError for invalid JSON inside fences", () => {
    const onError = vi.fn();
    const transform = createStreamUITransform({ mixed: true, onError });

    transform.push("```spec\nnot json\n```\n");
    expect(onError).toHaveBeenCalledTimes(1);
  });
});

// =============================================================================
// pipeStreamUI
// =============================================================================

describe("pipeStreamUI", () => {
  it("should yield specs from a ReadableStream", async () => {
    const stream = createStringStream([minimalPatchLines()]);
    const specs: Spec[] = [];

    for await (const spec of pipeStreamUI(stream)) {
      specs.push(spec);
    }

    expect(specs.length).toBeGreaterThan(0);
    const last = specs[specs.length - 1]!;
    expect(last.root).toBe("el-0");
  });

  it("should handle multiple chunks across the stream", async () => {
    const chunks = [
      addPatch("/root", "el-0") + "\n",
      addPatch("/elements", {}) + "\n",
      addPatch("/elements/el-0", { type: "text", props: {} }) + "\n",
    ];
    const stream = createStringStream(chunks);
    const specs: Spec[] = [];

    for await (const spec of pipeStreamUI(stream)) {
      specs.push(spec);
    }

    // 3 from push + 1 from flush (flush re-yields final spec)
    expect(specs.length).toBe(4);
    const last = specs[specs.length - 1]!;
    expect(last.elements["el-0"]!.type).toBe("text");
  });

  it("should fire onComplete when the stream finishes", async () => {
    const onComplete = vi.fn();
    const stream = createStringStream([minimalPatchLines()]);

    const specs: Spec[] = [];
    for await (const spec of pipeStreamUI(stream, { onComplete })) {
      specs.push(spec);
    }

    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("should fire onSpec only once across the whole stream", async () => {
    const onSpec = vi.fn();
    const chunks = [
      addPatch("/root", "el-0") + "\n",
      addPatch("/elements", {}) + "\n",
    ];
    const stream = createStringStream(chunks);

    for await (const _spec of pipeStreamUI(stream, { onSpec })) {
      // consume
    }

    expect(onSpec).toHaveBeenCalledTimes(1);
  });

  it("should yield nothing for an empty stream", async () => {
    const stream = createStringStream([]);
    const specs: Spec[] = [];

    for await (const spec of pipeStreamUI(stream)) {
      specs.push(spec);
    }

    expect(specs).toHaveLength(0);
  });

  it("should handle a stream with only text (no patches)", async () => {
    const stream = createStringStream(["just text\n", "more text\n"]);
    const onError = vi.fn();
    const specs: Spec[] = [];

    for await (const spec of pipeStreamUI(stream, { onError })) {
      specs.push(spec);
    }

    expect(specs).toHaveLength(0);
    expect(onError).toHaveBeenCalledTimes(2);
  });

  it("should yield final spec from flush even without trailing newline", async () => {
    // Chunk without trailing newline — only flushed at end
    const stream = createStringStream([addPatch("/root", "el-0")]);
    const specs: Spec[] = [];

    for await (const spec of pipeStreamUI(stream)) {
      specs.push(spec);
    }

    // flush() should yield the final spec
    expect(specs.length).toBeGreaterThanOrEqual(1);
    expect(specs[specs.length - 1]!.root).toBe("el-0");
  });
});

// =============================================================================
// Edge cases
// =============================================================================

describe("edge cases", () => {
  it("should handle rapid successive push calls", () => {
    const transform = createStreamUITransform();
    const lines = minimalPatchLines();

    // Push character by character
    for (const char of lines) {
      transform.push(char);
    }

    expect(transform.getSpec()).not.toBeNull();
    expect(transform.getSpec()!.root).toBe("el-0");
  });

  it("should handle multiple newlines between patches", () => {
    const transform = createStreamUITransform();
    const input =
      addPatch("/root", "el-0") + "\n\n\n" + addPatch("/elements", {}) + "\n";

    transform.push(input);
    expect(transform.getSpec()).not.toBeNull();
    expect(transform.getSpec()!.root).toBe("el-0");
  });

  it("should not fire callbacks after reset and before new data", () => {
    const onSpec = vi.fn();
    const onPatch = vi.fn();
    const transform = createStreamUITransform({ onSpec, onPatch });

    transform.push(minimalPatchLines());
    onSpec.mockClear();
    onPatch.mockClear();

    transform.reset();
    transform.flush();

    expect(onSpec).not.toHaveBeenCalled();
    expect(onPatch).not.toHaveBeenCalled();
  });
});
