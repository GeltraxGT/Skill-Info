import { describe, it, expect } from "vitest";
import { cn } from "../src/lib/utils";

describe("cn", () => {
  it("merges class names", () => {
    expect(cn("foo", "bar")).toBe("foo bar");
  });

  it("handles conditional classes", () => {
    expect(cn("base", false && "hidden", "active")).toBe("base active");
  });

  it("resolves Tailwind conflicts (last wins)", () => {
    expect(cn("p-4", "p-2")).toBe("p-2");
  });

  it("handles undefined and null values", () => {
    expect(cn("base", undefined, null, "end")).toBe("base end");
  });

  it("handles empty input", () => {
    expect(cn()).toBe("");
  });

  it("handles single class", () => {
    expect(cn("only")).toBe("only");
  });

  it("handles array input", () => {
    expect(cn(["foo", "bar"])).toBe("foo bar");
  });

  it("resolves complex Tailwind conflicts", () => {
    expect(cn("text-red-500", "text-blue-500")).toBe("text-blue-500");
  });

  it("handles object syntax", () => {
    expect(cn({ hidden: true, flex: false })).toBe("hidden");
  });

  it("combines mixed input types", () => {
    const result = cn("base", ["arr"], { obj: true }, undefined);
    expect(result).toBe("base arr obj");
  });

  it("resolves conflicting margins", () => {
    expect(cn("mx-4", "mx-2")).toBe("mx-2");
  });

  it("preserves non-conflicting classes", () => {
    expect(cn("flex", "items-center", "gap-2")).toBe("flex items-center gap-2");
  });

  it("handles empty strings", () => {
    expect(cn("", "foo", "")).toBe("foo");
  });

  it("handles duplicate Tailwind classes", () => {
    // tailwind-merge deduplicates Tailwind utility classes
    expect(cn("p-4", "p-4")).toBe("p-4");
  });
});
