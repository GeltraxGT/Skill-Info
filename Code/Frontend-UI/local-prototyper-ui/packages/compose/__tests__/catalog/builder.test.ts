import { describe, it, expect } from "vitest";
import { z } from "zod";
import { defineCatalog } from "../../src/catalog/builder";

function createTestCatalog() {
  return defineCatalog({
    components: {
      Button: {
        props: z.object({
          label: z.string(),
          variant: z.enum(["primary", "secondary"]).optional(),
        }),
        events: ["click"],
        description: "A button",
      },
      Text: {
        props: z.object({
          content: z.string(),
          bold: z.boolean().optional(),
        }),
        description: "Text display",
      },
    },
    actions: {
      submitForm: {
        description: "Submit the form",
        params: z.object({ formId: z.string() }),
      },
    },
  });
}

describe("Catalog — zodSchema", () => {
  it("returns a Zod schema", () => {
    const catalog = createTestCatalog();
    const schema = catalog.zodSchema();
    expect(schema).toBeDefined();
    expect(typeof schema.safeParse).toBe("function");
  });

  it("returns same instance on second call (lazy caching)", () => {
    const catalog = createTestCatalog();
    const s1 = catalog.zodSchema();
    const s2 = catalog.zodSchema();
    expect(s1).toBe(s2);
  });
});

describe("Catalog — jsonSchema", () => {
  it("returns an object with type field", () => {
    const catalog = createTestCatalog();
    const json = catalog.jsonSchema();
    expect(json).toBeDefined();
    expect(typeof json).toBe("object");
    // Zod v4's toJSONSchema produces a JSON Schema object
    expect(json.type || json.$schema).toBeTruthy();
  });
});

describe("Catalog — componentSchemas", () => {
  it("returns per-component schemas", () => {
    const catalog = createTestCatalog();
    const schemas = catalog.componentSchemas();
    expect(schemas.$schema).toBe("http://json-schema.org/draft-07/schema#");
    expect(schemas.components).toBeDefined();
    const comps = schemas.components as Record<string, unknown>;
    expect(comps.Button).toBeDefined();
    expect(comps.Text).toBeDefined();
  });
});

describe("Catalog — validate", () => {
  const catalog = createTestCatalog();

  it("returns valid for a correct spec", () => {
    const result = catalog.validate({
      root: "btn",
      elements: {
        btn: {
          type: "Button",
          props: { label: "Click" },
        },
      },
    });
    expect(result.valid).toBe(true);
    expect(result.data).toBeDefined();
    expect(result.data!.root).toBe("btn");
    expect(result.issues).toEqual([]);
  });

  it("returns invalid for bad structure", () => {
    const result = catalog.validate({
      root: "x",
      elements: {
        x: { type: "Unknown", props: {} },
      },
    });
    expect(result.valid).toBe(false);
    expect(result.issues.length).toBeGreaterThan(0);
    expect(result.issues[0]!.severity).toBe("error");
  });

  it("returns invalid when root not in elements", () => {
    const result = catalog.validate({
      root: "missing",
      elements: {
        btn: { type: "Button", props: { label: "x" } },
      },
    });
    expect(result.valid).toBe(false);
    expect(result.issues.some((i) => i.message.includes("root"))).toBe(true);
  });

  it("returns warnings for wrong literal props", () => {
    const result = catalog.validate({
      root: "btn",
      elements: {
        btn: {
          type: "Button",
          props: { label: 42 },
        },
      },
    });
    // Structure is valid (props are z.record(unknown)), but prop validation
    // adds warnings
    expect(result.valid).toBe(true);
    expect(result.issues.some((i) => i.severity === "warning")).toBe(true);
  });

  it("returns invalid for non-object input", () => {
    const result = catalog.validate("not an object");
    expect(result.valid).toBe(false);
    expect(result.issues.length).toBeGreaterThan(0);
  });
});

describe("Catalog — backward compat", () => {
  it("componentNames() returns component names", () => {
    const catalog = createTestCatalog();
    expect(catalog.componentNames()).toEqual(["Button", "Text"]);
  });

  it("actionNames() returns action names", () => {
    const catalog = createTestCatalog();
    expect(catalog.actionNames()).toEqual(["submitForm"]);
  });
});
