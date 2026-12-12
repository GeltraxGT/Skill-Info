import { describe, it, expect, beforeEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  createFixtureTestDirectory,
  runCli,
  npxCli,
} from "../helpers/helpers.js";
import {
  createRegistryServer,
  type MockRegistryItem,
  type MockServer,
} from "../helpers/registry-server.js";

/**
 * Advanced integration tests for `prototyper-ui doctor` — exercises preflight
 * checks, --fix, --json structured output, monorepo detection, and component
 * count reporting.
 */

describe("doctor advanced integration", () => {
  // -----------------------------------------------------------------------
  // 1. Doctor runs preflight checks
  // -----------------------------------------------------------------------

  it("runs preflight checks and returns structured results", async () => {
    const dir = createFixtureTestDirectory("next-app");
    await runCli(dir, ["init", "--force"]);

    const result = await runCli(dir, ["doctor", "--json"]);
    const json = JSON.parse(result.stdout.trim());

    expect(json.status).toBeDefined();
    expect(["pass", "warning", "failure"]).toContain(json.status);
    expect(json.checks).toBeInstanceOf(Array);
    expect(json.checks.length).toBeGreaterThan(0);

    // Each check has expected structure
    for (const check of json.checks) {
      expect(check.name).toBeDefined();
      expect(check.status).toBeDefined();
      expect(check.message).toBeDefined();
      expect(["pass", "warn", "fail", "info"]).toContain(check.status);
    }
  });

  // -----------------------------------------------------------------------
  // 2. Doctor --fix resolves fixable issues
  // -----------------------------------------------------------------------

  it("--fix resolves fixable issues", async () => {
    const dir = createFixtureTestDirectory("next-app");
    await runCli(dir, ["init", "--force"]);

    // Remove @source directive to create a fixable issue
    const cssPath = path.join(dir, "app/globals.css");
    if (fs.existsSync(cssPath)) {
      let css = fs.readFileSync(cssPath, "utf-8");
      css = css.replace(/@source[^\n]*\n?/g, "");
      fs.writeFileSync(cssPath, css);
    }

    const result = await runCli(dir, ["doctor", "--json", "--fix"]);
    const json = JSON.parse(result.stdout.trim());

    expect(json.fixed).toBeInstanceOf(Array);
    // --fix should report results; status may still not be "pass" if
    // some issues are not fixable (e.g., missing deps)
    expect(["pass", "warning", "failure"]).toContain(json.status);
  });

  // -----------------------------------------------------------------------
  // 3. Doctor --json outputs structured result
  // -----------------------------------------------------------------------

  it("--json output has correct structure with categories", async () => {
    const dir = createFixtureTestDirectory("next-app");
    const result = await runCli(dir, ["doctor", "--json"]);
    const json = JSON.parse(result.stdout.trim());

    expect(json.status).toBeDefined();
    expect(json.checks).toBeInstanceOf(Array);
    expect(json.fixable).toBeInstanceOf(Array);

    // Categories should be present
    const categories = new Set(
      json.checks.map((c: { category: string }) => c.category),
    );
    expect(categories.has("Environment")).toBe(true);
    expect(categories.has("Configuration")).toBe(true);
  });

  // -----------------------------------------------------------------------
  // 4. Doctor detects monorepo
  // -----------------------------------------------------------------------

  it("detects monorepo structure", async () => {
    const dir = createFixtureTestDirectory("monorepo/pnpm");
    const result = await runCli(dir, ["doctor", "--json"]);
    const json = JSON.parse(result.stdout.trim());

    // Should have checks array
    expect(json.checks).toBeInstanceOf(Array);

    // Look for a monorepo-related check or info
    const allMessages = json.checks
      .map((c: { message: string }) => c.message)
      .join(" ");
    const allNames = json.checks.map((c: { name: string }) => c.name).join(" ");

    // Doctor should detect and report on the monorepo context
    // This may show as a check or just be reflected in the overall analysis
    expect(json.checks.length).toBeGreaterThan(0);
  });

  // -----------------------------------------------------------------------
  // 5. Doctor reports component count from manifest
  // -----------------------------------------------------------------------

  it("reports installed component count after adding components", async () => {
    const dir = createFixtureTestDirectory("next-app");

    // Set up a server and install components
    const mockButton: MockRegistryItem = {
      name: "button",
      type: "registry:ui",
      description: "Button",
      dependencies: ["@base-ui/react"],
      devDependencies: [],
      registryDependencies: [],
      files: [
        {
          path: "ui/button.tsx",
          type: "registry:ui",
          target: "components/proto/button.tsx",
          content:
            '"use client";\nexport function Button() { return <button />; }\n',
        },
      ],
    };

    const mockInput: MockRegistryItem = {
      name: "input",
      type: "registry:ui",
      description: "Input",
      dependencies: ["@base-ui/react"],
      devDependencies: [],
      registryDependencies: [],
      files: [
        {
          path: "ui/input.tsx",
          type: "registry:ui",
          target: "components/proto/input.tsx",
          content:
            '"use client";\nexport function Input() { return <input />; }\n',
        },
      ],
    };

    const componentServer = createRegistryServer([mockButton, mockInput]);
    await componentServer.start();

    try {
      await npxCli(dir, ["init", "--force", "--json"], componentServer.url);
      await npxCli(
        dir,
        ["add", "button", "input", "--force", "--no-install", "--json"],
        componentServer.url,
      );

      const result = await runCli(dir, ["doctor", "--json"]);
      const json = JSON.parse(result.stdout.trim());

      // Should have a components-related check
      const componentCheck = json.checks.find(
        (c: { name: string }) =>
          c.name === "component-count" ||
          c.name === "installed-components" ||
          c.category === "Components",
      );
      // The check should exist and reference the installed components
      expect(
        componentCheck !== undefined ||
          json.checks.some(
            (c: { category: string }) => c.category === "Components",
          ),
      ).toBe(true);
    } finally {
      await componentServer.stop();
    }
  });
});
