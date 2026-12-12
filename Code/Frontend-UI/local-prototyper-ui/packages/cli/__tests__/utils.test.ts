import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { createRequire } from "node:module";
import {
  detectPackageManager,
  addCommand,
  formatNetworkError,
  banner,
  BASE_URL,
  VERSION,
} from "../src/utils.js";

const require = createRequire(import.meta.url);
const pkg = require("../package.json") as { version: string };

// ---------------------------------------------------------------------------
// detectPackageManager
// ---------------------------------------------------------------------------

describe("detectPackageManager", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-test-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("detects pnpm from pnpm-lock.yaml", () => {
    fs.writeFileSync(path.join(tmpDir, "pnpm-lock.yaml"), "");
    expect(detectPackageManager(tmpDir)).toBe("pnpm");
  });

  it("detects pnpm from pnpm-workspace.yaml", () => {
    fs.writeFileSync(path.join(tmpDir, "pnpm-workspace.yaml"), "");
    expect(detectPackageManager(tmpDir)).toBe("pnpm");
  });

  it("detects bun from bun.lockb", () => {
    fs.writeFileSync(path.join(tmpDir, "bun.lockb"), "");
    expect(detectPackageManager(tmpDir)).toBe("bun");
  });

  it("detects bun from bun.lock", () => {
    fs.writeFileSync(path.join(tmpDir, "bun.lock"), "");
    expect(detectPackageManager(tmpDir)).toBe("bun");
  });

  it("detects yarn from yarn.lock", () => {
    fs.writeFileSync(path.join(tmpDir, "yarn.lock"), "");
    expect(detectPackageManager(tmpDir)).toBe("yarn");
  });

  it("defaults to npm when no lock file exists", () => {
    expect(detectPackageManager(tmpDir)).toBe("npm");
  });

  it("prefers pnpm when multiple lock files exist", () => {
    fs.writeFileSync(path.join(tmpDir, "pnpm-lock.yaml"), "");
    fs.writeFileSync(path.join(tmpDir, "yarn.lock"), "");
    expect(detectPackageManager(tmpDir)).toBe("pnpm");
  });
});

// ---------------------------------------------------------------------------
// addCommand
// ---------------------------------------------------------------------------

describe("addCommand", () => {
  it("returns 'yarn add' for yarn", () => {
    expect(addCommand("yarn")).toBe("yarn add");
  });

  it("returns 'pnpm add' for pnpm", () => {
    expect(addCommand("pnpm")).toBe("pnpm add");
  });

  it("returns 'npm add' for npm", () => {
    expect(addCommand("npm")).toBe("npm add");
  });

  it("returns 'bun add' for bun", () => {
    expect(addCommand("bun")).toBe("bun add");
  });
});

// ---------------------------------------------------------------------------
// formatNetworkError
// ---------------------------------------------------------------------------

describe("formatNetworkError", () => {
  it("handles DOMException TimeoutError", () => {
    const err = new DOMException("timeout", "TimeoutError");
    expect(formatNetworkError(err)).toBe(
      "Network timeout — check your connection and try again.",
    );
  });

  it("handles TypeError with fetch failure", () => {
    const err = new TypeError("Failed to fetch");
    expect(formatNetworkError(err)).toBe(
      "Cannot reach prototyper-ui.com — are you online?",
    );
  });

  it("handles 404 errors", () => {
    const err = new Error("HTTP 404: Not Found");
    expect(formatNetworkError(err)).toBe("Component not found in registry.");
  });

  it("handles 500 errors", () => {
    const err = new Error("HTTP 500: Internal Server Error");
    expect(formatNetworkError(err)).toBe(
      "Registry server error — try again later.",
    );
  });

  it("handles 502 errors", () => {
    const err = new Error("HTTP 502: Bad Gateway");
    expect(formatNetworkError(err)).toBe(
      "Registry server error — try again later.",
    );
  });

  it("handles generic Error", () => {
    const err = new Error("Something went wrong");
    expect(formatNetworkError(err)).toBe("Something went wrong");
  });

  it("handles non-Error objects", () => {
    expect(formatNetworkError("string error")).toBe("string error");
  });

  it("handles null/undefined", () => {
    expect(formatNetworkError(null)).toBe("null");
    expect(formatNetworkError(undefined)).toBe("undefined");
  });
});

// ---------------------------------------------------------------------------
// banner
// ---------------------------------------------------------------------------

describe("banner", () => {
  it("returns a string containing ASCII art", () => {
    const result = banner();
    // The ASCII art contains "Prototyper" split across lines, check for the opening pattern
    expect(result).toContain("___");
  });

  it("includes subtitle when provided", () => {
    const result = banner("Doctor");
    expect(result).toContain("Doctor");
  });

  it("returns only art when no subtitle", () => {
    const withSub = banner("test");
    const without = banner();
    expect(withSub.length).toBeGreaterThan(without.length);
  });
});

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

describe("constants", () => {
  it("VERSION matches package.json", () => {
    expect(VERSION).toBe(pkg.version);
  });

  it("VERSION is a semver string", () => {
    expect(VERSION).toMatch(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/);
  });

  it("BASE_URL defaults to prototyper-ui.com", () => {
    expect(BASE_URL).toContain("prototyper-ui.com");
  });
});
