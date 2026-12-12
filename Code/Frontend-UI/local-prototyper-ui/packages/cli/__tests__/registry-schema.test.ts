import { describe, it, expect } from "vitest";
import {
  registryItemSchema,
  parseRegistryItem,
} from "../src/registry-schema.js";
import { isSafeTarget } from "../src/safe-path.js";

/**
 * Registry JSON schema validation tests — validates the Zod schema contract
 * between the CLI and registry server responses.
 */

// ---------------------------------------------------------------------------
// Valid items
// ---------------------------------------------------------------------------

describe("registry schema validation", () => {
  it("validates a complete valid component", () => {
    const item = {
      name: "button",
      type: "registry:ui",
      dependencies: ["@base-ui/react"],
      devDependencies: [],
      registryDependencies: [],
      files: [
        {
          path: "ui/button.tsx",
          type: "registry:ui",
          content: '"use client";\nexport function Button() {}',
        },
      ],
    };
    const result = registryItemSchema.safeParse(item);
    expect(result.success).toBe(true);
  });

  it("validates a registry:lib item", () => {
    const item = {
      name: "utils",
      type: "registry:lib",
      dependencies: ["clsx"],
      files: [
        {
          path: "lib/utils.ts",
          type: "registry:lib",
          content: "export function cn() {}",
        },
      ],
    };
    const result = registryItemSchema.safeParse(item);
    expect(result.success).toBe(true);
  });

  it("validates a registry:style item", () => {
    const item = {
      name: "prototyper-tokens",
      type: "registry:style",
      files: [
        {
          path: "styles/tokens.css",
          type: "registry:style",
          content: ":root { --color: red; }",
        },
      ],
    };
    const result = registryItemSchema.safeParse(item);
    expect(result.success).toBe(true);
  });

  // -----------------------------------------------------------------------
  // Missing fields
  // -----------------------------------------------------------------------

  it("rejects missing name", () => {
    const result = registryItemSchema.safeParse({
      type: "registry:ui",
      files: [{ path: "ui/x.tsx", content: "x", type: "registry:ui" }],
      dependencies: [],
      registryDependencies: [],
    });
    expect(result.success).toBe(false);
  });

  it("rejects null files", () => {
    const result = registryItemSchema.safeParse({
      name: "button",
      type: "registry:ui",
      dependencies: [],
      registryDependencies: [],
      files: null,
    });
    expect(result.success).toBe(false);
  });

  it("rejects missing files", () => {
    const result = registryItemSchema.safeParse({
      name: "button",
      type: "registry:ui",
      dependencies: [],
      registryDependencies: [],
    });
    expect(result.success).toBe(false);
  });

  // -----------------------------------------------------------------------
  // Invalid type
  // -----------------------------------------------------------------------

  it("rejects invalid type", () => {
    const result = registryItemSchema.safeParse({
      name: "button",
      type: "invalid:type",
      dependencies: [],
      registryDependencies: [],
      files: [{ path: "ui/x.tsx", content: "x", type: "invalid:type" }],
    });
    expect(result.success).toBe(false);
  });

  // -----------------------------------------------------------------------
  // Extra fields pass (additionalProperties allowed)
  // -----------------------------------------------------------------------

  it("allows extra fields", () => {
    const item = {
      name: "button",
      type: "registry:ui",
      dependencies: [],
      files: [
        {
          path: "ui/button.tsx",
          type: "registry:ui",
          content: "export function Button() {}",
        },
      ],
      customField: "hello",
      anotherField: 42,
    };
    const result = registryItemSchema.safeParse(item);
    expect(result.success).toBe(true);
  });

  // -----------------------------------------------------------------------
  // Invalid name format
  // -----------------------------------------------------------------------

  it("rejects name with uppercase letters", () => {
    const result = registryItemSchema.safeParse({
      name: "Button",
      type: "registry:ui",
      files: [{ path: "ui/button.tsx", type: "registry:ui", content: "x" }],
    });
    expect(result.success).toBe(false);
  });

  it("rejects name starting with number", () => {
    const result = registryItemSchema.safeParse({
      name: "1button",
      type: "registry:ui",
      files: [{ path: "ui/button.tsx", type: "registry:ui", content: "x" }],
    });
    expect(result.success).toBe(false);
  });

  // -----------------------------------------------------------------------
  // Optional fields default correctly
  // -----------------------------------------------------------------------

  it("defaults optional arrays to empty", () => {
    const item = {
      name: "button",
      type: "registry:ui",
      files: [
        {
          path: "ui/button.tsx",
          type: "registry:ui",
          content: "export function Button() {}",
        },
      ],
    };
    const result = registryItemSchema.safeParse(item);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.dependencies).toEqual([]);
      expect(result.data.devDependencies).toEqual([]);
      expect(result.data.registryDependencies).toEqual([]);
    }
  });

  // -----------------------------------------------------------------------
  // File path validation (ties to safe-path)
  // -----------------------------------------------------------------------

  it("file with traversal path fails safe-path check", () => {
    const file = { path: "../../etc/passwd", content: "evil" };
    expect(isSafeTarget(file.path, "/tmp/project")).toBe(false);
  });

  it("file with valid path passes safe-path check", () => {
    const file = { path: "ui/button.tsx", content: "code" };
    expect(isSafeTarget(file.path, "/tmp/project")).toBe(true);
  });

  // -----------------------------------------------------------------------
  // Non-object inputs
  // -----------------------------------------------------------------------

  it("rejects null", () => {
    expect(registryItemSchema.safeParse(null).success).toBe(false);
  });

  it("rejects string", () => {
    expect(registryItemSchema.safeParse("button").success).toBe(false);
  });

  it("rejects number", () => {
    expect(registryItemSchema.safeParse(42).success).toBe(false);
  });

  // -----------------------------------------------------------------------
  // parseRegistryItem helper
  // -----------------------------------------------------------------------

  it("parseRegistryItem returns validated data on valid input", () => {
    const item = {
      name: "button",
      type: "registry:ui",
      files: [
        {
          path: "ui/button.tsx",
          type: "registry:ui",
          content: "export function Button() {}",
        },
      ],
    };
    const result = parseRegistryItem(item, "button");
    expect(result.name).toBe("button");
    expect(result.dependencies).toEqual([]);
  });

  it("parseRegistryItem throws descriptive error on invalid input", () => {
    expect(() => parseRegistryItem({}, "bad-component")).toThrow(
      'Invalid registry response for "bad-component"',
    );
  });
});
