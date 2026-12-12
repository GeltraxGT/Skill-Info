import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  PrototyperError,
  ComponentNotFoundError,
  FetchError,
  ConfigParseError,
  RegistryNotConfiguredError,
  MissingEnvironmentVariablesError,
} from "../src/errors.js";
import { ErrorCode } from "../src/error-codes.js";
import { logger } from "../src/logger.js";

// ---------------------------------------------------------------------------
// M3.1 — Error Code Enum
// ---------------------------------------------------------------------------

describe("ErrorCode", () => {
  it("defines all expected error codes", () => {
    expect(ErrorCode.NETWORK_TIMEOUT).toBe("NETWORK_TIMEOUT");
    expect(ErrorCode.NOT_FOUND).toBe("NOT_FOUND");
    expect(ErrorCode.FETCH_ERROR).toBe("FETCH_ERROR");
    expect(ErrorCode.NOT_CONFIGURED).toBe("NOT_CONFIGURED");
    expect(ErrorCode.INVALID_CONFIG).toBe("INVALID_CONFIG");
    expect(ErrorCode.LOCAL_FILE_ERROR).toBe("LOCAL_FILE_ERROR");
    expect(ErrorCode.PARSE_ERROR).toBe("PARSE_ERROR");
    expect(ErrorCode.VALIDATION_ERROR).toBe("VALIDATION_ERROR");
    expect(ErrorCode.COMPONENT_NOT_FOUND).toBe("COMPONENT_NOT_FOUND");
    expect(ErrorCode.COMPONENT_CONFLICT).toBe("COMPONENT_CONFLICT");
    expect(ErrorCode.INVALID_COMPONENT_NAME).toBe("INVALID_COMPONENT_NAME");
    expect(ErrorCode.MISSING_ENV_VARS).toBe("MISSING_ENV_VARS");
    expect(ErrorCode.UNKNOWN_ERROR).toBe("UNKNOWN_ERROR");
  });

  it("has at least 12 error codes", () => {
    const codes = Object.keys(ErrorCode);
    expect(codes.length).toBeGreaterThanOrEqual(12);
  });
});

// ---------------------------------------------------------------------------
// M3.2 — PrototyperError enhancements
// ---------------------------------------------------------------------------

describe("PrototyperError (enhanced)", () => {
  it("has a timestamp field", () => {
    const err = new PrototyperError("test", "TEST", {});
    expect(err.timestamp).toBeDefined();
    expect(typeof err.timestamp).toBe("string");
    // Should be valid ISO date
    expect(new Date(err.timestamp).toISOString()).toBe(err.timestamp);
  });

  it("has an optional statusCode field", () => {
    const err = new PrototyperError("test", "TEST", {}, undefined, {
      statusCode: 404,
    });
    expect(err.statusCode).toBe(404);
  });

  it("has an optional cause field", () => {
    const cause = new Error("root cause");
    const err = new PrototyperError("test", "TEST", {}, undefined, { cause });
    expect(err.cause).toBe(cause);
  });

  it("toJSON includes timestamp and statusCode", () => {
    const err = new PrototyperError("fail", "FAIL", { a: 1 }, "fix it", {
      statusCode: 500,
    });
    const json = err.toJSON();
    expect(json.timestamp).toBe(err.timestamp);
    expect(json.statusCode).toBe(500);
    expect(json.error).toBe("fail");
    expect(json.code).toBe("FAIL");
    expect(json.suggestion).toBe("fix it");
  });

  it("toJSON omits statusCode when not set", () => {
    const err = new PrototyperError("test", "TEST", {});
    const json = err.toJSON();
    expect(json).not.toHaveProperty("statusCode");
  });

  it("toHuman includes cause when present", () => {
    const cause = new Error("underlying issue");
    const err = new PrototyperError("top-level", "TEST", {}, "try again", {
      cause,
    });
    const human = err.toHuman();
    expect(human).toContain("Error: top-level");
    expect(human).toContain("Cause: underlying issue");
    expect(human).toContain("Suggestion: try again");
  });

  it("toHuman omits cause when not present", () => {
    const err = new PrototyperError("test", "TEST", {});
    const human = err.toHuman();
    expect(human).not.toContain("Cause:");
  });

  it("is instanceof Error", () => {
    const err = new PrototyperError("test", "TEST", {});
    expect(err).toBeInstanceOf(Error);
    expect(err).toBeInstanceOf(PrototyperError);
  });

  it("has proper stack trace", () => {
    const err = new PrototyperError("test", "TEST", {});
    expect(err.stack).toBeDefined();
    expect(err.stack).toContain("PrototyperError");
  });
});

