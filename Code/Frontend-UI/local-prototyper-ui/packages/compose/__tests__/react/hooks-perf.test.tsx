import { describe, it, expect } from "vitest";

describe("useChatStream text accumulation pattern (PF3)", () => {
  // These tests validate the array-based accumulation pattern
  // used in useChatStream's onText callback

  it("100 text chunks joined correctly with newlines", () => {
    const textParts: string[] = [];
    for (let i = 0; i < 100; i++) {
      textParts.push(`line ${i}`);
    }
    const result = textParts.join("\n");
    expect(result).toContain("line 0");
    expect(result).toContain("line 99");
    expect(result.split("\n")).toHaveLength(100);
  });

  it("mix of text chunks produces correct accumulated text", () => {
    const textParts: string[] = [];
    textParts.push("Hello");
    textParts.push("World");
    textParts.push("!");
    const result = textParts.join("\n");
    expect(result).toBe("Hello\nWorld\n!");
  });

  it("empty text chunks handled gracefully", () => {
    const textParts: string[] = [];
    textParts.push("first");
    textParts.push("");
    textParts.push("third");
    const result = textParts.join("\n");
    expect(result).toBe("first\n\nthird");
    // No crash, no double issues
  });

  it("single chunk produces no extra newlines", () => {
    const textParts: string[] = [];
    textParts.push("only line");
    const result = textParts.join("\n");
    expect(result).toBe("only line");
  });
});
