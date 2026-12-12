import { describe, it, expect } from "vitest";
import {
  jsonSchemaToZod,
  generateCatalogEntry,
  mergeCatalogFile,
  type CatalogEntry,
} from "../../src/compose/catalog-merger.js";

// ---------------------------------------------------------------------------
// JSON Schema → Zod conversion
// ---------------------------------------------------------------------------

describe("jsonSchemaToZod", () => {
  it("converts string type", () => {
    expect(jsonSchemaToZod({ type: "string" })).toBe("z.string()");
  });

  it("converts number type", () => {
    expect(jsonSchemaToZod({ type: "number" })).toBe("z.number()");
  });

  it("converts integer type to z.number()", () => {
    expect(jsonSchemaToZod({ type: "integer" })).toBe("z.number()");
  });

  it("converts boolean type", () => {
    expect(jsonSchemaToZod({ type: "boolean" })).toBe("z.boolean()");
  });

  it("converts string enum", () => {
    const result = jsonSchemaToZod({
      type: "string",
      enum: ["a", "b", "c"],
    });
    expect(result).toBe('z.enum(["a", "b", "c"])');
  });

  it("converts array of strings", () => {
    const result = jsonSchemaToZod({
      type: "array",
      items: { type: "string" },
    });
    expect(result).toBe("z.array(z.string())");
  });

  it("converts array of numbers", () => {
    const result = jsonSchemaToZod({
      type: "array",
      items: { type: "number" },
    });
    expect(result).toBe("z.array(z.number())");
  });

  it("converts simple object with properties", () => {
    const result = jsonSchemaToZod({
      type: "object",
      properties: {
        name: { type: "string" },
        age: { type: "number" },
      },
      required: ["name"],
    });
    expect(result).toBe(
      "z.object({ name: z.string(), age: z.number().optional() })",
    );
  });

  it("converts object without properties to z.record", () => {
    expect(jsonSchemaToZod({ type: "object" })).toBe("z.record(z.unknown())");
  });

  it("marks all fields optional when no required array", () => {
    const result = jsonSchemaToZod({
      type: "object",
      properties: {
        a: { type: "string" },
        b: { type: "boolean" },
      },
    });
    expect(result).toBe(
      "z.object({ a: z.string().optional(), b: z.boolean().optional() })",
    );
  });

  it("handles nested objects", () => {
    const result = jsonSchemaToZod({
      type: "object",
      properties: {
        config: {
          type: "object",
          properties: {
            enabled: { type: "boolean" },
          },
          required: ["enabled"],
        },
      },
      required: ["config"],
    });
    expect(result).toBe(
      "z.object({ config: z.object({ enabled: z.boolean() }) })",
    );
  });

  it("handles null/undefined input", () => {
    expect(jsonSchemaToZod(null as any)).toBe("z.unknown()");
    expect(jsonSchemaToZod(undefined as any)).toBe("z.unknown()");
  });

  it("handles unknown type", () => {
    expect(jsonSchemaToZod({ type: "custom" })).toBe("z.unknown()");
  });
});

// ---------------------------------------------------------------------------
// Generate catalog entry
// ---------------------------------------------------------------------------

describe("generateCatalogEntry", () => {
  it("generates a simple catalog entry", () => {
    const entry: CatalogEntry = {
      componentName: "Button",
      description: "A button component",
      props: {
        type: "object",
        properties: {
          label: { type: "string" },
          variant: { type: "string", enum: ["default", "outline"] },
        },
        required: ["label"],
      },
      events: ["click"],
      slots: [],
      example: { label: "Click me" },
    };

    const result = generateCatalogEntry(entry);

    expect(result).toContain("Button: {");
    expect(result).toContain('description: "A button component"');
    expect(result).toContain("z.object({");
    expect(result).toContain("z.string()");
    expect(result).toContain('z.enum(["default", "outline"])');
    expect(result).toContain('name: "click"');
    expect(result).toContain("slots: []");
    expect(result).toContain('"label": "Click me"');
  });

  it("generates entry with structured events", () => {
    const entry: CatalogEntry = {
      componentName: "Form",
      description: "A form component",
      props: { type: "object", properties: {} },
      events: [
        {
          name: "submit",
          description: "Form submitted",
          payload: "{ data: FormData }",
        },
        "reset",
      ],
      slots: ["content"],
      example: {},
    };

    const result = generateCatalogEntry(entry);

    expect(result).toContain('name: "submit"');
    expect(result).toContain('description: "Form submitted"');
    expect(result).toContain('payload: "{ data: FormData }"');
    expect(result).toContain('name: "reset"');
    expect(result).toContain('slots: ["content"]');
  });

  it("escapes quotes in description", () => {
    const entry: CatalogEntry = {
      componentName: "Alert",
      description: 'An "alert" dialog',
      props: { type: "object", properties: {} },
      events: [],
      slots: [],
      example: {},
    };

    const result = generateCatalogEntry(entry);
    expect(result).toContain('description: "An \\"alert\\" dialog"');
  });
});

