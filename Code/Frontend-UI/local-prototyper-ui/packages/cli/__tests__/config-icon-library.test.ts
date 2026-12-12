import { describe, it, expect } from "vitest";
import { parseConfig, safeParseConfig } from "../src/config-schema.js";
import { ICON_LIBRARY_NAMES } from "../src/icons/index.js";
import { PRESET_NAMES } from "../src/preset/index.js";

describe("config schema — iconLibrary", () => {
  it("accepts config without iconLibrary (undefined by default)", () => {
    const config = parseConfig({});
    expect(config.iconLibrary).toBeUndefined();
  });

  for (const lib of ICON_LIBRARY_NAMES) {
    it(`accepts iconLibrary: "${lib}"`, () => {
      const config = parseConfig({ iconLibrary: lib });
      expect(config.iconLibrary).toBe(lib);
    });
  }

  it("rejects an invalid iconLibrary value", () => {
    expect(() => parseConfig({ iconLibrary: "nonexistent" })).toThrow();
  });

  it("safeParseConfig returns null for invalid iconLibrary", () => {
    const config = safeParseConfig({ iconLibrary: "bad-lib" });
    expect(config).toBeNull();
  });
});

describe("config schema — preset", () => {
  it("accepts config without preset (undefined by default)", () => {
    const config = parseConfig({});
    expect(config.preset).toBeUndefined();
  });

  for (const preset of PRESET_NAMES) {
    it(`accepts preset: "${preset}"`, () => {
      const config = parseConfig({ preset });
      expect(config.preset).toBe(preset);
    });
  }

  it("rejects an invalid preset value", () => {
    expect(() => parseConfig({ preset: "nonexistent" })).toThrow();
  });

  it("safeParseConfig returns null for invalid preset", () => {
    const config = safeParseConfig({ preset: "bad-preset" });
    expect(config).toBeNull();
  });
});

describe("config schema — iconLibrary + preset together", () => {
  it("accepts both iconLibrary and preset", () => {
    const config = parseConfig({
      iconLibrary: "tabler",
      preset: "mono",
    });
    expect(config.iconLibrary).toBe("tabler");
    expect(config.preset).toBe("mono");
  });

  it("iconLibrary and preset are independent of other fields", () => {
    const config = parseConfig({
      iconLibrary: "heroicons",
      preset: "vibrant",
      tailwind: { css: "styles/globals.css" },
      theme: { hue: 200 },
    });
    expect(config.iconLibrary).toBe("heroicons");
    expect(config.preset).toBe("vibrant");
    expect(config.tailwind.css).toBe("styles/globals.css");
    expect(config.theme?.hue).toBe(200);
  });
});
