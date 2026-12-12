import { describe, it, expect } from "vitest";
import {
  parseStreamLine,
  createStreamCompiler,
  nestedToFlat,
} from "../../src/core/stream";

// =============================================================================
// parseStreamLine
// =============================================================================

describe("parseStreamLine", () => {
  it("parses a valid patch line", () => {
    const result = parseStreamLine(
      '{"op":"add","path":"/root","value":"main"}',
    );
    expect(result).toEqual({ op: "add", path: "/root", value: "main" });
  });

  it("returns null for empty string", () => {
    expect(parseStreamLine("")).toBeNull();
  });

  it("returns null for whitespace-only line", () => {
    expect(parseStreamLine("   ")).toBeNull();
  });

  it("returns null for malformed JSON", () => {
    expect(parseStreamLine("{bad json")).toBeNull();
  });

  it("returns null for non-object JSON", () => {
    expect(parseStreamLine("[1,2]")).toBeNull();
    expect(parseStreamLine('"string"')).toBeNull();
    expect(parseStreamLine("42")).toBeNull();
  });

  it("returns null when op is missing", () => {
    expect(parseStreamLine('{"path":"/x","value":1}')).toBeNull();
  });

  it("returns null for invalid op", () => {
    expect(parseStreamLine('{"op":"invalid","path":"/x"}')).toBeNull();
  });

  it("returns null when path is missing", () => {
    expect(parseStreamLine('{"op":"add","value":1}')).toBeNull();
  });

  it("accepts all 6 valid ops", () => {
    for (const op of ["add", "replace", "remove", "move", "copy", "test"]) {
      const result = parseStreamLine(`{"op":"${op}","path":"/x"}`);
      expect(result).not.toBeNull();
      expect(result!.op).toBe(op);
    }
  });

  it("trims whitespace", () => {
    const result = parseStreamLine('  {"op":"add","path":"/x","value":1}  ');
    expect(result).not.toBeNull();
  });
});

// =============================================================================
// createStreamCompiler
// =============================================================================

describe("createStreamCompiler", () => {
  it("returns null when no complete lines", () => {
    const compiler = createStreamCompiler();
    const result = compiler.push('{"op":"add","path":"/root"');
    expect(result).toBeNull();
  });

  it("initializes spec on first valid patch", () => {
    const compiler = createStreamCompiler();
    const result = compiler.push(
      '{"op":"add","path":"/root","value":"main"}\n',
    );
    expect(result).not.toBeNull();
    expect(result!.root).toBe("main");
  });

  it("buffers partial lines across pushes", () => {
    const compiler = createStreamCompiler();
    compiler.push('{"op":"add","path":"/ro');
    const result = compiler.push('ot","value":"main"}\n');
    expect(result).not.toBeNull();
    expect(result!.root).toBe("main");
  });

  it("handles multiple lines in a single chunk", () => {
    const compiler = createStreamCompiler();
    const chunk =
      '{"op":"add","path":"/root","value":"main"}\n' +
      '{"op":"add","path":"/elements","value":{}}\n';
    const result = compiler.push(chunk);
    expect(result).not.toBeNull();
    expect(result!.root).toBe("main");
    expect(result!.elements).toEqual({});
  });

  it("skips malformed lines", () => {
    const compiler = createStreamCompiler();
    const chunk =
      '{"op":"add","path":"/root","value":"main"}\n' +
      "this is garbage\n" +
      '{"op":"add","path":"/state","value":{"count":0}}\n';
    const result = compiler.push(chunk);
    expect(result).not.toBeNull();
    expect(result!.state).toEqual({ count: 0 });
  });

  it("returns a shallow copy (new reference) on each update", () => {
    const compiler = createStreamCompiler();
    const r1 = compiler.push('{"op":"add","path":"/root","value":"main"}\n');
    const r2 = compiler.push('{"op":"add","path":"/state","value":{}}\n');
    expect(r1).not.toBe(r2);
  });

  it("returns null when all lines are malformed", () => {
    const compiler = createStreamCompiler();
    const result = compiler.push("garbage\nmore garbage\n");
    expect(result).toBeNull();
  });

  it("getSpec returns current spec", () => {
    const compiler = createStreamCompiler();
    expect(compiler.getSpec()).toBeNull();
    compiler.push('{"op":"add","path":"/root","value":"main"}\n');
    expect(compiler.getSpec()).not.toBeNull();
  });

  it("reset clears state", () => {
    const compiler = createStreamCompiler();
    compiler.push('{"op":"add","path":"/root","value":"main"}\n');
    compiler.reset();
    expect(compiler.getSpec()).toBeNull();
  });
});

// =============================================================================
// nestedToFlat
// =============================================================================

describe("nestedToFlat", () => {
  it("converts a single-node tree", () => {
    const result = nestedToFlat({
      root: { type: "text", props: { content: "hello" } },
    });
    expect(result.root).toBe("el-0");
    expect(result.elements["el-0"]).toEqual({
      type: "text",
      props: { content: "hello" },
    });
    expect(result.state).toEqual({});
  });

  it("converts a tree with children", () => {
    const result = nestedToFlat({
      root: {
        type: "card",
        props: { title: "Card" },
        children: [
          { type: "text", props: { content: "A" } },
          { type: "button", props: { label: "Click" } },
        ],
      },
    });
    // Root is el-0, children are el-1 and el-2
    expect(result.root).toBe("el-0");
    expect(result.elements["el-0"]!.children).toEqual(["el-1", "el-2"]);
    expect(result.elements["el-1"]!.type).toBe("text");
    expect(result.elements["el-2"]!.type).toBe("button");
  });

  it("preserves state", () => {
    const result = nestedToFlat({
      state: { count: 0 },
      root: { type: "text", props: {} },
    });
    expect(result.state).toEqual({ count: 0 });
  });

  it("preserves visible, on, repeat, watch", () => {
    const result = nestedToFlat({
      root: {
        type: "item",
        props: {},
        visible: { $state: "/show" },
        on: { click: { action: "doSomething" } },
        repeat: { source: "/items" },
        watch: { "/items": { action: "refresh" } },
      },
    });
    const el = result.elements["el-0"]!;
    expect(el.visible).toEqual({ $state: "/show" });
    expect(el.on).toEqual({ click: { action: "doSomething" } });
    expect(el.repeat).toEqual({ source: "/items" });
    expect(el.watch).toEqual({ "/items": { action: "refresh" } });
  });

  it("handles deeply nested trees", () => {
    const result = nestedToFlat({
      root: {
        type: "a",
        props: {},
        children: [
          {
            type: "b",
            props: {},
            children: [{ type: "c", props: {} }],
          },
        ],
      },
    });
    // a=el-0, b=el-1, c=el-2 (depth-first, children processed before parent finishes)
    // Actually: processNode(a) → counter=0 for a, then processes children:
    //   processNode(b) → counter=1 for b, then processes children:
    //     processNode(c) → counter=2 for c
    expect(Object.keys(result.elements)).toHaveLength(3);
    expect(result.elements["el-0"]!.type).toBe("a");
    expect(result.elements["el-0"]!.children).toEqual(["el-1"]);
    expect(result.elements["el-1"]!.children).toEqual(["el-2"]);
    expect(result.elements["el-2"]!.children).toBeUndefined();
  });

  it("uses empty props when props is omitted", () => {
    const result = nestedToFlat({
      root: { type: "text" },
    });
    expect(result.elements["el-0"]!.props).toEqual({});
  });
});
