import { describe, it, expect } from "vitest";
import {
  SAMPLE_SPEC,
  validateSpec,
  specToTree,
  formatTreeNode,
  specToJSX,
  type SpecNode,
} from "../../../src/tui/routes/compose-data.js";

// ---------------------------------------------------------------------------
// SAMPLE_SPEC
// ---------------------------------------------------------------------------

describe("SAMPLE_SPEC", () => {
  it("is a valid spec", () => {
    const result = validateSpec(JSON.stringify(SAMPLE_SPEC));
    expect(result.valid).toBe(true);
    expect(result.error).toBeUndefined();
    expect(result.tree).toBeDefined();
  });

  it("has a root component with type", () => {
    expect(typeof SAMPLE_SPEC.component.type).toBe("string");
    expect(SAMPLE_SPEC.component.type.length).toBeGreaterThan(0);
  });

  it("has children in the root component", () => {
    expect(SAMPLE_SPEC.component.children).toBeDefined();
    expect(Array.isArray(SAMPLE_SPEC.component.children)).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// validateSpec — valid JSON
// ---------------------------------------------------------------------------

describe("validateSpec with valid JSON", () => {
  it("accepts a minimal valid spec", () => {
    const result = validateSpec('{"component":{"type":"Button"}}');
    expect(result.valid).toBe(true);
    expect(result.tree).toBeDefined();
  });

  it("accepts a spec with string children", () => {
    const result = validateSpec(
      '{"component":{"type":"Button","children":"Click me"}}',
    );
    expect(result.valid).toBe(true);
    expect(result.tree).toContain("Button");
    expect(result.tree).toContain('"Click me"');
  });

  it("accepts a spec with nested children", () => {
    const spec = {
      component: {
        type: "Card",
        children: [
          { type: "CardHeader", children: "Title" },
          { type: "CardContent", children: [{ type: "Button" }] },
        ],
      },
    };
    const result = validateSpec(JSON.stringify(spec));
    expect(result.valid).toBe(true);
    expect(result.tree).toContain("Card");
    expect(result.tree).toContain("CardHeader");
    expect(result.tree).toContain("CardContent");
    expect(result.tree).toContain("Button");
  });

  it("accepts a spec with props", () => {
    const spec = {
      component: {
        type: "Button",
        props: { variant: "default", size: "md" },
      },
    };
    const result = validateSpec(JSON.stringify(spec));
    expect(result.valid).toBe(true);
    expect(result.tree).toContain("variant");
  });

  it("returns tree string in result", () => {
    const result = validateSpec('{"component":{"type":"Input"}}');
    expect(result.valid).toBe(true);
    expect(typeof result.tree).toBe("string");
    expect(result.tree!.length).toBeGreaterThan(0);
  });
});

// ---------------------------------------------------------------------------
// validateSpec — invalid JSON
// ---------------------------------------------------------------------------

describe("validateSpec with invalid JSON", () => {
  it("rejects malformed JSON", () => {
    const result = validateSpec("{not valid json}");
    expect(result.valid).toBe(false);
    expect(result.error).toContain("Invalid JSON");
  });

  it("rejects empty string", () => {
    const result = validateSpec("");
    expect(result.valid).toBe(false);
    expect(result.error).toContain("Invalid JSON");
  });

  it("rejects a non-object (string)", () => {
    const result = validateSpec('"just a string"');
    expect(result.valid).toBe(false);
    expect(result.error).toContain("must be an object");
  });

  it("rejects a non-object (array)", () => {
    const result = validateSpec("[]");
    expect(result.valid).toBe(false);
    expect(result.error).toContain("component");
  });

  it("rejects null", () => {
    const result = validateSpec("null");
    expect(result.valid).toBe(false);
    expect(result.error).toContain("must be an object");
  });

  it("rejects spec without component field", () => {
    const result = validateSpec('{"type":"Button"}');
    expect(result.valid).toBe(false);
    expect(result.error).toContain("component");
  });

  it("rejects component without type", () => {
    const result = validateSpec('{"component":{"props":{}}}');
    expect(result.valid).toBe(false);
    expect(result.error).toContain("type");
  });

  it("rejects component with empty type", () => {
    const result = validateSpec('{"component":{"type":""}}');
    expect(result.valid).toBe(false);
    expect(result.error).toContain("type");
  });

  it("rejects component with non-string type", () => {
    const result = validateSpec('{"component":{"type":42}}');
    expect(result.valid).toBe(false);
    expect(result.error).toContain("type");
  });

  it("rejects children that are not string or array", () => {
    const result = validateSpec(
      '{"component":{"type":"Button","children":42}}',
    );
    expect(result.valid).toBe(false);
    expect(result.error).toContain("Children");
  });

  it("rejects child without type", () => {
    const result = validateSpec(
      '{"component":{"type":"Card","children":[{"props":{}}]}}',
    );
    expect(result.valid).toBe(false);
    expect(result.error).toContain("type");
  });
});

// ---------------------------------------------------------------------------
// specToTree
// ---------------------------------------------------------------------------

describe("specToTree", () => {
  it("produces correct hierarchy for a flat component", () => {
    const node: SpecNode = { type: "Button" };
    const tree = specToTree(node);
    expect(tree).toBe("Button");
  });

  it("shows string children with quotes", () => {
    const node: SpecNode = { type: "Button", children: "Click" };
    const tree = specToTree(node);
    expect(tree).toContain("Button");
    expect(tree).toContain('"Click"');
  });

  it("indents nested children", () => {
    const node: SpecNode = {
      type: "Card",
      children: [{ type: "Button", children: "Go" }],
    };
    const tree = specToTree(node);
    const lines = tree.split("\n");
    expect(lines[0]).toBe("Card");
    expect(lines[1]).toBe("  Button");
    expect(lines[2]).toBe('    "Go"');
  });

  it("handles deeply nested structures", () => {
    const node: SpecNode = {
      type: "A",
      children: [
        {
          type: "B",
          children: [{ type: "C", children: [{ type: "D" }] }],
        },
      ],
    };
    const tree = specToTree(node);
    const lines = tree.split("\n");
    expect(lines).toHaveLength(4);
    expect(lines[0]).toBe("A");
    expect(lines[1]).toBe("  B");
    expect(lines[2]).toBe("    C");
    expect(lines[3]).toBe("      D");
  });

  it("shows props on the same line as type", () => {
    const node: SpecNode = {
      type: "Button",
      props: { variant: "default" },
    };
    const tree = specToTree(node);
    expect(tree).toContain("Button");
    expect(tree).toContain('variant="default"');
  });

  it("handles multiple sibling children", () => {
    const node: SpecNode = {
      type: "Card",
      children: [{ type: "Header" }, { type: "Content" }, { type: "Footer" }],
    };
    const tree = specToTree(node);
    const lines = tree.split("\n");
    expect(lines).toHaveLength(4);
    expect(lines[0]).toBe("Card");
    expect(lines[1]).toBe("  Header");
    expect(lines[2]).toBe("  Content");
    expect(lines[3]).toBe("  Footer");
  });
});

// ---------------------------------------------------------------------------
// formatTreeNode
// ---------------------------------------------------------------------------

describe("formatTreeNode", () => {
  it("returns type name at depth 0 with no indent", () => {
    const node: SpecNode = { type: "Button" };
    expect(formatTreeNode(node, 0)).toBe("Button");
  });

  it("indents based on depth", () => {
    const node: SpecNode = { type: "Input" };
    expect(formatTreeNode(node, 1)).toBe("  Input");
    expect(formatTreeNode(node, 2)).toBe("    Input");
    expect(formatTreeNode(node, 3)).toBe("      Input");
  });

  it("includes props in output", () => {
    const node: SpecNode = {
      type: "Button",
      props: { variant: "default", size: "md" },
    };
    const result = formatTreeNode(node, 0);
    expect(result).toContain("Button");
    expect(result).toContain('variant="default"');
    expect(result).toContain('size="md"');
  });

  it("does not show props section when props are empty", () => {
    const node: SpecNode = { type: "Button", props: {} };
    expect(formatTreeNode(node, 0)).toBe("Button");
  });
});

// ---------------------------------------------------------------------------
// specToJSX
// ---------------------------------------------------------------------------

describe("specToJSX", () => {
  it("generates self-closing tag for component without children", () => {
    const jsx = specToJSX({ component: { type: "Input" } });
    expect(jsx).toBe("<Input />");
  });

  it("generates inline tag for string children", () => {
    const jsx = specToJSX({
      component: { type: "Button", children: "Click" },
    });
    expect(jsx).toBe("<Button>Click</Button>");
  });

  it("generates nested JSX for array children", () => {
    const jsx = specToJSX({
      component: {
        type: "Card",
        children: [{ type: "Button", children: "Go" }],
      },
    });
    expect(jsx).toContain("<Card>");
    expect(jsx).toContain("</Card>");
    expect(jsx).toContain("<Button>Go</Button>");
  });

  it("includes props in JSX output", () => {
    const jsx = specToJSX({
      component: {
        type: "Button",
        props: { variant: "default" },
        children: "Click",
      },
    });
    expect(jsx).toContain('variant="default"');
  });
});
