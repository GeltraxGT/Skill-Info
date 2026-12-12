import { describe, it, expect } from "vitest";
import { z } from "zod";
import {
  defineCatalog,
  defineComponent,
  defineAction,
  buildSystemPrompt,
} from "../../src/catalog";

// ---------------------------------------------------------------------------
// Reference catalog
// ---------------------------------------------------------------------------

const catalog = defineCatalog({
  components: {
    Button: defineComponent({
      description: "A clickable button",
      props: z.object({
        label: z.string(),
        variant: z.enum(["default", "primary", "danger"]).optional(),
      }),
      events: ["click"],
    }),
    Input: defineComponent({
      description: "A text input field",
      props: z.object({
        placeholder: z.string().optional(),
        type: z.enum(["text", "email", "password"]).optional(),
      }),
      events: ["change"],
    }),
    Card: defineComponent({
      description: "A card container",
      props: z.object({
        title: z.string().optional(),
      }),
    }),
  },
  actions: {
    submitForm: defineAction({
      description: "Submit a form by ID",
      params: z.object({ formId: z.string() }),
    }),
  },
});

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("prompt regression", () => {
  // -------------------------------------------------------------------------
  // 1. Default prompt (generate mode)
  // -------------------------------------------------------------------------
  describe("default prompt (generate mode)", () => {
    const prompt = buildSystemPrompt(catalog);

    it("contains all component names", () => {
      expect(prompt).toContain("Button");
      expect(prompt).toContain("Input");
      expect(prompt).toContain("Card");
    });

    it("contains custom action name", () => {
      expect(prompt).toContain("submitForm");
    });

    it("contains built-in actions", () => {
      expect(prompt).toContain("setState");
      expect(prompt).toContain("pushState");
      expect(prompt).toContain("removeState");
    });

    it("contains expression docs", () => {
      expect(prompt).toContain("$state");
      expect(prompt).toContain("$bindState");
      expect(prompt).toContain("$item");
      expect(prompt).toContain("$index");
      expect(prompt).toContain("$template");
      expect(prompt).toContain("$computed");
      expect(prompt).toContain("$cond");
    });

    it("contains visibility docs", () => {
      expect(prompt).toContain("visible");
    });

    it("contains JSONL / JSON Patch / RFC 6902 references", () => {
      const hasJsonl = prompt.includes("JSONL");
      const hasJsonPatch = prompt.includes("JSON Patch");
      const hasRfc = prompt.includes("RFC 6902");
      expect(hasJsonl || hasJsonPatch || hasRfc).toBe(true);
    });

    it("does NOT contain spec code-fence instructions", () => {
      expect(prompt).not.toContain("```spec");
    });
  });

  // -------------------------------------------------------------------------
  // 2. Chat mode prompt
  // -------------------------------------------------------------------------
  describe("chat mode prompt", () => {
    const prompt = buildSystemPrompt(catalog, { mode: "chat" });

    it("contains code fence instructions", () => {
      const hasFence =
        prompt.includes("```spec") || prompt.includes("code fence");
      expect(hasFence).toBe(true);
    });

    it("contains all component names", () => {
      expect(prompt).toContain("Button");
      expect(prompt).toContain("Input");
      expect(prompt).toContain("Card");
    });

    it("contains guidance about responding conversationally", () => {
      const hasConversational =
        prompt.includes("Respond naturally") ||
        prompt.includes("conversational") ||
        prompt.includes("explain");
      expect(hasConversational).toBe(true);
    });
  });

  // -------------------------------------------------------------------------
  // 3. Custom rules
  // -------------------------------------------------------------------------
  describe("custom rules", () => {
    const prompt = buildSystemPrompt(catalog, {
      customRules: ["Use dark theme", "Prefer Card wrappers"],
    });

    it("includes each custom rule in the output", () => {
      expect(prompt).toContain("Use dark theme");
      expect(prompt).toContain("Prefer Card wrappers");
    });
  });

  // -------------------------------------------------------------------------
  // 4. Custom system
  // -------------------------------------------------------------------------
  describe("custom system", () => {
    const prompt = buildSystemPrompt(catalog, {
      system: "You are a dashboard builder",
    });

    it("includes the custom system string", () => {
      expect(prompt).toContain("You are a dashboard builder");
    });

    it("does NOT include the default system string", () => {
      expect(prompt).not.toContain("You are a UI generator");
    });
  });

  // -------------------------------------------------------------------------
  // 5. Prompt completeness
  // -------------------------------------------------------------------------
  describe("prompt completeness", () => {
    const prompt = buildSystemPrompt(catalog);

    it("contains prop names for each component", () => {
      // Button props
      expect(prompt).toContain("label");
      expect(prompt).toContain("variant");
      // Input props
      expect(prompt).toContain("placeholder");
      // Card props
      expect(prompt).toContain("title");
    });

    it("contains action param schemas", () => {
      expect(prompt).toContain("formId");
    });

    it("contains events documentation (the 'on' field)", () => {
      expect(prompt).toContain('"on"');
    });

    it("contains repeat documentation", () => {
      expect(prompt).toContain("repeat");
    });

    it("contains watch documentation", () => {
      expect(prompt).toContain("watch");
    });
  });
});
