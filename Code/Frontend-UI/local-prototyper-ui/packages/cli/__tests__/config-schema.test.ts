import { describe, it, expect } from "vitest";
import {
  parseConfig,
  safeParseConfig,
  defaultConfig,
  prototyperConfigSchema,
} from "../src/config-schema.js";

describe("config-schema", () => {
  describe("parseConfig", () => {
    it("parses a minimal config with defaults", () => {
      const config = parseConfig({});
      expect(config.$version).toBe("1.0");
      expect(config.aliases.proto).toBe("@/components/proto");
      expect(config.aliases.utils).toBe("@/lib/utils");
      expect(config.aliases.lib).toBe("@/lib");
      expect(config.aliases.hooks).toBe("@/hooks");
      expect(config.tailwind.css).toBe("app/globals.css");
      expect(config.ai.mcp).toBe(true);
      expect(config.ai.skills).toBe(true);
      expect(config.shadcn.extends).toBe(false);
    });

    it("parses a full config", () => {
      const config = parseConfig({
        $schema: "https://prototyper-ui.com/schema.json",
        $version: "1.0",
        aliases: {
          proto: "@/ui/proto",
          utils: "@/utils",
          lib: "@/lib",
          hooks: "@/hooks",
        },
        tailwind: { css: "src/styles/globals.css" },
        compose: {
          provider: "openai",
          endpoint: "/api/chat",
          catalog: "manual",
        },
        ai: { mcp: false, skills: false },
        shadcn: { extends: true },
      });

      expect(config.aliases.proto).toBe("@/ui/proto");
      expect(config.tailwind.css).toBe("src/styles/globals.css");
      expect(config.compose?.provider).toBe("openai");
      expect(config.compose?.endpoint).toBe("/api/chat");
      expect(config.compose?.catalog).toBe("manual");
      expect(config.ai.mcp).toBe(false);
      expect(config.shadcn.extends).toBe(true);
    });

    it("applies defaults for missing optional sections", () => {
      const config = parseConfig({
        tailwind: { css: "styles.css" },
      });
      expect(config.tailwind.css).toBe("styles.css");
      expect(config.aliases.proto).toBe("@/components/proto");
      expect(config.ai.mcp).toBe(true);
      expect(config.compose).toBeUndefined();
    });

    it("throws on invalid provider", () => {
      expect(() =>
        parseConfig({
          compose: { provider: "invalid" },
        }),
      ).toThrow();
    });

    it("throws on invalid catalog mode", () => {
      expect(() =>
        parseConfig({
          compose: { catalog: "invalid" },
        }),
      ).toThrow();
    });
  });

  describe("safeParseConfig", () => {
    it("returns config on valid input", () => {
      const config = safeParseConfig({});
      expect(config).not.toBeNull();
      expect(config!.$version).toBe("1.0");
    });

    it("returns null on invalid input", () => {
      const config = safeParseConfig({
        compose: { provider: "invalid" },
      });
      expect(config).toBeNull();
    });

    it("returns null on non-object input", () => {
      const config = safeParseConfig("string");
      expect(config).toBeNull();
    });
  });

  describe("defaultConfig", () => {
    it("returns defaults with no overrides", () => {
      const config = defaultConfig();
      expect(config.$version).toBe("1.0");
      expect(config.aliases.proto).toBe("@/components/proto");
    });

    it("applies overrides", () => {
      const config = defaultConfig({
        tailwind: { css: "custom.css" },
      });
      expect(config.tailwind.css).toBe("custom.css");
      expect(config.aliases.proto).toBe("@/components/proto");
    });
  });

  describe("$schema field", () => {
    it("accepts $schema string", () => {
      const config = parseConfig({
        $schema: "https://prototyper-ui.com/schema.json",
      });
      expect(config.$schema).toBe("https://prototyper-ui.com/schema.json");
    });

    it("accepts config without $schema", () => {
      const config = parseConfig({});
      expect(config.$schema).toBeUndefined();
    });
  });

  describe("compose section", () => {
    it("is optional", () => {
      const config = parseConfig({});
      expect(config.compose).toBeUndefined();
    });

    it("applies defaults when present", () => {
      const config = parseConfig({
        compose: {},
      });
      expect(config.compose?.provider).toBe("anthropic");
      expect(config.compose?.endpoint).toBe("/api/compose");
      expect(config.compose?.catalog).toBe("auto");
    });

    it("maps deprecated streamUI key to compose", () => {
      const config = parseConfig({
        streamUI: { provider: "openai" },
      });
      expect(config.compose?.provider).toBe("openai");
      expect(config.streamUI).toBeUndefined();
    });
  });

  describe("ai.endpoints defaults", () => {
    it("has default endpoints", () => {
      const config = parseConfig({});
      expect(config.ai.endpoints.docs).toBe("https://prototyper-ui.com/docs");
      expect(config.ai.endpoints.llms).toBe(
        "https://prototyper-ui.com/llms.txt",
      );
    });
  });

  describe("theme section", () => {
    it("is optional (undefined by default)", () => {
      const config = parseConfig({});
      expect(config.theme).toBeUndefined();
    });

    it("accepts valid theme values", () => {
      const config = parseConfig({
        theme: {
          hue: 265,
          chroma: 0.015,
          grayChroma: 0.007,
          radius: 8,
          font: "geist",
        },
      });
      expect(config.theme?.hue).toBe(265);
      expect(config.theme?.chroma).toBe(0.015);
      expect(config.theme?.grayChroma).toBe(0.007);
      expect(config.theme?.radius).toBe(8);
      expect(config.theme?.font).toBe("geist");
    });

    it("accepts partial theme (all fields optional)", () => {
      const config = parseConfig({
        theme: { hue: 200 },
      });
      expect(config.theme?.hue).toBe(200);
      expect(config.theme?.chroma).toBeUndefined();
      expect(config.theme?.font).toBeUndefined();
    });

    it("rejects hue out of range", () => {
      expect(() => parseConfig({ theme: { hue: 400 } })).toThrow();
    });

    it("rejects negative chroma", () => {
      expect(() => parseConfig({ theme: { chroma: -0.1 } })).toThrow();
    });

    it("rejects chroma above 0.4", () => {
      expect(() => parseConfig({ theme: { chroma: 0.5 } })).toThrow();
    });

    it("rejects grayChroma above 0.03", () => {
      expect(() => parseConfig({ theme: { grayChroma: 0.05 } })).toThrow();
    });

    it("rejects negative radius", () => {
      expect(() => parseConfig({ theme: { radius: -1 } })).toThrow();
    });
  });
});
