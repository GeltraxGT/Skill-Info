import { describe, it, expect } from "vitest";
import { check } from "../../../src/core/helpers/check-helpers";

describe("check helpers", () => {
  describe("required", () => {
    it("produces correct shape", () => {
      expect(check.required()).toEqual({
        validator: "required",
        message: "This field is required",
      });
    });

    it("accepts custom message", () => {
      expect(check.required("Please fill this in").message).toBe(
        "Please fill this in",
      );
    });
  });

  describe("email", () => {
    it("produces correct shape", () => {
      const result = check.email();
      expect(result.validator).toBe("email");
      expect(result.message).toBe("Invalid email address");
    });
  });

  describe("minLength", () => {
    it("includes min in args", () => {
      const result = check.minLength(5);
      expect(result.validator).toBe("minLength");
      expect(result.args).toEqual({ min: 5 });
      expect(result.message).toContain("5");
    });
  });

  describe("maxLength", () => {
    it("includes max in args", () => {
      const result = check.maxLength(100);
      expect(result.validator).toBe("maxLength");
      expect(result.args).toEqual({ max: 100 });
    });
  });

  describe("pattern", () => {
    it("includes pattern in args", () => {
      const result = check.pattern("^[a-z]+$");
      expect(result.args).toEqual({ pattern: "^[a-z]+$" });
    });
  });

  describe("min", () => {
    it("works with literal number", () => {
      const result = check.min(0);
      expect(result.args).toEqual({ min: 0 });
    });

    it("works with $state expression", () => {
      const result = check.min({ $state: "/minPrice" });
      expect(result.args).toEqual({ min: { $state: "/minPrice" } });
    });
  });

  describe("max", () => {
    it("works with literal number", () => {
      const result = check.max(100);
      expect(result.args).toEqual({ max: 100 });
    });

    it("works with $state expression", () => {
      const result = check.max({ $state: "/maxPrice" });
      expect(result.args).toEqual({ max: { $state: "/maxPrice" } });
    });
  });

  describe("numeric", () => {
    it("produces correct shape", () => {
      expect(check.numeric()).toEqual({
        validator: "numeric",
        message: "Must be a number",
      });
    });
  });

  describe("url", () => {
    it("produces correct shape", () => {
      expect(check.url()).toEqual({
        validator: "url",
        message: "Invalid URL",
      });
    });
  });

  describe("matches", () => {
    it("uses $state ref in args", () => {
      const result = check.matches("/password");
      expect(result.validator).toBe("matches");
      expect(result.args).toEqual({ path: { $state: "/password" } });
    });
  });

  describe("equalTo", () => {
    it("includes value in args", () => {
      const result = check.equalTo("yes");
      expect(result.args).toEqual({ value: "yes" });
    });
  });

  describe("lessThan", () => {
    it("uses $state ref", () => {
      const result = check.lessThan("/maxValue");
      expect(result.args).toEqual({ path: { $state: "/maxValue" } });
    });
  });

  describe("greaterThan", () => {
    it("uses $state ref", () => {
      const result = check.greaterThan("/minValue");
      expect(result.args).toEqual({ path: { $state: "/minValue" } });
    });
  });

  describe("requiredIf", () => {
    it("uses $state ref", () => {
      const result = check.requiredIf("/hasEmail");
      expect(result.args).toEqual({ path: { $state: "/hasEmail" } });
    });
  });

  describe("default messages", () => {
    it("all helpers have non-empty default messages", () => {
      const checks = [
        check.required(),
        check.email(),
        check.minLength(1),
        check.maxLength(10),
        check.pattern("x"),
        check.min(0),
        check.max(10),
        check.numeric(),
        check.url(),
        check.matches("/x"),
        check.equalTo("x"),
        check.lessThan("/x"),
        check.greaterThan("/x"),
        check.requiredIf("/x"),
      ];
      for (const c of checks) {
        expect(c.message.length).toBeGreaterThan(0);
      }
    });
  });
});
