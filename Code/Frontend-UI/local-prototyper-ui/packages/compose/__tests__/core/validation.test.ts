import { describe, it, expect } from "vitest";
import {
  builtInValidators,
  runValidationCheck,
  runValidation,
} from "../../src/core/validation";
import type { ValidationContext } from "../../src/core/validation";

// =============================================================================
// Built-in validators
// =============================================================================

describe("builtInValidators", () => {
  describe("required", () => {
    it("fails for null, undefined, empty string, empty array", () => {
      expect(builtInValidators.required!(null)).toBe(false);
      expect(builtInValidators.required!(undefined)).toBe(false);
      expect(builtInValidators.required!("")).toBe(false);
      expect(builtInValidators.required!([])).toBe(false);
    });

    it("passes for non-empty values", () => {
      expect(builtInValidators.required!("hello")).toBe(true);
      expect(builtInValidators.required!(0)).toBe(true);
      expect(builtInValidators.required!(false)).toBe(true);
      expect(builtInValidators.required!([1])).toBe(true);
    });
  });

  describe("email", () => {
    it("passes for valid emails", () => {
      expect(builtInValidators.email!("a@b.c")).toBe(true);
      expect(builtInValidators.email!("user@example.com")).toBe(true);
    });

    it("fails for invalid emails", () => {
      expect(builtInValidators.email!("not-email")).toBe(false);
      expect(builtInValidators.email!("@missing.com")).toBe(false);
    });

    it("skips when empty (not present)", () => {
      expect(builtInValidators.email!("")).toBe(true);
      expect(builtInValidators.email!(null)).toBe(true);
    });
  });

  describe("minLength", () => {
    it("passes when length >= min", () => {
      expect(builtInValidators.minLength!("abc", { min: 3 })).toBe(true);
      expect(builtInValidators.minLength!([1, 2], { min: 2 })).toBe(true);
    });

    it("fails when length < min", () => {
      expect(builtInValidators.minLength!("ab", { min: 3 })).toBe(false);
    });

    it("skips when not present", () => {
      expect(builtInValidators.minLength!("", { min: 5 })).toBe(true);
    });
  });

  describe("maxLength", () => {
    it("passes when length <= max", () => {
      expect(builtInValidators.maxLength!("ab", { max: 3 })).toBe(true);
    });

    it("fails when length > max", () => {
      expect(builtInValidators.maxLength!("abcd", { max: 3 })).toBe(false);
    });
  });

  describe("pattern", () => {
    it("passes when value matches regex", () => {
      expect(
        builtInValidators.pattern!("abc123", { pattern: "^[a-z]+\\d+$" }),
      ).toBe(true);
    });

    it("fails when value does not match", () => {
      expect(builtInValidators.pattern!("ABC", { pattern: "^[a-z]+$" })).toBe(
        false,
      );
    });

    it("returns false when pattern is not a string", () => {
      expect(builtInValidators.pattern!("abc", { pattern: 123 })).toBe(false);
    });
  });

  describe("min", () => {
    it("passes when value >= min", () => {
      expect(builtInValidators.min!(5, { min: 5 })).toBe(true);
    });

    it("fails when value < min", () => {
      expect(builtInValidators.min!(3, { min: 5 })).toBe(false);
    });
  });

  describe("max", () => {
    it("passes when value <= max", () => {
      expect(builtInValidators.max!(5, { max: 5 })).toBe(true);
    });

    it("fails when value > max", () => {
      expect(builtInValidators.max!(6, { max: 5 })).toBe(false);
    });
  });

  describe("numeric", () => {
    it("passes for numbers", () => {
      expect(builtInValidators.numeric!(42)).toBe(true);
      expect(builtInValidators.numeric!("123")).toBe(true);
      expect(builtInValidators.numeric!("3.14")).toBe(true);
    });

    it("fails for non-numeric", () => {
      expect(builtInValidators.numeric!("abc")).toBe(false);
      expect(builtInValidators.numeric!(NaN)).toBe(false);
    });

    it("skips for not present", () => {
      expect(builtInValidators.numeric!(null)).toBe(true);
    });
  });

  describe("url", () => {
    it("passes for valid URLs", () => {
      expect(builtInValidators.url!("https://example.com")).toBe(true);
      expect(builtInValidators.url!("ftp://files.example.com")).toBe(true);
    });

    it("fails for invalid URLs", () => {
      expect(builtInValidators.url!("not a url")).toBe(false);
      expect(builtInValidators.url!("example.com")).toBe(false);
    });
  });

  describe("matches", () => {
    it("passes when value matches another field", () => {
      const ctx: ValidationContext = {
        stateModel: { password: "secret" },
        getFieldValue: (path) => "secret",
      };
      expect(
        builtInValidators.matches!("secret", { path: "/password" }, ctx),
      ).toBe(true);
    });

    it("fails when values differ", () => {
      const ctx: ValidationContext = {
        stateModel: {},
        getFieldValue: () => "different",
      };
      expect(builtInValidators.matches!("mine", { path: "/other" }, ctx)).toBe(
        false,
      );
    });

    it("returns false without context", () => {
      expect(builtInValidators.matches!("val", { path: "/x" })).toBe(false);
    });
  });

  describe("equalTo", () => {
    it("passes when equal", () => {
      expect(builtInValidators.equalTo!("yes", { value: "yes" })).toBe(true);
    });

    it("fails when not equal", () => {
      expect(builtInValidators.equalTo!("no", { value: "yes" })).toBe(false);
    });
  });

  describe("lessThan", () => {
    const ctx: ValidationContext = {
      stateModel: {},
      getFieldValue: () => 10,
    };

    it("passes when value < other field", () => {
      expect(builtInValidators.lessThan!(5, { path: "/max" }, ctx)).toBe(true);
    });

    it("fails when value >= other field", () => {
      expect(builtInValidators.lessThan!(10, { path: "/max" }, ctx)).toBe(
        false,
      );
    });
  });

  describe("greaterThan", () => {
    const ctx: ValidationContext = {
      stateModel: {},
      getFieldValue: () => 10,
    };

    it("passes when value > other field", () => {
      expect(builtInValidators.greaterThan!(15, { path: "/min" }, ctx)).toBe(
        true,
      );
    });

    it("fails when value <= other field", () => {
      expect(builtInValidators.greaterThan!(10, { path: "/min" }, ctx)).toBe(
        false,
      );
    });
  });

  describe("requiredIf", () => {
    it("passes when condition is falsy (not required)", () => {
      const ctx: ValidationContext = {
        stateModel: {},
        getFieldValue: () => false,
      };
      expect(builtInValidators.requiredIf!("", { path: "/cond" }, ctx)).toBe(
        true,
      );
    });

    it("requires value when condition is truthy", () => {
      const ctx: ValidationContext = {
        stateModel: {},
        getFieldValue: () => true,
      };
      expect(builtInValidators.requiredIf!("", { path: "/cond" }, ctx)).toBe(
        false,
      );
      expect(builtInValidators.requiredIf!("val", { path: "/cond" }, ctx)).toBe(
        true,
      );
    });
  });
});

