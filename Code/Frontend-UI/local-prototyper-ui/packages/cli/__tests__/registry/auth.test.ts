import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  expandEnvVars,
  buildAuthHeaders,
  getRegistryConfig,
  buildRegistryUrl,
} from "../../src/registry/auth.js";
import { RegistryNotConfiguredError } from "../../src/registry/errors.js";

describe("expandEnvVars", () => {
  const originalEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it("expands a single env var", () => {
    process.env.ACME_TOKEN = "secret123";
    expect(expandEnvVars("Bearer ${ACME_TOKEN}")).toBe("Bearer secret123");
  });

  it("expands multiple env vars", () => {
    process.env.USER_NAME = "alice";
    process.env.USER_KEY = "key456";
    expect(expandEnvVars("${USER_NAME}:${USER_KEY}")).toBe("alice:key456");
  });

  it("returns string unchanged when no placeholders", () => {
    expect(expandEnvVars("plain-value")).toBe("plain-value");
  });

  it("throws on missing env var", () => {
    delete process.env.MISSING_VAR;
    expect(() => expandEnvVars("Bearer ${MISSING_VAR}")).toThrow(
      "Environment variable MISSING_VAR is not set",
    );
  });

  it("includes registry name in error message when provided", () => {
    delete process.env.MISSING_VAR;
    expect(() => expandEnvVars("${MISSING_VAR}", "@acme")).toThrow(
      "Environment variable MISSING_VAR is not set (required by registry @acme)",
    );
  });

  it("expands empty string env var", () => {
    process.env.EMPTY_VAR = "";
    expect(expandEnvVars("prefix-${EMPTY_VAR}-suffix")).toBe("prefix--suffix");
  });
});

describe("buildAuthHeaders", () => {
  const originalEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it("returns empty object when no headers", () => {
    expect(buildAuthHeaders({ url: "https://example.com" })).toEqual({});
  });

  it("returns empty object when headers is undefined", () => {
    expect(
      buildAuthHeaders({ url: "https://example.com", headers: undefined }),
    ).toEqual({});
  });

  it("expands env vars in header values", () => {
    process.env.ACME_TOKEN = "tok_abc";
    const result = buildAuthHeaders({
      url: "https://example.com",
      headers: { Authorization: "Bearer ${ACME_TOKEN}" },
    });
    expect(result).toEqual({ Authorization: "Bearer tok_abc" });
  });

  it("passes through headers without env vars", () => {
    const result = buildAuthHeaders({
      url: "https://example.com",
      headers: { "X-Custom": "static-value" },
    });
    expect(result).toEqual({ "X-Custom": "static-value" });
  });

  it("throws on missing env var in headers", () => {
    delete process.env.MISSING;
    expect(() =>
      buildAuthHeaders(
        {
          url: "https://example.com",
          headers: { Authorization: "Bearer ${MISSING}" },
        },
        "@acme",
      ),
    ).toThrow(
      "Environment variable MISSING is not set (required by registry @acme)",
    );
  });
});

describe("getRegistryConfig", () => {
  it("returns built-in @prototyper from empty registries", () => {
    const config = getRegistryConfig("@prototyper", {});
    expect(config.url).toBe("https://prototyper-ui.com/r/{name}.json");
    expect(config.headers).toBeUndefined();
  });

  it("returns user-configured string URL registry", () => {
    const registries = {
      "@acme": "https://registry.acme.com/r/{name}.json",
    };
    const config = getRegistryConfig("@acme", registries);
    expect(config.url).toBe("https://registry.acme.com/r/{name}.json");
    expect(config.headers).toBeUndefined();
  });

  it("returns user-configured object registry with headers", () => {
    const registries = {
      "@acme": {
        url: "https://registry.acme.com/r/{name}.json",
        headers: { Authorization: "Bearer ${ACME_TOKEN}" },
      },
    };
    const config = getRegistryConfig("@acme", registries);
    expect(config.url).toBe("https://registry.acme.com/r/{name}.json");
    expect(config.headers).toEqual({
      Authorization: "Bearer ${ACME_TOKEN}",
    });
  });

  it("user config overrides built-in for same namespace", () => {
    const registries = {
      "@prototyper": "https://custom.example.com/r/{name}.json",
    };
    const config = getRegistryConfig("@prototyper", registries);
    expect(config.url).toBe("https://custom.example.com/r/{name}.json");
  });

  it("throws RegistryNotConfiguredError for unknown namespace", () => {
    expect(() => getRegistryConfig("@unknown", {})).toThrow(
      RegistryNotConfiguredError,
    );
    expect(() => getRegistryConfig("@unknown", {})).toThrow(
      'Registry "@unknown" is not configured',
    );
  });
});

describe("buildRegistryUrl", () => {
  it("replaces {name} placeholder", () => {
    const config = { url: "https://prototyper-ui.com/r/{name}.json" };
    expect(buildRegistryUrl(config, "button")).toBe(
      "https://prototyper-ui.com/r/button.json",
    );
  });

  it("replaces multiple {name} placeholders", () => {
    const config = { url: "https://example.com/{name}/{name}.json" };
    expect(buildRegistryUrl(config, "card")).toBe(
      "https://example.com/card/card.json",
    );
  });

  it("returns URL unchanged when no {name} placeholder", () => {
    const config = { url: "https://example.com/static.json" };
    expect(buildRegistryUrl(config, "button")).toBe(
      "https://example.com/static.json",
    );
  });
});
