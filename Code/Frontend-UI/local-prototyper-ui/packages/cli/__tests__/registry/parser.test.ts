import { describe, it, expect } from "vitest";
import { parseName, parseNames } from "../../src/registry/parser.js";

describe("parseName", () => {
  it("parses a bare component name", () => {
    expect(parseName("button")).toEqual({
      type: "bare",
      registry: "@prototyper",
      item: "button",
    });
  });

  it("parses a kebab-case bare name", () => {
    expect(parseName("number-field")).toEqual({
      type: "bare",
      registry: "@prototyper",
      item: "number-field",
    });
  });

  it("parses an HTTP URL", () => {
    const url = "http://localhost:3000/r/button.json";
    expect(parseName(url)).toEqual({ type: "url", registry: null, item: url });
  });

  it("parses an HTTPS URL", () => {
    const url = "https://prototyper-ui.com/r/button.json";
    expect(parseName(url)).toEqual({ type: "url", registry: null, item: url });
  });

  it("parses a namespaced name", () => {
    expect(parseName("@acme/button")).toEqual({
      type: "namespaced",
      registry: "@acme",
      item: "button",
    });
  });

  it("trims whitespace", () => {
    expect(parseName("  button  ")).toEqual({
      type: "bare",
      registry: "@prototyper",
      item: "button",
    });
  });
});

describe("parseNames", () => {
  it("parses multiple names", () => {
    const result = parseNames([
      "button",
      "https://example.com/r/input.json",
      "@acme/card",
    ]);
    expect(result).toEqual([
      { type: "bare", registry: "@prototyper", item: "button" },
      {
        type: "url",
        registry: null,
        item: "https://example.com/r/input.json",
      },
      { type: "namespaced", registry: "@acme", item: "card" },
    ]);
  });

  it("returns empty array for empty input", () => {
    expect(parseNames([])).toEqual([]);
  });
});
