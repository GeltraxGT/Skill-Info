import { describe, it, expect } from "vitest";
import {
  parseConfig,
  safeParseConfig,
  BUILTIN_REGISTRIES,
} from "../../src/config-schema.js";

describe("config-schema — registries", () => {
  describe("BUILTIN_REGISTRIES", () => {
    it("includes @prototyper", () => {
      expect(BUILTIN_REGISTRIES["@prototyper"]).toBe(
        "https://prototyper-ui.com/r/{name}.json",
      );
    });
  });

  describe("registries field", () => {
    it("is optional — defaults to undefined when omitted", () => {
      const config = parseConfig({});
      expect(config.registries).toBeUndefined();
    });

    it("accepts string URL values", () => {
      const config = parseConfig({
        registries: {
          "@acme": "https://registry.acme.com/r/{name}.json",
        },
      });
      expect(config.registries).toEqual({
        "@acme": "https://registry.acme.com/r/{name}.json",
      });
    });

    it("accepts object values with url and headers", () => {
      const config = parseConfig({
        registries: {
          "@acme": {
            url: "https://registry.acme.com/r/{name}.json",
            headers: {
              Authorization: "Bearer ${ACME_TOKEN}",
            },
          },
        },
      });
      expect(config.registries).toEqual({
        "@acme": {
          url: "https://registry.acme.com/r/{name}.json",
          headers: { Authorization: "Bearer ${ACME_TOKEN}" },
        },
      });
    });

    it("accepts object values with url only (no headers)", () => {
      const config = parseConfig({
        registries: {
          "@acme": {
            url: "https://registry.acme.com/r/{name}.json",
          },
        },
      });
      expect(config.registries).toEqual({
        "@acme": {
          url: "https://registry.acme.com/r/{name}.json",
        },
      });
    });

    it("accepts multiple registries", () => {
      const config = parseConfig({
        registries: {
          "@acme": "https://registry.acme.com/r/{name}.json",
          "@internal": {
            url: "https://internal.corp/r/{name}.json",
            headers: { "X-Api-Key": "${INTERNAL_KEY}" },
          },
        },
      });
      expect(Object.keys(config.registries!)).toHaveLength(2);
    });

    it("rejects keys that do not start with @", () => {
      const result = safeParseConfig({
        registries: {
          acme: "https://registry.acme.com/r/{name}.json",
        },
      });
      expect(result).toBeNull();
    });

    it("rejects URL values that are not http/https", () => {
      const result = safeParseConfig({
        registries: {
          "@acme": "ftp://registry.acme.com/r/{name}.json",
        },
      });
      expect(result).toBeNull();
    });

    it("rejects object values with non-http/https url", () => {
      const result = safeParseConfig({
        registries: {
          "@acme": {
            url: "not-a-url",
          },
        },
      });
      expect(result).toBeNull();
    });
  });
});
