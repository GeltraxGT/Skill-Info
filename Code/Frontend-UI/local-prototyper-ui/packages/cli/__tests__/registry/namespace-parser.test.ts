import { describe, it, expect } from "vitest";
import { parseName, parseNames } from "../../src/registry/parser.js";

describe("parseName — namespace support", () => {
  it("parses a bare component name with default registry", () => {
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

  it("parses a namespaced name into registry + item", () => {
    expect(parseName("@acme/card")).toEqual({
      type: "namespaced",
      registry: "@acme",
      item: "card",
    });
  });

  it("parses a namespaced name with kebab-case item", () => {
    expect(parseName("@acme/number-field")).toEqual({
      type: "namespaced",
      registry: "@acme",
      item: "number-field",
    });
  });

  it("parses @prototyper namespace explicitly", () => {
    expect(parseName("@prototyper/button")).toEqual({
      type: "namespaced",
      registry: "@prototyper",
      item: "button",
    });
  });

  it("parses an HTTP URL with null registry", () => {
    const url = "http://localhost:3000/r/button.json";
    expect(parseName(url)).toEqual({
      type: "url",
      registry: null,
      item: url,
    });
  });

  it("parses an HTTPS URL with null registry", () => {
    const url = "https://prototyper-ui.com/r/button.json";
    expect(parseName(url)).toEqual({
      type: "url",
      registry: null,
      item: url,
    });
  });

  it("trims whitespace", () => {
    expect(parseName("  button  ")).toEqual({
      type: "bare",
      registry: "@prototyper",
      item: "button",
    });
  });

  it("trims whitespace around namespaced input", () => {
    expect(parseName("  @acme/card  ")).toEqual({
      type: "namespaced",
      registry: "@acme",
      item: "card",
    });
  });

  it("handles @ without / as a bare name", () => {
    // "@foo" without a slash is not a valid namespace — treated as bare
    expect(parseName("@foo")).toEqual({
      type: "bare",
      registry: "@prototyper",
      item: "@foo",
    });
  });

  it("handles double @ as namespaced", () => {
    // "@@ns/item" — starts with @ and has / so treated as namespaced
    expect(parseName("@@ns/item")).toEqual({
      type: "namespaced",
      registry: "@@ns",
      item: "item",
    });
  });

  it("handles empty string as bare", () => {
    expect(parseName("")).toEqual({
      type: "bare",
      registry: "@prototyper",
      item: "",
    });
  });
});

describe("parseNames — namespace support", () => {
  it("parses multiple names with correct registries", () => {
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