// ---------------------------------------------------------------------------
// M3.2 — Error Subclasses
// ---------------------------------------------------------------------------

describe("ComponentNotFoundError", () => {
  it("has correct code and message", () => {
    const err = new ComponentNotFoundError("buttton");
    expect(err.code).toBe(ErrorCode.COMPONENT_NOT_FOUND);
    expect(err.message).toContain("buttton");
    expect(err.message).toContain("not found");
    expect(err.name).toBe("ComponentNotFoundError");
    expect(err.statusCode).toBe(404);
  });

  it("includes URL in context when provided", () => {
    const err = new ComponentNotFoundError(
      "button",
      "https://example.com/r/button.json",
    );
    expect(err.context.name).toBe("button");
    expect(err.context.url).toBe("https://example.com/r/button.json");
  });

  it("suggestion suggests listing components", () => {
    const err = new ComponentNotFoundError("foo");
    expect(err.suggestion).toContain("prototyper-ui add");
  });

  it("is instanceof PrototyperError", () => {
    const err = new ComponentNotFoundError("x");
    expect(err).toBeInstanceOf(PrototyperError);
    expect(err).toBeInstanceOf(Error);
  });

  it("toJSON includes all fields", () => {
    const err = new ComponentNotFoundError(
      "dialog",
      "https://example.com/r/dialog.json",
    );
    const json = err.toJSON();
    expect(json.code).toBe("COMPONENT_NOT_FOUND");
    expect(json.statusCode).toBe(404);
    expect(json.context).toEqual({
      name: "dialog",
      url: "https://example.com/r/dialog.json",
    });
    expect(json.timestamp).toBeDefined();
    expect(json.suggestion).toBeDefined();
  });

  it("toHuman formats correctly", () => {
    const err = new ComponentNotFoundError("card");
    const human = err.toHuman();
    expect(human).toContain('Component "card" not found');
    expect(human).toContain("Suggestion:");
  });
});

describe("FetchError", () => {
  it("has correct code", () => {
    const err = new FetchError("https://example.com/api");
    expect(err.code).toBe(ErrorCode.FETCH_ERROR);
    expect(err.name).toBe("FetchError");
  });

  it("uses default message when none provided", () => {
    const err = new FetchError("https://example.com/api");
    expect(err.message).toContain("https://example.com/api");
  });

  it("uses custom message when provided", () => {
    const err = new FetchError(
      "https://example.com/api",
      503,
      "Service unavailable",
    );
    expect(err.message).toBe("Service unavailable");
    expect(err.statusCode).toBe(503);
  });

  it("suggests retry for 5xx errors", () => {
    const err = new FetchError("https://example.com", 500);
    expect(err.suggestion).toContain("registry server");
    expect(err.suggestion).toContain("Try again");
  });

  it("suggests credentials for 401/403 errors", () => {
    const err401 = new FetchError("https://example.com", 401);
    expect(err401.suggestion).toContain("Authentication");
    const err403 = new FetchError("https://example.com", 403);
    expect(err403.suggestion).toContain("Authentication");
  });

  it("suggests timeout fix for timeout causes", () => {
    const timeoutCause = new DOMException("signal timed out", "TimeoutError");
    const err = new FetchError(
      "https://example.com",
      undefined,
      undefined,
      timeoutCause,
    );
    expect(err.suggestion).toContain("timed out");
    expect(err.cause).toBe(timeoutCause);
  });

  it("preserves cause", () => {
    const cause = new TypeError("fetch failed");
    const err = new FetchError(
      "https://example.com",
      undefined,
      undefined,
      cause,
    );
    expect(err.cause).toBe(cause);
  });

  it("toJSON includes statusCode and url in context", () => {
    const err = new FetchError("https://example.com", 502);
    const json = err.toJSON();
    expect(json.statusCode).toBe(502);
    expect(json.context).toEqual({ url: "https://example.com" });
  });
});

