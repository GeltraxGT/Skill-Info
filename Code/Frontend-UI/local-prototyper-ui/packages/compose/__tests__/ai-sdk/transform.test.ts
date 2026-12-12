import { describe, it, expect } from "vitest";
import { createStreamUIDataTransform } from "../../src/ai-sdk/transform";
import { SPEC_DATA_PART_TYPE } from "../../src/ai-sdk/types";

// =============================================================================
// Helpers
// =============================================================================

function addPatch(path: string, value: unknown): string {
  return JSON.stringify({ op: "add", path, value });
}

/** Run chunks through a transform and collect all output. */
async function runTransform(
  chunks: string[],
  options?: { mixed?: boolean },
): Promise<string[]> {
  const transform = createStreamUIDataTransform(options);
  const writer = transform.writable.getWriter();
  const reader = transform.readable.getReader();

  const output: string[] = [];

  const writePromise = (async () => {
    for (const chunk of chunks) {
      await writer.write(chunk);
    }
    await writer.close();
  })();

  const readPromise = (async () => {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      output.push(value);
    }
  })();

  await Promise.all([writePromise, readPromise]);
  return output;
}

function isDataAnnotation(line: string): boolean {
  return line.startsWith("2:");
}

function parseAnnotation(line: string): { type: string; patch: string } {
  const json = JSON.parse(line.slice(2)) as [string, { patch: string }];
  return { type: json[0], patch: json[1].patch };
}

// =============================================================================
// Mixed mode (default)
// =============================================================================

describe("createStreamUIDataTransform (mixed mode)", () => {
  it("passes text through unchanged", async () => {
    const output = await runTransform(["Hello world\n"]);
    expect(output).toHaveLength(1);
    expect(output[0]).toBe("Hello world\n");
    expect(isDataAnnotation(output[0]!)).toBe(false);
  });

  it("detects heuristic patches (lines starting with {)", async () => {
    const patch = addPatch("/root", "el-0");
    const output = await runTransform([patch + "\n"]);

    expect(output).toHaveLength(1);
    expect(isDataAnnotation(output[0]!)).toBe(true);

    const parsed = parseAnnotation(output[0]!);
    expect(parsed.type).toBe(SPEC_DATA_PART_TYPE);
    expect(parsed.patch).toBe(patch);
  });

  it("detects patches inside fences", async () => {
    const patch = addPatch("/root", "el-0");
    const input = "Here is UI:\n```spec\n" + patch + "\n```\nDone.\n";
    const output = await runTransform([input]);

    const annotations = output.filter(isDataAnnotation);
    const text = output.filter((o) => !isDataAnnotation(o));

    expect(annotations).toHaveLength(1);
    expect(text.some((t) => t.includes("Here is UI:"))).toBe(true);
    expect(text.some((t) => t.includes("Done."))).toBe(true);
  });

  it("strips fence markers", async () => {
    const input = "```spec\n```\n";
    const output = await runTransform([input]);
    const hasMarker = output.some(
      (o) => o.includes("```spec") || o.trim() === "```",
    );
    expect(hasMarker).toBe(false);
  });

  it("skips empty lines inside fences", async () => {
    const patch = addPatch("/root", "el-0");
    const input = "```spec\n\n" + patch + "\n\n```\n";
    const output = await runTransform([input]);
    const annotations = output.filter(isDataAnnotation);
    expect(annotations).toHaveLength(1);
  });

  it("passes invalid JSON starting with { as text", async () => {
    const output = await runTransform(['{"not a patch"}\n']);
    expect(output).toHaveLength(1);
    expect(isDataAnnotation(output[0]!)).toBe(false);
  });

  it("handles chunks split across multiple calls", async () => {
    const patch = addPatch("/root", "el-0");
    const mid = Math.floor(patch.length / 2);
    const output = await runTransform([
      patch.slice(0, mid),
      patch.slice(mid) + "\n",
    ]);

    const annotations = output.filter(isDataAnnotation);
    expect(annotations).toHaveLength(1);
  });

  it("flush handles remaining buffer", async () => {
    const patch = addPatch("/root", "el-0");
    const output = await runTransform([patch]);
    const annotations = output.filter(isDataAnnotation);
    expect(annotations).toHaveLength(1);
  });

  it("handles mixed text and patches", async () => {
    const patch1 = addPatch("/root", "main");
    const patch2 = addPatch("/elements/main", { type: "Card", props: {} });
    const input = "Here:\n" + patch1 + "\nMore text\n" + patch2 + "\n";
    const output = await runTransform([input]);

    const annotations = output.filter(isDataAnnotation);
    const text = output.filter((o) => !isDataAnnotation(o));

    expect(annotations).toHaveLength(2);
    expect(text.length).toBeGreaterThanOrEqual(2);
  });
});

// =============================================================================
// Non-mixed mode
// =============================================================================

describe("createStreamUIDataTransform (non-mixed mode)", () => {
  it("emits patches as data annotations", async () => {
    const patch = addPatch("/root", "el-0");
    const output = await runTransform([patch + "\n"], { mixed: false });

    expect(output).toHaveLength(1);
    expect(isDataAnnotation(output[0]!)).toBe(true);
  });

  it("passes non-patch lines as text", async () => {
    const output = await runTransform(["hello world\n"], { mixed: false });

    expect(output).toHaveLength(1);
    expect(isDataAnnotation(output[0]!)).toBe(false);
    expect(output[0]).toContain("hello world");
  });

  it("skips empty lines", async () => {
    const output = await runTransform(["\n\n\n"], { mixed: false });
    expect(output).toHaveLength(0);
  });

  it("handles multiple patches", async () => {
    const patches = [
      addPatch("/root", "main"),
      addPatch("/elements", {}),
      addPatch("/elements/main", { type: "Card", props: {} }),
    ];
    const output = await runTransform([patches.join("\n") + "\n"], {
      mixed: false,
    });

    const annotations = output.filter(isDataAnnotation);
    expect(annotations).toHaveLength(3);
  });
});
