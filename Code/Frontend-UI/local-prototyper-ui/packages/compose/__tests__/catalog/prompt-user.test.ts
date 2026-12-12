import { describe, it, expect } from "vitest";
import { buildUserPrompt } from "../../src/catalog";
import type { Spec } from "../../src/core/types";

describe("buildUserPrompt", () => {
  it("maxPromptLength truncates long prompts", () => {
    const longPrompt = "a".repeat(50);
    const result = buildUserPrompt(longPrompt, { maxPromptLength: 10 });
    expect(result).toContain("a".repeat(10));
    expect(result).not.toContain("a".repeat(11));
  });

  it("maxPromptLength undefined does not truncate", () => {
    const prompt = "a".repeat(50);
    const result = buildUserPrompt(prompt);
    expect(result).toContain("a".repeat(50));
  });

  it("maxPromptLength 0 does not truncate", () => {
    const prompt = "Hello world";
    const result = buildUserPrompt(prompt, { maxPromptLength: 0 });
    expect(result).toContain("Hello world");
  });

  it("refinement mode with non-empty spec includes patch instructions", () => {
    const spec: Spec = {
      root: "main",
      elements: { main: { type: "Button", props: { label: "Hi" } } },
    };
    const result = buildUserPrompt("Change the button", { currentSpec: spec });
    expect(result).toContain("already loaded");
    expect(result).toContain("ONLY the patches needed");
    expect(result).toContain('"op":"add"');
    expect(result).toContain('"op":"replace"');
    expect(result).toContain('"op":"remove"');
  });

  it("refinement mode with empty spec treated as fresh", () => {
    const spec: Spec = {
      root: "",
      elements: {},
    };
    const result = buildUserPrompt("Build a form", { currentSpec: spec });
    expect(result).not.toContain("already loaded");
    expect(result).toContain("Output /root first");
  });

  it("fresh mode includes progressive streaming reminder", () => {
    const result = buildUserPrompt("Build a dashboard");
    expect(result).toContain("Output /root first");
  });

  it("null currentSpec treated as fresh mode", () => {
    const result = buildUserPrompt("Build a form", { currentSpec: null });
    expect(result).toContain("Output /root first");
  });

  it("stateContext included in refinement mode", () => {
    const spec: Spec = {
      root: "main",
      elements: { main: { type: "Button", props: { label: "Hi" } } },
    };
    const result = buildUserPrompt("Update", {
      currentSpec: spec,
      stateContext: { user: "Alice" },
    });
    expect(result).toContain("STATE CONTEXT");
    expect(result).toContain("Alice");
  });

  it("stateContext included in fresh mode", () => {
    const result = buildUserPrompt("Build UI", {
      stateContext: { items: [1, 2, 3] },
    });
    expect(result).toContain("STATE CONTEXT");
    expect(result).toContain('"items"');
    expect(result).toContain("1,");
    expect(result).toContain("2,");
    expect(result).toContain("3");
  });
});