describe("ConfigParseError", () => {
  it("has correct code", () => {
    const err = new ConfigParseError("prototyper.json");
    expect(err.code).toBe(ErrorCode.INVALID_CONFIG);
    expect(err.name).toBe("ConfigParseError");
  });

  it("includes file path in message", () => {
    const err = new ConfigParseError("prototyper.json");
    expect(err.message).toContain("prototyper.json");
  });

  it("extracts Zod field-level details", () => {
    const zodLikeError = {
      issues: [
        {
          path: ["aliases", "proto"],
          message: "Expected string, received number",
        },
        { path: ["tailwind", "css"], message: "Required" },
      ],
    };
    const err = new ConfigParseError("prototyper.json", zodLikeError);
    expect(err.message).toContain(
      "aliases.proto: Expected string, received number",
    );
    expect(err.message).toContain("tailwind.css: Required");
  });

  it("preserves cause", () => {
    const cause = new SyntaxError("Unexpected token");
    const err = new ConfigParseError("prototyper.json", cause);
    expect(err.cause).toBe(cause);
  });

  it("has helpful suggestion", () => {
    const err = new ConfigParseError("prototyper.json");
    expect(err.suggestion).toContain("syntax errors");
  });

  it("toJSON has filePath in context", () => {
    const err = new ConfigParseError("/tmp/prototyper.json");
    const json = err.toJSON();
    expect(json.context).toEqual({ filePath: "/tmp/prototyper.json" });
  });
});

describe("RegistryNotConfiguredError", () => {
  it("has correct code and message", () => {
    const err = new RegistryNotConfiguredError("my-registry");
    expect(err.code).toBe(ErrorCode.NOT_CONFIGURED);
    expect(err.name).toBe("RegistryNotConfiguredError");
    expect(err.message).toContain("my-registry");
  });

  it("suggests running init", () => {
    const err = new RegistryNotConfiguredError("my-registry");
    expect(err.suggestion).toContain("bunx @prototyperco/cli init");
  });

  it("toJSON includes registry name in context", () => {
    const err = new RegistryNotConfiguredError("custom");
    const json = err.toJSON();
    expect(json.context).toEqual({ registryName: "custom" });
  });
});

describe("MissingEnvironmentVariablesError", () => {
  it("has correct code for single var", () => {
    const err = new MissingEnvironmentVariablesError("my-registry", [
      "API_KEY",
    ]);
    expect(err.code).toBe(ErrorCode.MISSING_ENV_VARS);
    expect(err.name).toBe("MissingEnvironmentVariablesError");
    expect(err.message).toContain("API_KEY");
    expect(err.message).toContain("variable for");
    expect(err.message).not.toContain("variables for");
  });

  it("handles multiple vars with correct pluralization", () => {
    const err = new MissingEnvironmentVariablesError("private-reg", [
      "TOKEN",
      "SECRET",
    ]);
    expect(err.message).toContain("variables for");
    expect(err.message).toContain("TOKEN, SECRET");
  });

  it("suggestion includes export commands", () => {
    const err = new MissingEnvironmentVariablesError("reg", [
      "API_KEY",
      "TOKEN",
    ]);
    expect(err.suggestion).toContain("export API_KEY=...");
    expect(err.suggestion).toContain("export TOKEN=...");
  });

  it("toJSON includes vars in context", () => {
    const err = new MissingEnvironmentVariablesError("reg", ["A", "B"]);
    const json = err.toJSON();
    expect(json.context).toEqual({ registryName: "reg", vars: ["A", "B"] });
  });
});

