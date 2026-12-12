import { describe, it, expect } from "vitest";
import {
  generateWrapper,
  type WrapperGeneratorInput,
} from "../../src/compose/wrapper-generator.js";

describe("wrapper-generator", () => {
  // -----------------------------------------------------------------------
  // Simple component — string props, no events
  // -----------------------------------------------------------------------
  it("generates a wrapper for a simple component with string props", () => {
    const input: WrapperGeneratorInput = {
      componentName: "Card",
      importPath: "@/components/proto/card",
      catalog: {
        props: {
          type: "object",
          properties: {
            title: { type: "string" },
            subtitle: { type: "string" },
          },
        },
        events: [],
        slots: [],
        example: { title: "Hello" },
      },
    };

    const result = generateWrapper(input);

    expect(result).toContain('"use client"');
    expect(result).toContain('import { Card } from "@/components/proto/card"');
    expect(result).toContain(
      'import type { RenderProps, EmitFn } from "@prototyperco/compose/react"',
    );
    expect(result).toContain("export function CardWrapper(");
    expect(result).toContain("{ props, emit }");
    expect(result).toContain("title={props.title}");
    expect(result).toContain("subtitle={props.subtitle}");
    // No events → no onClick etc.
    expect(result).not.toContain("onClick");
  });

  // -----------------------------------------------------------------------
  // Component with events
  // -----------------------------------------------------------------------
  it("maps standard events to React handler props", () => {
    const input: WrapperGeneratorInput = {
      componentName: "Button",
      importPath: "@/components/proto/button",
      catalog: {
        props: {
          type: "object",
          properties: {
            label: { type: "string" },
          },
        },
        events: [
          "click",
          "focus",
          "blur",
          { name: "submit", description: "Form submitted" },
        ],
        slots: [],
        example: { label: "Click me" },
      },
    };

    const result = generateWrapper(input);

    expect(result).toContain('onClick={() => emit("click")}');
    expect(result).toContain('onFocus={() => emit("focus")}');
    expect(result).toContain('onBlur={() => emit("blur")}');
    expect(result).toContain('onSubmit={() => emit("submit")}');
    expect(result).toContain("label={props.label}");
  });

  it("maps press event to onClick", () => {
    const input: WrapperGeneratorInput = {
      componentName: "Button",
      importPath: "@/components/proto/button",
      catalog: {
        props: { type: "object", properties: {} },
        events: ["press"],
        slots: [],
        example: {},
      },
    };

    const result = generateWrapper(input);
    expect(result).toContain('onClick={() => emit("press")}');
  });

  it("maps unknown events to onPascalCase", () => {
    const input: WrapperGeneratorInput = {
      componentName: "Widget",
      importPath: "@/components/proto/widget",
      catalog: {
        props: { type: "object", properties: {} },
        events: ["custom-action"],
        slots: [],
        example: {},
      },
    };

    const result = generateWrapper(input);
    expect(result).toContain('onCustomAction={() => emit("custom-action")}');
  });

  // -----------------------------------------------------------------------
  // Component with children/slots
  // -----------------------------------------------------------------------
  it("includes children when slots are defined", () => {
    const input: WrapperGeneratorInput = {
      componentName: "Dialog",
      importPath: "@/components/proto/dialog",
      catalog: {
        props: {
          type: "object",
          properties: {
            open: { type: "boolean" },
          },
        },
        events: ["close"],
        slots: ["content"],
        example: { open: true },
      },
    };

    const result = generateWrapper(input);

    expect(result).toContain("{ props, emit, children }");
    expect(result).toContain("{children}");
    expect(result).toContain("</Dialog>");
  });

  it("does not include children when no slots", () => {
    const input: WrapperGeneratorInput = {
      componentName: "Badge",
      importPath: "@/components/proto/badge",
      catalog: {
        props: {
          type: "object",
          properties: { label: { type: "string" } },
        },
        events: [],
        slots: [],
        example: { label: "New" },
      },
    };

    const result = generateWrapper(input);

    expect(result).toContain("{ props, emit }");
    expect(result).not.toContain("{children}");
    expect(result).toContain("/>");
  });

  // -----------------------------------------------------------------------
  // Complex props
  // -----------------------------------------------------------------------
  it("handles complex nested props", () => {
    const input: WrapperGeneratorInput = {
      componentName: "DataTable",
      importPath: "@/components/proto/data-table",
      catalog: {
        props: {
          type: "object",
          properties: {
            columns: {
              type: "array",
              items: {
                type: "object",
                properties: { key: { type: "string" } },
              },
            },
            pageSize: { type: "number" },
            sortable: { type: "boolean" },
          },
        },
        events: ["sort", "change"],
        slots: [],
        example: { columns: [], pageSize: 10, sortable: true },
      },
    };

    const result = generateWrapper(input);

    expect(result).toContain("columns={props.columns}");
    expect(result).toContain("pageSize={props.pageSize}");
    expect(result).toContain("sortable={props.sortable}");
    expect(result).toContain('onSort={() => emit("sort")}');
    expect(result).toContain('onChange={() => emit("change")}');
  });

  // -----------------------------------------------------------------------
  // Generated code is syntactically valid TypeScript
  // -----------------------------------------------------------------------
  it("generates syntactically valid output (no mismatched braces)", () => {
    const input: WrapperGeneratorInput = {
      componentName: "FancyCard",
      importPath: "@/components/proto/fancy-card",
      catalog: {
        props: {
          type: "object",
          properties: {
            title: { type: "string" },
            variant: { type: "string", enum: ["default", "outline"] },
          },
        },
        events: ["click", "focus"],
        slots: ["header", "body"],
        example: { title: "Hello", variant: "default" },
      },
    };

    const result = generateWrapper(input);

    // Count braces — should be balanced
    const opens = (result.match(/\{/g) || []).length;
    const closes = (result.match(/\}/g) || []).length;
    expect(opens).toBe(closes);

    // Count parens — should be balanced
    const openParens = (result.match(/\(/g) || []).length;
    const closeParens = (result.match(/\)/g) || []).length;
    expect(openParens).toBe(closeParens);

    // Should have exactly one export function
    expect(result.match(/export function/g)).toHaveLength(1);
  });

  // -----------------------------------------------------------------------
  // No props, no events, no slots
  // -----------------------------------------------------------------------
  it("handles a component with no props, events, or slots", () => {
    const input: WrapperGeneratorInput = {
      componentName: "Separator",
      importPath: "@/components/proto/separator",
      catalog: {
        props: { type: "object", properties: {} },
        events: [],
        slots: [],
        example: {},
      },
    };

    const result = generateWrapper(input);

    expect(result).toContain("export function SeparatorWrapper(");
    expect(result).toContain("<Separator />");
  });

  // -----------------------------------------------------------------------
  // Props without JSON Schema `properties` key
  // -----------------------------------------------------------------------
  it("handles props that lack a properties key", () => {
    const input: WrapperGeneratorInput = {
      componentName: "Spacer",
      importPath: "@/components/proto/spacer",
      catalog: {
        props: {},
        events: [],
        slots: [],
        example: {},
      },
    };

    const result = generateWrapper(input);
    expect(result).toContain("<Spacer />");
  });
});
