import { describe, it, expect } from "vitest";
import {
  registryAuthorSchema,
  registryAuthorItemSchema,
  registryAuthorFileSchema,
} from "../src/registry-author-schema.js";

describe("registryAuthorFileSchema", () => {
  it("accepts a valid file entry", () => {
    const result = registryAuthorFileSchema.safeParse({
      path: "src/components/button.tsx",
      type: "registry:ui",
    });
    expect(result.success).toBe(true);
  });

  it("defaults type to registry:ui", () => {
    const result = registryAuthorFileSchema.safeParse({
      path: "src/components/button.tsx",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.type).toBe("registry:ui");
    }
  });

  it("rejects empty path", () => {
    const result = registryAuthorFileSchema.safeParse({
      path: "",
      type: "registry:ui",
    });
    expect(result.success).toBe(false);
  });
});

describe("registryAuthorItemSchema", () => {
  const validItem = {
    name: "fancy-card",
    type: "registry:ui",
    description: "A fancy card",
    dependencies: ["framer-motion"],
    files: [{ path: "src/components/fancy-card.tsx", type: "registry:ui" }],
  };

  it("accepts a valid item", () => {
    const result = registryAuthorItemSchema.safeParse(validItem);
    expect(result.success).toBe(true);
  });

  it("rejects missing name", () => {
    const { name, ...rest } = validItem;
    const result = registryAuthorItemSchema.safeParse(rest);
    expect(result.success).toBe(false);
  });

  it("rejects uppercase name", () => {
    const result = registryAuthorItemSchema.safeParse({
      ...validItem,
      name: "FancyCard",
    });
    expect(result.success).toBe(false);
  });

  it("rejects name starting with number", () => {
    const result = registryAuthorItemSchema.safeParse({
      ...validItem,
      name: "1card",
    });
    expect(result.success).toBe(false);
  });

  it("rejects name with spaces", () => {
    const result = registryAuthorItemSchema.safeParse({
      ...validItem,
      name: "fancy card",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty files array", () => {
    const result = registryAuthorItemSchema.safeParse({
      ...validItem,
      files: [],
    });
    expect(result.success).toBe(false);
  });

  it("defaults optional arrays to empty", () => {
    const result = registryAuthorItemSchema.safeParse({
      name: "card",
      files: [{ path: "src/card.tsx" }],
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.dependencies).toEqual([]);
      expect(result.data.devDependencies).toEqual([]);
      expect(result.data.registryDependencies).toEqual([]);
      expect(result.data.description).toBe("");
      expect(result.data.type).toBe("registry:ui");
    }
  });

  it("catalog is optional", () => {
    const result = registryAuthorItemSchema.safeParse({
      name: "card",
      files: [{ path: "src/card.tsx" }],
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.catalog).toBeUndefined();
    }
  });

  it("accepts catalog with defaults", () => {
    const result = registryAuthorItemSchema.safeParse({
      name: "card",
      files: [{ path: "src/card.tsx" }],
      catalog: {},
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.catalog).toEqual({
        props: {},
        events: [],
        slots: [],
        example: {},
      });
    }
  });

  it("accepts catalog with full data", () => {
    const result = registryAuthorItemSchema.safeParse({
      name: "card",
      files: [{ path: "src/card.tsx" }],
      catalog: {
        props: { type: "object", properties: { title: { type: "string" } } },
        events: ["click"],
        slots: ["header"],
        example: { title: "Hello" },
      },
    });
    expect(result.success).toBe(true);
  });
});

describe("registryAuthorSchema", () => {
  const validRegistry = {
    name: "acme-components",
    homepage: "https://acme.com",
    items: [
      {
        name: "fancy-card",
        type: "registry:ui",
        files: [{ path: "src/components/fancy-card.tsx" }],
      },
    ],
  };

  it("accepts a valid registry", () => {
    const result = registryAuthorSchema.safeParse(validRegistry);
    expect(result.success).toBe(true);
  });

  it("rejects missing name", () => {
    const { name, ...rest } = validRegistry;
    const result = registryAuthorSchema.safeParse(rest);
    expect(result.success).toBe(false);
  });

  it("rejects empty name", () => {
    const result = registryAuthorSchema.safeParse({
      ...validRegistry,
      name: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty items", () => {
    const result = registryAuthorSchema.safeParse({
      ...validRegistry,
      items: [],
    });
    expect(result.success).toBe(false);
  });

  it("homepage is optional", () => {
    const { homepage, ...rest } = validRegistry;
    const result = registryAuthorSchema.safeParse(rest);
    expect(result.success).toBe(true);
  });

  it("rejects invalid homepage URL", () => {
    const result = registryAuthorSchema.safeParse({
      ...validRegistry,
      homepage: "not-a-url",
    });
    expect(result.success).toBe(false);
  });

  it("accepts multiple items", () => {
    const result = registryAuthorSchema.safeParse({
      ...validRegistry,
      items: [
        { name: "card", files: [{ path: "src/card.tsx" }] },
        { name: "button", files: [{ path: "src/button.tsx" }] },
      ],
    });
    expect(result.success).toBe(true);
  });
});