// =============================================================================
// runValidationCheck
// =============================================================================

describe("runValidationCheck", () => {
  it("returns valid for passing check", () => {
    const result = runValidationCheck(
      { validator: "required", message: "Required" },
      "hello",
    );
    expect(result.valid).toBe(true);
    expect(result.message).toBeUndefined();
  });

  it("returns invalid with message for failing check", () => {
    const result = runValidationCheck(
      { validator: "required", message: "Field is required" },
      "",
    );
    expect(result.valid).toBe(false);
    expect(result.message).toBe("Field is required");
  });

  it("returns invalid for unknown validator", () => {
    const result = runValidationCheck(
      { validator: "nonExistent", message: "error" },
      "val",
    );
    expect(result.valid).toBe(false);
    expect(result.message).toContain("Unknown validator");
  });

  it("uses custom validators over built-in", () => {
    const custom = { alwaysFail: () => false };
    const result = runValidationCheck(
      { validator: "alwaysFail", message: "fail" },
      "val",
      custom,
    );
    expect(result.valid).toBe(false);
  });

  it("skips check when enabled is false", () => {
    const result = runValidationCheck(
      { validator: "required", message: "Required", enabled: false },
      "",
    );
    expect(result.valid).toBe(true);
  });

  it("uses evaluateEnabled callback for complex conditions", () => {
    const result = runValidationCheck(
      {
        validator: "required",
        message: "Required",
        enabled: { $state: "/show" } as any,
      },
      "",
      undefined,
      undefined,
      () => false, // condition evaluates to false → skip
    );
    expect(result.valid).toBe(true);
  });
});

// =============================================================================
// runValidation
// =============================================================================

