import { describe, it, expect } from "vitest";
import { PrototyperError } from "../src/errors.js";

describe("PrototyperError", () => {
  it("constructs with all fields", () => {
    const err = new PrototyperError(
      "globals.css not found",
      "CSS_NOT_FOUND",
      {
        searchedPaths: ["app/globals.css", "src/app/globals.css"],
        cwd: "/tmp/test",
      },
      "Create app/globals.css or set tailwind.css in prototyper.json",
    );

    expect(err.message).toBe("globals.css not found");
    expect(err.code).toBe("CSS_NOT_FOUND");
    expect(err.context).toEqual({
      searchedPaths: ["app/globals.css", "src/app/globals.css"],
      cwd: "/tmp/test",
    });
    expect(err.suggestion).toBe(
      "Create app/globals.css or set tailwind.css in prototyper.json",
    );
    expect(err.name).toBe("PrototyperError");
  });

  it("is instanceof Error", () => {
    const err = new PrototyperError("test", "TEST", {});
    expect(err).toBeInstanceOf(Error);
    expect(err).toBeInstanceOf(PrototyperError);
  });

  it("serializes to JSON correctly", () => {
    const err = new PrototyperError(
      "Component not found",
      "COMPONENT_NOT_FOUND",
      { name: "buttton", available: ["button", "card"] },
      "Did you mean: button?",
    );

    const json = err.toJSON();

    expect(json).toMatchObject({
      error: "Component not found",
      code: "COMPONENT_NOT_FOUND",
      context: { name: "buttton", available: ["button", "card"] },
      suggestion: "Did you mean: button?",
    });
    expect(json.timestamp).toBeDefined();
  });

  it("serializes to JSON without suggestion when not provided", () => {
    const err = new PrototyperError("Network error", "NETWORK_ERROR", {
      url: "https://example.com",
    });

    const json = err.toJSON();

    expect(json).toMatchObject({
      error: "Network error",
      code: "NETWORK_ERROR",
      context: { url: "https://example.com" },
    });
    expect(json).not.toHaveProperty("suggestion");
    expect(json.timestamp).toBeDefined();
  });

  it("JSON.stringify produces valid JSON", () => {
    const err = new PrototyperError(
      "Config missing",
      "CONFIG_NOT_FOUND",
      { cwd: "/tmp/test" },
      "Run init first",
    );

    const serialized = JSON.stringify(err.toJSON());
    const parsed = JSON.parse(serialized);

    expect(parsed.error).toBe("Config missing");
    expect(parsed.code).toBe("CONFIG_NOT_FOUND");
    expect(parsed.context.cwd).toBe("/tmp/test");
    expect(parsed.suggestion).toBe("Run init first");
  });

  it("formats human-readable output with suggestion", () => {
    const err = new PrototyperError(
      "globals.css not found",
      "CSS_NOT_FOUND",
      {},
      "Create app/globals.css",
    );

    const human = err.toHuman();
    expect(human).toContain("Error: globals.css not found");
    expect(human).toContain("Suggestion: Create app/globals.css");
  });

  it("formats human-readable output without suggestion", () => {
    const err = new PrototyperError("Network timeout", "TIMEOUT", {});

    const human = err.toHuman();
    expect(human).toBe("Error: Network timeout");
    expect(human).not.toContain("Suggestion:");
  });
});
