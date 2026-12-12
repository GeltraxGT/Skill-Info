import { describe, it, expect } from "vitest";

// ---------------------------------------------------------------------------
// extractPropsSource — balanced parenthesis extraction
// ---------------------------------------------------------------------------

function extractPropsSource(content: string): string | null {
  const propsIdx = content.indexOf("props:");
  if (propsIdx === -1) return null;

  const zIdx = content.indexOf("z.object(", propsIdx);
  if (zIdx === -1) return null;

  let depth = 0;
  let i = content.indexOf("(", zIdx);
  const start = zIdx;

  for (; i < content.length; i++) {
    if (content[i] === "(") depth++;
    else if (content[i] === ")") {
      depth--;
      if (depth === 0) break;
    }
  }

  if (depth !== 0) return null;

  let end = i + 1;
  while (end < content.length) {
    const rest = content.slice(end);
    const chainMatch = rest.match(/^\s*\.(\w+)\(/);
    if (!chainMatch) break;

    const openParen = end + chainMatch[0].indexOf("(");
    depth = 0;
    let j = openParen;
    for (; j < content.length; j++) {
      if (content[j] === "(") depth++;
      else if (content[j] === ")") {
        depth--;
        if (depth === 0) break;
      }
    }
    if (depth !== 0) break;
    end = j + 1;
  }

  return content.slice(start, end);
}

describe("extractPropsSource", () => {
  it("extracts simple z.object()", () => {
    const content = `props: z.object({ label: z.string() })`;
    expect(extractPropsSource(content)).toBe("z.object({ label: z.string() })");
  });

  it("extracts with nested parentheses", () => {
    const content = `props: z.object({ size: z.enum(["sm", "md", "lg"]) })`;
    const result = extractPropsSource(content);
    expect(result).toContain('z.enum(["sm", "md", "lg"])');
  });

  it("includes trailing method chains", () => {
    const content = `props: z.object({ label: z.string() }).optional()`;
    const result = extractPropsSource(content);
    expect(result).toContain(".optional()");
  });

  it("includes describe() chain", () => {
    const content = `props: z.object({ x: z.number() }).describe("test")`;
    const result = extractPropsSource(content);
    expect(result).toContain('.describe("test")');
  });

  it("returns null when no props: found", () => {
    expect(extractPropsSource("const x = 1")).toBeNull();
  });

  it("returns null when no z.object found", () => {
    expect(extractPropsSource("props: { inline: true }")).toBeNull();
  });

  it("returns null for unbalanced parentheses", () => {
    expect(extractPropsSource("props: z.object({ broken")).toBeNull();
  });

  it("handles multi-line source", () => {
    const content = `props: z.object({
  label: z.string(),
  variant: z.enum(["default", "outline"]),
})`;
    const result = extractPropsSource(content);
    expect(result).toContain("z.object");
    expect(result).toContain("variant");
  });
});

// ---------------------------------------------------------------------------
// parseJsArray
// ---------------------------------------------------------------------------

function parseJsArray(str: string): string[] {
  try {
    return JSON.parse(str);
  } catch {
    const matches = str.match(/["']([^"']+)["']/g);
    return matches ? matches.map((m) => m.slice(1, -1)) : [];
  }
}

describe("parseJsArray", () => {
  it("parses valid JSON array", () => {
    expect(parseJsArray('["click", "hover"]')).toEqual(["click", "hover"]);
  });

  it("parses single-quoted strings", () => {
    expect(parseJsArray("['click', 'hover']")).toEqual(["click", "hover"]);
  });

  it("handles trailing commas (non-JSON)", () => {
    expect(parseJsArray('["click", "hover",]')).toEqual(["click", "hover"]);
  });

  it("handles empty array", () => {
    expect(parseJsArray("[]")).toEqual([]);
  });

  it("returns empty for invalid input", () => {
    expect(parseJsArray("not an array")).toEqual([]);
  });

  it("handles mixed quotes", () => {
    const result = parseJsArray(`["click", 'hover']`);
    expect(result).toContain("click");
    expect(result).toContain("hover");
  });
});

// ---------------------------------------------------------------------------
// extractBalancedObject
// ---------------------------------------------------------------------------

function extractBalancedObject(content: string, key: string): string | null {
  const keyIdx = content.indexOf(key);
  if (keyIdx === -1) return null;

  const braceIdx = content.indexOf("{", keyIdx + key.length);
  if (braceIdx === -1) return null;

  let depth = 0;
  let inString: string | null = null;

  for (let i = braceIdx; i < content.length; i++) {
    const ch = content[i];
    const prev = i > 0 ? content[i - 1] : "";

    if (inString) {
      if (ch === inString && prev !== "\\") {
        inString = null;
      }
      continue;
    }

    if (ch === '"' || ch === "'" || ch === "`") {
      inString = ch;
      continue;
    }

    if (ch === "{" || ch === "[") depth++;
    else if (ch === "}" || ch === "]") {
      depth--;
      if (depth === 0) {
        return content.slice(braceIdx, i + 1);
      }
    }
  }

  return null;
}

describe("extractBalancedObject", () => {
  it("extracts simple object", () => {
    const content = 'example: { label: "Click me" }';
    expect(extractBalancedObject(content, "example:")).toBe(
      '{ label: "Click me" }',
    );
  });

  it("handles nested braces", () => {
    const content = "example: { style: { color: 'red' } }";
    const result = extractBalancedObject(content, "example:");
    expect(result).toBe("{ style: { color: 'red' } }");
  });

  it("handles nested brackets", () => {
    const content = 'example: { items: ["a", "b"] }';
    const result = extractBalancedObject(content, "example:");
    expect(result).toBe('{ items: ["a", "b"] }');
  });

  it("handles strings with braces inside", () => {
    const content = 'example: { text: "{ not a brace }" }';
    const result = extractBalancedObject(content, "example:");
    expect(result).toBe('{ text: "{ not a brace }" }');
  });

  it("handles escaped quotes in strings", () => {
    const content = 'example: { text: "he said \\"hi\\"" }';
    const result = extractBalancedObject(content, "example:");
    expect(result).toContain("he said");
  });

  it("returns null when key not found", () => {
    expect(extractBalancedObject("other: {}", "example:")).toBeNull();
  });

  it("returns null when no opening brace after key", () => {
    expect(extractBalancedObject("example: 42", "example:")).toBeNull();
  });

  it("returns null for unbalanced braces", () => {
    expect(extractBalancedObject("example: { broken", "example:")).toBeNull();
  });

  it("handles multi-line objects", () => {
    const content = `example: {
  label: "Hello",
  count: 42,
}`;
    const result = extractBalancedObject(content, "example:");
    expect(result).toContain("label");
    expect(result).toContain("count");
  });
});

// ---------------------------------------------------------------------------
// tryParseJsObject
// ---------------------------------------------------------------------------

function tryParseJsObject(str: string): Record<string, unknown> | undefined {
  try {
    const result = new Function(`return (${str})`)();
    return JSON.parse(JSON.stringify(result));
  } catch {
    return undefined;
  }
}

describe("tryParseJsObject", () => {
  it("parses valid object literal", () => {
    const result = tryParseJsObject('{ name: "test", count: 42 }');
    expect(result).toEqual({ name: "test", count: 42 });
  });

  it("handles trailing commas", () => {
    const result = tryParseJsObject("{ a: 1, b: 2, }");
    expect(result).toEqual({ a: 1, b: 2 });
  });

  it("handles single-quoted strings", () => {
    const result = tryParseJsObject("{ name: 'test' }");
    expect(result).toEqual({ name: "test" });
  });

  it("returns undefined for invalid input", () => {
    expect(tryParseJsObject("not an object")).toBeUndefined();
  });

  it("handles nested objects", () => {
    const result = tryParseJsObject('{ a: { b: "c" } }');
    expect(result).toEqual({ a: { b: "c" } });
  });

  it("handles arrays", () => {
    const result = tryParseJsObject("{ items: [1, 2, 3] }");
    expect(result).toEqual({ items: [1, 2, 3] });
  });
});