describe("runValidation", () => {
  it("returns valid when all checks pass", () => {
    const result = runValidation(
      [
        { validator: "required", message: "Required" },
        { validator: "minLength", message: "Too short", args: { min: 2 } },
      ],
      "hello",
    );
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it("collects all error messages", () => {
    const result = runValidation(
      [
        { validator: "required", message: "Required" },
        { validator: "email", message: "Invalid email" },
      ],
      "not-email",
    );
    // required passes, email fails
    expect(result.valid).toBe(false);
    expect(result.errors).toEqual(["Invalid email"]);
  });

  it("returns multiple errors", () => {
    const result = runValidation(
      [
        { validator: "required", message: "Required" },
        { validator: "minLength", message: "Too short", args: { min: 100 } },
      ],
      "hi",
    );
    // required passes, minLength fails
    expect(result.errors).toHaveLength(1);
    expect(result.errors[0]).toBe("Too short");
  });

  it("handles empty checks array", () => {
    const result = runValidation([], "anything");
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });
});

// =============================================================================
// Dynamic state refs in validation args
// =============================================================================

describe("dynamic state refs in validation args", () => {
  it("resolves $state ref in min validator args", () => {
    const ctx: ValidationContext = {
      stateModel: { minValue: 10 },
      getFieldValue: (path) =>
        (ctx.stateModel as Record<string, unknown>)[path.replace("/", "")],
    };
    const result = runValidationCheck(
      {
        validator: "min",
        message: "Below minimum",
        args: { min: { $state: "/minValue" } },
      },
      5,
      undefined,
      ctx,
    );
    expect(result.valid).toBe(false);
    expect(result.message).toBe("Below minimum");

    // Value that passes
    const pass = runValidationCheck(
      {
        validator: "min",
        message: "Below minimum",
        args: { min: { $state: "/minValue" } },
      },
      15,
      undefined,
      ctx,
    );
    expect(pass.valid).toBe(true);
  });

  it("resolves $state ref in matches validator path arg", () => {
    const ctx: ValidationContext = {
      stateModel: { config: { fieldPath: "/password" }, password: "secret123" },
      getFieldValue: (path) => {
        if (path === "/password") return "secret123";
        return undefined;
      },
    };
    const result = runValidationCheck(
      {
        validator: "matches",
        message: "Does not match",
        args: { path: { $state: "/config/fieldPath" } },
      },
      "secret123",
      undefined,
      ctx,
    );
    expect(result.valid).toBe(true);
  });

  it("resolves $state ref in maxLength validator args", () => {
    const ctx: ValidationContext = {
      stateModel: { limits: { maxLen: 5 } },
      getFieldValue: () => undefined,
    };
    const fail = runValidationCheck(
      {
        validator: "maxLength",
        message: "Too long",
        args: { max: { $state: "/limits/maxLen" } },
      },
      "abcdef",
      undefined,
      ctx,
    );
    expect(fail.valid).toBe(false);
    expect(fail.message).toBe("Too long");

    const pass = runValidationCheck(
      {
        validator: "maxLength",
        message: "Too long",
        args: { max: { $state: "/limits/maxLen" } },
      },
      "abc",
      undefined,
      ctx,
    );
    expect(pass.valid).toBe(true);
  });

  it("resolves to undefined when $state path does not exist", () => {
    const ctx: ValidationContext = {
      stateModel: {},
      getFieldValue: () => undefined,
    };
    // When the state path doesn't exist, the arg resolves to undefined.
    // The min validator uses `args?.min ?? -Infinity`, so undefined falls
    // through to -Infinity and the check passes (any number >= -Infinity).
    const result = runValidationCheck(
      {
        validator: "min",
        message: "Below minimum",
        args: { min: { $state: "/nonexistent" } },
      },
      5,
      undefined,
      ctx,
    );
    expect(result.valid).toBe(true);

    // A custom validator can explicitly check for undefined args
    const custom = {
      strictMin: (value: unknown, args?: Record<string, unknown>) => {
        if (args?.min === undefined) return false;
        return Number(value) >= Number(args.min);
      },
    };
    const strict = runValidationCheck(
      {
        validator: "strictMin",
        message: "Missing min",
        args: { min: { $state: "/nonexistent" } },
      },
      5,
      custom,
      ctx,
    );
    expect(strict.valid).toBe(false);
    expect(strict.message).toBe("Missing min");
  });
});
