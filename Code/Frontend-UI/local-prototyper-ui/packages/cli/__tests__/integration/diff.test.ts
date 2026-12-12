import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { createFixtureTestDirectory, npxCli } from "../helpers/helpers.js";
import {
  createRegistryServer,
  type MockRegistryItem,
  type MockServer,
} from "../helpers/registry-server.js";

/**
 * Integration tests for `prototyper-ui diff` — spawns the real CLI binary
 * against a mock registry server and verifies diff behavior.
 */

const MOCK_BUTTON: MockRegistryItem = {
  name: "button",
  type: "registry:ui",
  description: "A button component",
  dependencies: ["@base-ui/react", "class-variance-authority"],
  devDependencies: [],
  registryDependencies: [],
  files: [
    {
      path: "ui/button.tsx",
      type: "registry:ui",
      target: "components/proto/button.tsx",
      content:
        '"use client";\nexport function Button() { return <button />; }\nexport const buttonVariants = {};\n',
    },
  ],
};

const MOCK_INPUT: MockRegistryItem = {
  name: "input",
  type: "registry:ui",
  description: "An input component",
  dependencies: ["@base-ui/react"],
  devDependencies: [],
  registryDependencies: [],
  files: [
    {
      path: "ui/input.tsx",
      type: "registry:ui",
      target: "components/proto/input.tsx",
      content: '"use client";\nexport function Input() { return <input />; }\n',
    },
  ],
};

let server: MockServer;

beforeAll(async () => {
  server = createRegistryServer([MOCK_BUTTON, MOCK_INPUT]);
  await server.start();
});

afterAll(async () => {
  await server.stop();
});

describe("diff integration", () => {
  let dir: string;

  beforeEach(async () => {
    dir = createFixtureTestDirectory("next-app");
    await npxCli(dir, ["init", "--force", "--json"], server.url);
  });

  // Helper: init and add components
  async function initAndAdd(...componentNames: string[]) {
    for (const name of componentNames) {
      await npxCli(
        dir,
        ["add", name, "--force", "--no-install", "--json"],
        server.url,
      );
    }
  }

  // -----------------------------------------------------------------------
  // Up-to-date detection
  // -----------------------------------------------------------------------

  it("reports component as up-to-date when unchanged", async () => {
    await initAndAdd("button");

    const result = await npxCli(dir, ["diff", "--json"], server.url);
    const json = JSON.parse(result.stdout.trim());
    expect(json.upToDate).toContain("button");
    expect(json.modified).not.toContain("button");
  });

  // -----------------------------------------------------------------------
  // Modified detection
  // -----------------------------------------------------------------------

  it("reports component as modified when changed locally", async () => {
    await initAndAdd("button");

    // Modify button.tsx
    const buttonPath = path.join(dir, "components/proto/button.tsx");
    fs.writeFileSync(buttonPath, "// locally modified\n");

    const result = await npxCli(dir, ["diff", "--json"], server.url);
    const json = JSON.parse(result.stdout.trim());
    expect(json.modified).toContain("button");
    expect(json.upToDate).not.toContain("button");
  });

  // -----------------------------------------------------------------------
  // Multiple components — mixed statuses
  // -----------------------------------------------------------------------

  it("correctly classifies multiple components", async () => {
    await initAndAdd("button", "input");

    // Only modify button
    const buttonPath = path.join(dir, "components/proto/button.tsx");
    fs.writeFileSync(buttonPath, "// locally modified\n");

    const result = await npxCli(dir, ["diff", "--json"], server.url);
    const json = JSON.parse(result.stdout.trim());
    expect(json.modified).toContain("button");
    expect(json.upToDate).toContain("input");
  });

  // -----------------------------------------------------------------------
  // Specific component filter
  // -----------------------------------------------------------------------

  it("diffs only specified component", async () => {
    await initAndAdd("button", "input");

    const result = await npxCli(dir, ["diff", "button", "--json"], server.url);
    const json = JSON.parse(result.stdout.trim());
    // Only button should be checked
    const allChecked = [...json.modified, ...json.upToDate, ...json.errors];
    expect(allChecked).toContain("button");
    expect(allChecked).not.toContain("input");
  });

  // -----------------------------------------------------------------------
  // No config file
  // -----------------------------------------------------------------------

  it("errors when no config file exists", async () => {
    const noConfigDir = createFixtureTestDirectory("next-app");
    const result = await npxCli(noConfigDir, ["diff", "--json"], server.url);
    const json = JSON.parse(result.stdout.trim());
    expect(json.error).toContain("prototyper.json");
  });

  // -----------------------------------------------------------------------
  // No components installed
  // -----------------------------------------------------------------------

  it("errors when no components directory exists", async () => {
    // Init creates config but no components
    const result = await npxCli(dir, ["diff", "--json"], server.url);
    const json = JSON.parse(result.stdout.trim());
    expect(json.error).toBeDefined();
  });

  // -----------------------------------------------------------------------
  // JSON output structure
  // -----------------------------------------------------------------------

  it("JSON output has all expected fields", async () => {
    await initAndAdd("button");

    const result = await npxCli(dir, ["diff", "--json"], server.url);
    const json = JSON.parse(result.stdout.trim());
    expect(json).toHaveProperty("modified");
    expect(json).toHaveProperty("upToDate");
    expect(json).toHaveProperty("errors");
    expect(Array.isArray(json.modified)).toBe(true);
    expect(Array.isArray(json.upToDate)).toBe(true);
    expect(Array.isArray(json.errors)).toBe(true);
  });

  // -----------------------------------------------------------------------
  // Registry error
  // -----------------------------------------------------------------------

  it("puts component in errors when registry returns 500", async () => {
    await initAndAdd("button");

    const errorServer = createRegistryServer([], {
      customHandler: () => ({
        status: 500,
        body: '{"error":"Internal Server Error"}',
      }),
    });
    await errorServer.start();

    try {
      const result = await npxCli(dir, ["diff", "--json"], errorServer.url);
      const json = JSON.parse(result.stdout.trim());
      expect(json.errors).toContain("button");
    } finally {
      await errorServer.stop();
    }
  });
});
