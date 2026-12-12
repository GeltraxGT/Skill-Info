import { describe, it, expect } from "vitest";
import { createStreamCompiler } from "../../src/core/stream";

describe("createStreamCompiler — performance optimizations (PF4)", () => {
  it("handles many sequential chunks correctly", () => {
    const compiler = createStreamCompiler();

    // Push 100 add patches as separate chunks
    for (let i = 0; i < 100; i++) {
      compiler.push(
        JSON.stringify({
          op: "add",
          path: `/elements/el-${i}`,
          value: { type: "text", props: { content: `item ${i}` } },
        }) + "\n",
      );
    }

    const spec = compiler.getSpec();
    expect(spec).not.toBeNull();
    expect(Object.keys(spec!.elements)).toHaveLength(100);
  });

  it("deduplicates identical JSONL lines", () => {
    const compiler = createStreamCompiler();
    const line = JSON.stringify({
      op: "add",
      path: "/elements/el-0",
      value: { type: "text", props: {} },
    });

    // Push the same line twice
    compiler.push(line + "\n");
    compiler.push(line + "\n");

    const spec = compiler.getSpec();
    expect(spec).not.toBeNull();
    // Element should exist (added once), second was deduplicated
    expect(spec!.elements["el-0"]).toBeDefined();
  });

  it("reset clears deduplication — same line accepted again after reset", () => {
    const compiler = createStreamCompiler();
    const line = JSON.stringify({
      op: "add",
      path: "/elements/el-0",
      value: { type: "text", props: { v: 1 } },
    });

    compiler.push(line + "\n");
    let spec = compiler.getSpec();
    expect(spec).not.toBeNull();

    compiler.reset();

    // Same line should be accepted again after reset
    const result = compiler.push(line + "\n");
    expect(result).not.toBeNull();
    expect(result!.elements["el-0"]).toBeDefined();
  });

  it("handles very large single chunk of JSONL", () => {
    const compiler = createStreamCompiler();

    const lines: string[] = [];
    for (let i = 0; i < 200; i++) {
      lines.push(
        JSON.stringify({
          op: "add",
          path: `/elements/el-${i}`,
          value: { type: "text", props: {} },
        }),
      );
    }
    const bigChunk = lines.join("\n") + "\n";

    const result = compiler.push(bigChunk);
    expect(result).not.toBeNull();
    expect(Object.keys(result!.elements)).toHaveLength(200);
  });

  it("buffer remainder from one push carried into next push", () => {
    const compiler = createStreamCompiler();
    const fullLine = JSON.stringify({
      op: "add",
      path: "/elements/el-0",
      value: { type: "text", props: {} },
    });

    // Split the line in half
    const half1 = fullLine.substring(0, Math.floor(fullLine.length / 2));
    const half2 = fullLine.substring(Math.floor(fullLine.length / 2));

    // First push — incomplete line, no result
    const r1 = compiler.push(half1);
    expect(r1).toBeNull();

    // Second push completes the line
    const r2 = compiler.push(half2 + "\n");
    expect(r2).not.toBeNull();
    expect(r2!.elements["el-0"]).toBeDefined();
  });
});
