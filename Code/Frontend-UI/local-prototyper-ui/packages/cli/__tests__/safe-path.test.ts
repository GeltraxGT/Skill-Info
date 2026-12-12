import { describe, it, expect } from "vitest";
import { isSafeTarget } from "../src/safe-path.js";

/**
 * Path safety tests — validates that the CLI rejects malicious paths
 * from registry items or user input that could write outside the project.
 */

const PROJECT_ROOT = "/tmp/test-project";

describe("isSafeTarget", () => {
  // -----------------------------------------------------------------------
  // Rejection tests: directory traversal
  // -----------------------------------------------------------------------

  describe("rejects directory traversal", () => {
    it.each([
      "../etc/passwd",
      "../../.ssh/id_rsa",
      "foo/../../../bar",
      "ui/../../etc/shadow",
      "components/../../../tmp/evil",
    ])("rejects %s", (target) => {
      expect(isSafeTarget(target, PROJECT_ROOT)).toBe(false);
    });
  });

  // -----------------------------------------------------------------------
  // Rejection tests: URL-encoded traversal
  // -----------------------------------------------------------------------

  describe("rejects URL-encoded traversal", () => {
    it.each([
      "%2e%2e%2f",
      "%2e%2e/etc/passwd",
      "foo/%2e%2e/%2e%2e/bar",
      "%2E%2E%2Fetc/passwd",
      "ui%2f..%2f..%2fetc/shadow",
      "%5c%2e%2e%5c",
    ])("rejects %s", (target) => {
      expect(isSafeTarget(target, PROJECT_ROOT)).toBe(false);
    });
  });

  // -----------------------------------------------------------------------
  // Rejection tests: null bytes
  // -----------------------------------------------------------------------

  describe("rejects null bytes", () => {
    it.each(["foo\0bar", "ui/button\0.tsx", "\0"])("rejects %j", (target) => {
      expect(isSafeTarget(target, PROJECT_ROOT)).toBe(false);
    });
  });

  // -----------------------------------------------------------------------
  // Rejection tests: Windows paths
  // -----------------------------------------------------------------------

  describe("rejects Windows absolute paths", () => {
    it.each([
      "C:\\Windows\\system32",
      "D:\\Users\\evil",
      "C:/Windows/system32",
      "\\\\server\\share",
    ])("rejects %s", (target) => {
      expect(isSafeTarget(target, PROJECT_ROOT)).toBe(false);
    });
  });

  // -----------------------------------------------------------------------
  // Rejection tests: control characters
  // -----------------------------------------------------------------------

  describe("rejects control characters", () => {
    it.each(["foo\x01bar", "ui/\x1fbutton.tsx", "\x08backspace"])(
      "rejects %j",
      (target) => {
        expect(isSafeTarget(target, PROJECT_ROOT)).toBe(false);
      },
    );
  });

  // -----------------------------------------------------------------------
  // Rejection tests: absolute paths & home
  // -----------------------------------------------------------------------

  describe("rejects absolute and home paths", () => {
    it.each([
      "/etc/passwd",
      "/tmp/evil",
      "~/../../etc/passwd",
      "~/.ssh/id_rsa",
    ])("rejects %s", (target) => {
      expect(isSafeTarget(target, PROJECT_ROOT)).toBe(false);
    });
  });

  // -----------------------------------------------------------------------
  // Rejection tests: edge cases
  // -----------------------------------------------------------------------

  describe("rejects edge cases", () => {
    it("rejects empty string", () => {
      expect(isSafeTarget("", PROJECT_ROOT)).toBe(false);
    });

    it("rejects whitespace only", () => {
      expect(isSafeTarget("   ", PROJECT_ROOT)).toBe(false);
    });

    it("rejects very long paths (>500 chars)", () => {
      const longPath = "a/".repeat(300) + "file.tsx";
      expect(isSafeTarget(longPath, PROJECT_ROOT)).toBe(false);
    });
  });

  // -----------------------------------------------------------------------
  // Acceptance tests: valid paths
  // -----------------------------------------------------------------------

  describe("accepts valid component paths", () => {
    it.each([
      "ui/button.tsx",
      "components/ui/dialog.tsx",
      "lib/utils.ts",
      "ui/radio-group.tsx",
      "ui/alert-dialog.tsx",
    ])("accepts %s", (target) => {
      expect(isSafeTarget(target, PROJECT_ROOT)).toBe(true);
    });
  });

  describe("accepts Next.js routing patterns", () => {
    it.each([
      "[id]/page.tsx",
      "[...slug]/route.ts",
      "[[...slug]]/page.tsx",
      "app/[id]/page.tsx",
    ])("accepts %s", (target) => {
      expect(isSafeTarget(target, PROJECT_ROOT)).toBe(true);
    });
  });

  describe("accepts relative current-dir paths", () => {
    it("accepts '.' (current directory)", () => {
      // path.normalize('.') = '.' which doesn't start with '..'
      expect(isSafeTarget(".", PROJECT_ROOT)).toBe(true);
    });

    it("accepts './' prefix", () => {
      expect(isSafeTarget("./ui/button.tsx", PROJECT_ROOT)).toBe(true);
    });
  });
});