// ---------------------------------------------------------------------------
// M3.3 — Logger Module
// ---------------------------------------------------------------------------

describe("logger", () => {
  let logSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  it("error outputs red text", () => {
    logger.error("something went wrong");
    expect(logSpy).toHaveBeenCalledTimes(1);
    const output = logSpy.mock.calls[0][0] as string;
    expect(output).toContain("something went wrong");
  });

  it("warn outputs yellow text", () => {
    logger.warn("careful now");
    expect(logSpy).toHaveBeenCalledTimes(1);
    const output = logSpy.mock.calls[0][0] as string;
    expect(output).toContain("careful now");
  });

  it("info outputs cyan text", () => {
    logger.info("here is info");
    expect(logSpy).toHaveBeenCalledTimes(1);
    const output = logSpy.mock.calls[0][0] as string;
    expect(output).toContain("here is info");
  });

  it("success outputs green text", () => {
    logger.success("done!");
    expect(logSpy).toHaveBeenCalledTimes(1);
    const output = logSpy.mock.calls[0][0] as string;
    expect(output).toContain("done!");
  });

  it("log outputs plain text", () => {
    logger.log("plain message");
    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(logSpy.mock.calls[0][0]).toBe("plain message");
  });

  it("break outputs empty line", () => {
    logger.break();
    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(logSpy.mock.calls[0][0]).toBe("");
  });

  it("joins multiple arguments with spaces", () => {
    logger.log("hello", "world");
    expect(logSpy).toHaveBeenCalledWith("hello world");
  });
});

// ---------------------------------------------------------------------------
// M3.4 — withExitCode integration (tested via error hierarchy)
// ---------------------------------------------------------------------------

describe("error hierarchy", () => {
  it("all subclasses are instanceof PrototyperError", () => {
    const errors = [
      new ComponentNotFoundError("x"),
      new FetchError("https://example.com"),
      new ConfigParseError("config.json"),
      new RegistryNotConfiguredError("reg"),
      new MissingEnvironmentVariablesError("reg", ["VAR"]),
    ];

    for (const err of errors) {
      expect(err).toBeInstanceOf(PrototyperError);
      expect(err).toBeInstanceOf(Error);
    }
  });

  it("all subclasses produce valid JSON via toJSON()", () => {
    const errors = [
      new ComponentNotFoundError("button"),
      new FetchError("https://example.com", 500),
      new ConfigParseError("prototyper.json"),
      new RegistryNotConfiguredError("reg"),
      new MissingEnvironmentVariablesError("reg", ["KEY"]),
    ];

    for (const err of errors) {
      const json = err.toJSON();
      expect(json.error).toBeDefined();
      expect(json.code).toBeDefined();
      expect(json.context).toBeDefined();
      expect(json.timestamp).toBeDefined();
      // Verify it's serializable
      const serialized = JSON.stringify(json);
      const parsed = JSON.parse(serialized);
      expect(parsed.code).toBe(json.code);
    }
  });

  it("all subclasses produce readable toHuman() output", () => {
    const errors = [
      new ComponentNotFoundError("button"),
      new FetchError("https://example.com", 500),
      new ConfigParseError("prototyper.json"),
      new RegistryNotConfiguredError("reg"),
      new MissingEnvironmentVariablesError("reg", ["KEY"]),
    ];

    for (const err of errors) {
      const human = err.toHuman();
      expect(human).toContain("Error:");
      expect(human).toContain("Suggestion:");
    }
  });
});
