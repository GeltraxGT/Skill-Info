import { describe, it, expect } from "vitest";
import { z } from "zod";
import {
  defineCatalog,
  defineComponent,
  defineAction,
  buildSystemPrompt,
  formatZodSchema,
} from "../../src/catalog";
import type { PromptContext } from "../../src/catalog";

const testCatalog = defineCatalog({
  components: {
    Button: defineComponent({
      description: "A button",
      props: z.object({ label: z.string() }),
    }),
  },
  actions: {
    submit: defineAction({
      description: "Submit",
      params: z.object({ id: z.string() }),
    }),
  },
});

describe("buildSystemPrompt with template", () => {
  it("template receives correct PromptContext", () => {
    let receivedContext: PromptContext | null = null;
    buildSystemPrompt(testCatalog, {
      template: (ctx) => {
        receivedContext = ctx;
        return "custom";
      },
    });
    expect(receivedContext).not.toBeNull();
    expect(receivedContext!.catalog).toBe(testCatalog);
    expect(receivedContext!.componentNames).toEqual(["Button"]);
    expect(receivedContext!.actionNames).toEqual(["submit"]);
    expect(typeof receivedContext!.formatZodType).toBe("function");
    expect(typeof receivedContext!.defaultPrompt).toBe("string");
    expect(receivedContext!.defaultPrompt.length).toBeGreaterThan(0);
  });

  it("template return value is used as final prompt", () => {
    const result = buildSystemPrompt(testCatalog, {
      template: () => "My custom prompt",
    });
    expect(result).toBe("My custom prompt");
  });

  it("template can append to defaultPrompt", () => {
    const result = buildSystemPrompt(testCatalog, {
      template: (ctx) =>
        `${ctx.defaultPrompt}\n\nADDITIONAL CONTEXT: Custom stuff`,
    });
    expect(result).toContain("ADDITIONAL CONTEXT: Custom stuff");
    expect(result).toContain("AVAILABLE COMPONENTS"); // from default prompt
  });

  it("formatZodType works for z.string()", () => {
    const result = formatZodSchema(z.string());
    expect(typeof result).toBe("string");
    expect(result.length).toBeGreaterThan(0);
  });

  it("formatZodType works for z.object()", () => {
    const result = formatZodSchema(
      z.object({ name: z.string(), age: z.number().optional() }),
    );
    expect(result).toContain("name");
  });

  it("no template returns default prompt unchanged", () => {
    const prompt = buildSystemPrompt(testCatalog);
    expect(prompt).toContain("AVAILABLE COMPONENTS");
    expect(prompt).toContain("Button");
  });
});
