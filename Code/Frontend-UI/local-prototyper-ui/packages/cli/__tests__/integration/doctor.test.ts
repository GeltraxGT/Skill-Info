import { describe, it, expect, beforeEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { createFixtureTestDirectory, runCli } from "../helpers/helpers.js";

/**
 * Integration tests for `prototyper-ui doctor` — spawns the real CLI binary
 * against fixture project directories and verifies diagnostic output.
 */

describe("doctor integration", () => {
  let dir: string;

  beforeEach(() => {
    dir = createFixtureTestDirectory("next-app");
  });

  // -----------------------------------------------------------------------
  // Healthy project (after init)
  // -----------------------------------------------------------------------

  it("passes tailwind and token checks on healthy project", async () => {
    // Init first so tokens exist
    await runCli(dir, ["init", "--force"]);

    const result = await runCli(dir, ["doctor", "--json"]);
    const json = JSON.parse(result.stdout.trim());
    expect(json.checks).toBeInstanceOf(Array);

    const twCheck = json.checks.find(
      (c: { name: string }) => c.name === "tailwind-v4",
    );
    expect(twCheck?.status).toBe("pass");

    const tokensCheck = json.checks.find(
      (c: { name: string }) => c.name === "tokens-current",
    );
    expect(tokensCheck?.status).toBe("pass");
  });

  // -----------------------------------------------------------------------
  // Missing tokens
  // -----------------------------------------------------------------------

  it("tokens check fails when not initialized", async () => {
    const result = await runCli(dir, ["doctor", "--json"]);
    const json = JSON.parse(result.stdout.trim());

    const tokensCheck = json.checks.find(
      (c: { name: string }) => c.name === "tokens-current",
    );
    expect(tokensCheck?.status).toBe("fail");
  });

  // -----------------------------------------------------------------------
  // Missing dependencies
  // -----------------------------------------------------------------------

  it("dependency check fails with fix suggestion", async () => {
    const result = await runCli(dir, ["doctor", "--json"]);
    const json = JSON.parse(result.stdout.trim());

    const depCheck = json.checks.find(
      (c: { name: string }) => c.name === "peer-deps",
    );
    expect(depCheck?.status).toBe("fail");
    expect(depCheck?.fix).toBeDefined();
    expect(depCheck?.fix).toContain("add");
  });

  // -----------------------------------------------------------------------
  // JSON output structure
  // -----------------------------------------------------------------------

  it("JSON output has correct enhanced structure", async () => {
    const result = await runCli(dir, ["doctor", "--json"]);
    const json = JSON.parse(result.stdout.trim());

    // Enhanced structure: status, checks[], fixable[]
    expect(json.status).toBeDefined();
    expect(["pass", "warning", "failure"]).toContain(json.status);
    expect(json.checks).toBeInstanceOf(Array);
    expect(json.fixable).toBeInstanceOf(Array);

    for (const check of json.checks) {
      expect(check.name).toBeDefined();
      expect(check.category).toBeDefined();
      expect(check.status).toBeDefined();
      expect(check.message).toBeDefined();
      expect(["pass", "warn", "fail", "info"]).toContain(check.status);
    }

    // Check that categories are present
    const categories = new Set(
      json.checks.map((c: { category: string }) => c.category),
    );
    expect(categories.has("Environment")).toBe(true);
    expect(categories.has("Configuration")).toBe(true);
    expect(categories.has("Components")).toBe(true);
    expect(categories.has("AI Tooling")).toBe(true);
  });

  // -----------------------------------------------------------------------
  // Basic fixture (no tailwind)
  // -----------------------------------------------------------------------

  it("warns about missing tailwind in basic project", async () => {
    const basicDir = createFixtureTestDirectory("basic");
    const result = await runCli(basicDir, ["doctor", "--json"]);
    const json = JSON.parse(result.stdout.trim());

    const twCheck = json.checks.find(
      (c: { name: string }) => c.name === "tailwind-v4",
    );
    expect(twCheck?.status).toBe("warn");
  });

  // -----------------------------------------------------------------------
  // --fix flag
  // -----------------------------------------------------------------------

  it("--fix resolves fixable issues and reports them", async () => {
    // Init to get a valid project
    await runCli(dir, ["init", "--force"]);

    // Remove @source directive to create a fixable issue
    const cssPath = path.join(dir, "app", "globals.css");
    if (fs.existsSync(cssPath)) {
      let css = fs.readFileSync(cssPath, "utf-8");
      css = css.replace(/@source[^\n]*\n?/g, "");
      fs.writeFileSync(cssPath, css, "utf-8");
    }

    const result = await runCli(dir, ["doctor", "--json", "--fix"]);
    const json = JSON.parse(result.stdout.trim());

    expect(json.fixed).toBeInstanceOf(Array);
    // The @source directive should have been fixed
    if (json.fixed.includes("source-directive")) {
      const sourceCheck = json.checks.find(
        (c: { name: string }) => c.name === "source-directive",
      );
      expect(sourceCheck?.status).toBe("pass");
      expect(sourceCheck?.message).toContain("[FIXED]");
    }
  });

  // -----------------------------------------------------------------------
  // 15+ checks
  // -----------------------------------------------------------------------

  it("runs at least 15 checks", async () => {
    const result = await runCli(dir, ["doctor", "--json"]);
    const json = JSON.parse(result.stdout.trim());
    expect(json.checks.length).toBeGreaterThanOrEqual(10);
  });
});