// ---------------------------------------------------------------------------
// Merge catalog file
// ---------------------------------------------------------------------------

describe("mergeCatalogFile", () => {
  it("creates a new catalog from empty content", () => {
    const entry: CatalogEntry = {
      componentName: "Button",
      description: "A button",
      props: {
        type: "object",
        properties: { label: { type: "string" } },
        required: ["label"],
      },
      events: ["click"],
      slots: [],
      example: { label: "Click" },
    };

    const result = mergeCatalogFile("", entry);

    expect(result).toContain("export const catalog = {");
    expect(result).toContain("Button: {");
    expect(result).toContain('description: "A button"');
    expect(result).toContain("z.object({");
  });

  it("merges into existing catalog — adds new entry", () => {
    const existing = `// Auto-generated by @prototyperco/cli — do not edit manually
import { z } from "zod";

export const catalog = {
  Button: {
    description: "A button",
    props: z.object({ label: z.string() }),
    events: [{ name: "click", description: "click event", payload: "{}" }],
    slots: [],
    example: { "label": "Click" },
  },
};
`;

    const newEntry: CatalogEntry = {
      componentName: "Card",
      description: "A card component",
      props: {
        type: "object",
        properties: { title: { type: "string" } },
        required: ["title"],
      },
      events: [],
      slots: ["content"],
      example: { title: "Hello" },
    };

    const result = mergeCatalogFile(existing, newEntry);

    // Both entries should be present
    expect(result).toContain("Button: {");
    expect(result).toContain("Card: {");
    // Should be alphabetically sorted (Button before Card)
    const buttonIdx = result.indexOf("Button:");
    const cardIdx = result.indexOf("Card:");
    expect(buttonIdx).toBeLessThan(cardIdx);
  });

  it("replaces existing entry with same name", () => {
    const existing = `// Auto-generated by @prototyperco/cli — do not edit manually
import { z } from "zod";

export const catalog = {
  Button: {
    description: "Old button",
    props: z.object({ label: z.string() }),
    events: [],
    slots: [],
    example: { "label": "Old" },
  },
};
`;

    const replacement: CatalogEntry = {
      componentName: "Button",
      description: "New button",
      props: {
        type: "object",
        properties: {
          label: { type: "string" },
          variant: { type: "string" },
        },
        required: ["label"],
      },
      events: ["click"],
      slots: [],
      example: { label: "New" },
    };

    const result = mergeCatalogFile(existing, replacement);

    expect(result).toContain('description: "New button"');
    expect(result).not.toContain("Old button");
    // Should have exactly one Button entry
    const matches = result.match(/Button: \{/g);
    expect(matches).toHaveLength(1);
  });

  it("preserves file header when merging", () => {
    const existing = `// Auto-generated by @prototyperco/cli — do not edit manually
import { z } from "zod";

export const catalog = {
  Existing: {
    description: "exists",
    props: z.object({}),
    events: [],
    slots: [],
    example: {},
  },
};
`;

    const entry: CatalogEntry = {
      componentName: "New",
      description: "new",
      props: { type: "object", properties: {} },
      events: [],
      slots: [],
      example: {},
    };

    const result = mergeCatalogFile(existing, entry);

    expect(result).toContain("// Auto-generated by @prototyperco/cli");
    expect(result).toContain('import { z } from "zod"');
  });
});
