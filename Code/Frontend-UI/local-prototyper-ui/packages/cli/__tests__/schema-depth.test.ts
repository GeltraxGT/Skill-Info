import { describe, it, expect } from "vitest";
import {
  registryItemSchema,
  parseRegistryItem,
} from "../src/registry-schema.js";
import {
  parseConfig,
  safeParseConfig,
  CONFIG_MIGRATIONS,
  LATEST_CONFIG_VERSION,
} from "../src/config-schema.js";

// ---------------------------------------------------------------------------
// M4.1 — Registry Item Schema: discriminated union, name/desc constraints
// ---------------------------------------------------------------------------

describe("registry schema: discriminated file union", () => {
  const baseItem = {
    name: "my-component",
    type: "registry:ui" as const,
    files: [] as unknown[],
  };

  it("registry:file requires target", () => {
    const result = registryItemSchema.safeParse({
      ...baseItem,
      type: "registry:file",
      files: [
        { path: "config/env.ts", type: "registry:file", content: "export {}" },
      ],
    });
    expect(result.success).toBe(false);
  });

  it("registry:page requires target", () => {
    const result = registryItemSchema.safeParse({
      ...baseItem,
      type: "registry:page",
      files: [
        {
          path: "pages/about.tsx",
          type: "registry:page",
          content: "export default function About() {}",
        },
      ],
    });
    expect(result.success).toBe(false);
  });

  it("registry:file with target succeeds", () => {
    const result = registryItemSchema.safeParse({
      ...baseItem,
      type: "registry:file",
      files: [
        {
          path: "config/env.ts",
          type: "registry:file",
          target: "src/config/env.ts",
          content: "export {}",
        },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("registry:page with target succeeds", () => {
    const result = registryItemSchema.safeParse({
      ...baseItem,
      type: "registry:page",
      files: [
        {
          path: "pages/about.tsx",
          type: "registry:page",
          target: "app/about/page.tsx",
          content: "export default function About() {}",
        },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("registry:ui does not require target", () => {
    const result = registryItemSchema.safeParse({
      ...baseItem,
      files: [
        { path: "ui/button.tsx", type: "registry:ui", content: "export {}" },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("registry:ui allows optional target", () => {
    const result = registryItemSchema.safeParse({
      ...baseItem,
      files: [
        {
          path: "ui/button.tsx",
          type: "registry:ui",
          target: "components/button.tsx",
          content: "export {}",
        },
      ],
    });
    expect(result.success).toBe(true);
  });
});

describe("registry schema: component name validation", () => {
  const validItem = (name: string) => ({
    name,
    type: "registry:ui",
    files: [{ path: "ui/x.tsx", type: "registry:ui", content: "x" }],
  });

  it("rejects empty name", () => {
    const result = registryItemSchema.safeParse(validItem(""));
    expect(result.success).toBe(false);
  });

  it("rejects name exceeding 100 characters", () => {
    const longName = "a" + "b".repeat(100);
    expect(longName.length).toBe(101);
    const result = registryItemSchema.safeParse(validItem(longName));
    expect(result.success).toBe(false);
  });

  it("accepts name at exactly 100 characters", () => {
    const name = "a" + "b".repeat(99);
    expect(name.length).toBe(100);
    const result = registryItemSchema.safeParse(validItem(name));
    expect(result.success).toBe(true);
  });

  it("rejects name with invalid characters (underscores)", () => {
    const result = registryItemSchema.safeParse(validItem("my_component"));
    expect(result.success).toBe(false);
  });

  it("rejects name with dots", () => {
    const result = registryItemSchema.safeParse(validItem("my.component"));
    expect(result.success).toBe(false);
  });

  it("rejects name starting with hyphen", () => {
    const result = registryItemSchema.safeParse(validItem("-button"));
    expect(result.success).toBe(false);
  });

  it("accepts valid kebab-case name", () => {
    const result = registryItemSchema.safeParse(validItem("alert-dialog"));
    expect(result.success).toBe(true);
  });
});

describe("registry schema: description max length", () => {
  const baseItem = (description: string) => ({
    name: "button",
    type: "registry:ui",
    description,
    files: [{ path: "ui/button.tsx", type: "registry:ui", content: "x" }],
  });

  it("accepts description at 500 characters", () => {
    const result = registryItemSchema.safeParse(baseItem("x".repeat(500)));
    expect(result.success).toBe(true);
  });

  it("rejects description exceeding 500 characters", () => {
    const result = registryItemSchema.safeParse(baseItem("x".repeat(501)));
    expect(result.success).toBe(false);
  });
});

describe("registry schema: dependency format validation", () => {
  const baseItem = (deps: string[]) => ({
    name: "button",
    type: "registry:ui",
    dependencies: deps,
    files: [{ path: "ui/button.tsx", type: "registry:ui", content: "x" }],
  });

  it("accepts valid unscoped package", () => {
    const result = registryItemSchema.safeParse(baseItem(["react"]));
    expect(result.success).toBe(true);
  });

  it("accepts valid scoped package", () => {
    const result = registryItemSchema.safeParse(baseItem(["@base-ui/react"]));
    expect(result.success).toBe(true);
  });

  it("accepts package with version specifier", () => {
    const result = registryItemSchema.safeParse(baseItem(["clsx@^2.0.0"]));
    expect(result.success).toBe(true);
  });

  it("rejects package name starting with uppercase", () => {
    const result = registryItemSchema.safeParse(baseItem(["React"]));
    expect(result.success).toBe(false);
  });

  it("rejects empty string as dependency", () => {
    const result = registryItemSchema.safeParse(baseItem([""]));
    expect(result.success).toBe(false);
  });

  it("validates devDependencies the same way", () => {
    const result = registryItemSchema.safeParse({
      name: "button",
      type: "registry:ui",
      devDependencies: ["Invalid-Package"],
      files: [{ path: "ui/button.tsx", type: "registry:ui", content: "x" }],
    });
    expect(result.success).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// M4.2 — Config Schema: strict mode, version migration
// ---------------------------------------------------------------------------

describe("config schema: strict mode rejects unknown fields", () => {
  it("rejects unknown top-level fields", () => {
    const result = safeParseConfig({
      unknownField: "value",
    });
    expect(result).toBeNull();
  });

  it("rejects typo in known field name", () => {
    const result = safeParseConfig({
      tailwinds: { css: "app/globals.css" }, // typo: tailwinds vs tailwind
    });
    expect(result).toBeNull();
  });

  it("accepts valid config with all known fields", () => {
    const result = safeParseConfig({
      $schema: "https://prototyper-ui.com/schema.json",
      $version: "1.0",
      aliases: {
        proto: "@/components/proto",
        utils: "@/lib/utils",
        lib: "@/lib",
        hooks: "@/hooks",
      },
      tailwind: { css: "app/globals.css" },
      compose: { provider: "anthropic" },
      ai: { mcp: true },
      shadcn: { extends: false },
      theme: { hue: 265 },
    });
    expect(result).not.toBeNull();
  });
});

describe("config schema: version migration framework", () => {
  it("CONFIG_MIGRATIONS has 1.0 and 1.1 entries", () => {
    expect(CONFIG_MIGRATIONS["1.0"]).toBeDefined();
    expect(CONFIG_MIGRATIONS["1.1"]).toBeDefined();
  });

  it("1.0 migration is identity", () => {
    const input = { $version: "1.0", aliases: {} };
    expect(CONFIG_MIGRATIONS["1.0"](input)).toEqual(input);
  });

  it("1.1 migration transforms streamUI to compose", () => {
    const input = {
      $version: "1.0",
      streamUI: { provider: "openai", endpoint: "/api/chat", catalog: "auto" },
    };
    const migrated = CONFIG_MIGRATIONS["1.1"](input);
    expect(migrated.compose).toEqual(input.streamUI);
    expect(migrated.streamUI).toBeUndefined();
  });

  it("1.1 migration preserves compose if already set", () => {
    const input = {
      streamUI: { provider: "openai" },
      compose: { provider: "anthropic" },
    };
    const migrated = CONFIG_MIGRATIONS["1.1"](input);
    expect(migrated.compose).toEqual({ provider: "anthropic" });
  });

  it("LATEST_CONFIG_VERSION is defined", () => {
    expect(LATEST_CONFIG_VERSION).toBe("1.2");
  });

  it("schema transform maps streamUI → compose at parse time", () => {
    const config = parseConfig({
      streamUI: { provider: "openai" },
    });
    expect(config.compose?.provider).toBe("openai");
    expect(config.streamUI).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// M4.3 — Registry Schema: validates registry item parsing.
// ---------------------------------------------------------------------------

describe("registry schema: strict mode (via import)", () => {
  it("parseRegistryItem rejects invalid items with clear error", () => {
    expect(() => parseRegistryItem({ name: "bad" }, "bad")).toThrow(
      'Invalid registry response for "bad"',
    );
  });
});
