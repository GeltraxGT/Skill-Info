import { describe, it, expect } from "vitest";
import { z } from "zod";
import {
  defineCatalog,
  defineComponent,
  defineAction,
  createSpecBuilder,
} from "../../src/catalog";

// Test catalog
const catalog = defineCatalog({
  components: {
    Button: defineComponent({
      props: z.object({ label: z.string() }),
      description: "A button",
    }),
    Input: defineComponent({
      props: z.object({ placeholder: z.string().optional() }),
      description: "An input",
    }),
  },
  actions: {
    submit: defineAction({
      description: "Submit the form",
      params: z.object({ formId: z.string() }),
    }),
  },
});

describe("createSpecBuilder", () => {
  const builder = createSpecBuilder(catalog);

  it("creates a valid element", () => {
    const { key, element } = builder.element("btn", "Button", { label: "Hi" });
    expect(key).toBe("btn");
    expect(element.type).toBe("Button");
    expect(element.props).toEqual({ label: "Hi" });
  });

  it("creates an element with options", () => {
    const { element } = builder.element(
      "btn",
      "Button",
      { label: "Ok" },
      {
        children: ["child1"],
        visible: { $state: "/show" },
        on: { click: { action: "submit", params: { formId: "main" } } },
      },
    );
    expect(element.children).toEqual(["child1"]);
    expect(element.visible).toEqual({ $state: "/show" });
    expect(element.on).toBeDefined();
  });

  it("creates a valid spec", () => {
    const { element: btn } = builder.element("btn", "Button", { label: "Hi" });
    const spec = builder.spec("btn", { btn });
    expect(spec.root).toBe("btn");
    expect(spec.elements.btn).toBe(btn);
    expect(spec.state).toBeUndefined();
  });

  it("creates a spec with state", () => {
    const { element: btn } = builder.element("btn", "Button", { label: "Hi" });
    const spec = builder.spec("btn", { btn }, { count: 0 });
    expect(spec.state).toEqual({ count: 0 });
  });

  it("produces specs that pass catalog validation", () => {
    const { element: btn } = builder.element("btn", "Button", {
      label: "Click me",
    });
    const spec = builder.spec("btn", { btn });
    const result = catalog.validate(spec);
    expect(result.valid).toBe(true);
  });

  it("works with Input component", () => {
    const { key, element } = builder.element("input1", "Input", {
      placeholder: "Type...",
    });
    expect(key).toBe("input1");
    expect(element.type).toBe("Input");
    expect(element.props).toEqual({ placeholder: "Type..." });
  });

  it("works with empty props", () => {
    const { element } = builder.element("input1", "Input", {});
    expect(element.type).toBe("Input");
    expect(element.props).toEqual({});
  });
});

// Type-level tests (these are documentation, verified by TypeScript compiler)
//
// These SHOULD compile:
//   type ButtonProps = InferComponentProps<typeof catalog, "Button">
//   // => { label: string }
//
//   type SubmitParams = InferActionParams<typeof catalog, "submit">
//   // => { formId: string }
//
//   const builder = createSpecBuilder(catalog)
//   builder.element("btn", "Button", { label: "Hi" })  // ✓ valid component name
//   builder.element("inp", "Input", {})                  // ✓ valid component name
//
// These SHOULD NOT compile (TypeScript errors):
//   builder.element("x", "NonExistent", {})              // ✗ unknown component type
