import { describe, it, expect } from "vitest";
import { z } from "zod";
import {
  defineCatalog,
  defineComponent,
  defineAction,
  buildSystemPrompt,
  buildUserPrompt,
} from "../../src/catalog";
import type { PromptContext } from "../../src/catalog";

const catalog = defineCatalog({
  components: {
    Button: defineComponent({
      props: z.object({ label: z.string() }),
      description: "A button",
    }),
  },
  actions: {
    submit: defineAction({
      description: "Submit form",
      params: z.object({ id: z.string() }),
    }),
  },
});

const testCatalog = defineCatalog({
  components: {
    Button: defineComponent({
      description: "A button",
      props: z.object({ label: z.string() }),
      events: ["click"],
    }),
    Text: defineComponent({
      description: "Text display",
      props: z.object({ content: z.string() }),
    }),
  },
  actions: {
    submit: defineAction({
      description: "Submit form",
      params: z.object({ formId: z.string() }),
    }),
  },
});

describe("buildSystemPrompt with template", () => {
  it("template receives correct PromptContext", () => {
    let receivedContext: PromptContext | undefined;

    buildSystemPrompt(catalog, {
      template: (ctx) => {
        receivedContext = ctx;
        return "custom";
      },
    });

    expect(receivedContext).toBeDefined();
    expect(receivedContext!.catalog).toBe(catalog);
    expect(receivedContext!.componentNames).toEqual(["Button"]);
    expect(receivedContext!.actionNames).toEqual(["submit"]);
    expect(receivedContext!.defaultPrompt).toContain("Button");
    expect(typeof receivedContext!.formatZodType).toBe("function");
  });

  it("template return value becomes the final prompt", () => {
    const result = buildSystemPrompt(catalog, {
      template: () => "My custom prompt",
    });
    expect(result).toBe("My custom prompt");
  });

  it("template can access and extend defaultPrompt", () => {
    const result = buildSystemPrompt(catalog, {
      template: (ctx) =>
        `${ctx.defaultPrompt}\n\nADDITIONAL CONTEXT: Use blue theme`,
    });
    expect(result).toContain("Button");
    expect(result).toContain("ADDITIONAL CONTEXT: Use blue theme");
  });

  it("formatZodType works for common schemas", () => {
    let formatFn: ((schema: z.ZodType) => string) | undefined;

    buildSystemPrompt(catalog, {
      template: (ctx) => {
        formatFn = ctx.formatZodType;
        return "test";
      },
    });

    expect(formatFn).toBeDefined();
    const result = formatFn!(z.object({ name: z.string() }));
    expect(result).toContain("name");
  });

  it("no template returns default prompt unchanged", () => {
    const withTemplate = buildSystemPrompt(catalog);
    const withoutTemplate = buildSystemPrompt(catalog, {});
    expect(withTemplate).toBe(withoutTemplate);
  });
});

describe("buildSystemPrompt", () => {
  it("default mode includes ONLY JSONL instruction", () => {
    const prompt = buildSystemPrompt(testCatalog);
    expect(prompt).toContain("ONLY valid JSONL");
  });

  it("generate mode same as default", () => {
    const prompt = buildSystemPrompt(testCatalog, { mode: "generate" });
    expect(prompt).toContain("ONLY valid JSONL");
  });

  it("chat mode includes spec fence instructions", () => {
    const prompt = buildSystemPrompt(testCatalog, { mode: "chat" });
    expect(prompt).toContain("```spec");
    expect(prompt).toContain("Respond naturally");
  });

  it("chat mode does NOT include ONLY JSONL", () => {
    const prompt = buildSystemPrompt(testCatalog, { mode: "chat" });
    expect(prompt).not.toContain("ONLY valid JSONL");
  });

  it("custom rules appear in output", () => {
    const prompt = buildSystemPrompt(testCatalog, {
      customRules: ["Always use dark theme", "Prefer vertical layouts"],
    });
    expect(prompt).toContain("Always use dark theme");
    expect(prompt).toContain("Prefer vertical layouts");
  });

  it("custom system replaces intro paragraph", () => {
    const prompt = buildSystemPrompt(testCatalog, {
      system: "You are a dashboard builder",
    });
    expect(prompt).toContain("You are a dashboard builder");
    expect(prompt).not.toContain("You are a UI generator");
  });

  it("includes all component names", () => {
    const prompt = buildSystemPrompt(testCatalog);
    expect(prompt).toContain("Button");
    expect(prompt).toContain("Text");
  });

  it("includes all action names", () => {
    const prompt = buildSystemPrompt(testCatalog);
    expect(prompt).toContain("submit");
  });

  it("default prompt uses default intro", () => {
    const prompt = buildSystemPrompt(testCatalog);
    expect(prompt).toContain("You are a UI generator");
  });

  it("includes confirm variant documentation", () => {
    const prompt = buildSystemPrompt(testCatalog);
    expect(prompt).toContain("confirm");
    expect(prompt).toContain('"variant": "destructive"');
    expect(prompt).toContain('"default" | "destructive"');
  });
});

describe("buildUserPrompt", () => {
  it("maxPromptLength truncates long prompt", () => {
    const result = buildUserPrompt("a".repeat(50), { maxPromptLength: 10 });
    expect(result).toContain("a".repeat(10));
    expect(result).not.toContain("a".repeat(11));
  });

  it("maxPromptLength undefined does not truncate", () => {
    const longPrompt = "a".repeat(100);
    const result = buildUserPrompt(longPrompt);
    expect(result).toContain(longPrompt);
  });

  it("refinement mode with non-empty spec includes patch instructions", () => {
    const spec = {
      root: "main",
      elements: { main: { type: "Container", props: {}, children: [] } },
    };
    const result = buildUserPrompt("Change the color", { currentSpec: spec });
    expect(result).toContain("already loaded");
    expect(result).toContain("ONLY the patches needed");
    expect(result).toContain('"op":"add"');
    expect(result).toContain('"op":"replace"');
    expect(result).toContain('"op":"remove"');
  });

  it("empty spec treated as fresh mode", () => {
    const spec = { root: "", elements: {} };
    const result = buildUserPrompt("Build a form", { currentSpec: spec });
    expect(result).toContain("Output /root first");
    expect(result).not.toContain("already loaded");
  });

  it("null currentSpec treated as fresh mode", () => {
    const result = buildUserPrompt("Build a form", { currentSpec: null });
    expect(result).toContain("Output /root first");
  });

  it("no options treated as fresh mode", () => {
    const result = buildUserPrompt("Build a form");
    expect(result).toContain("Output /root first");
  });

  it("stateContext included in both modes", () => {
    const result = buildUserPrompt("Build it", {
      stateContext: { user: "Alice" },
    });
    expect(result).toContain("STATE CONTEXT");
    expect(result).toContain("Alice");
  });

  it("stateContext included in refinement mode", () => {
    const spec = {
      root: "main",
      elements: { main: { type: "Container", props: {} } },
    };
    const result = buildUserPrompt("Update it", {
      currentSpec: spec,
      stateContext: { count: 5 },
    });
    expect(result).toContain("STATE CONTEXT");
    expect(result).toContain("already loaded");
  });
});
