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
 * Integration tests for `prototyper-ui add` — spawns the real CLI binary
 * against a mock registry server and verifies file outputs.
 *
 * The CLI requires a prototyper.json config file. Tests call `init --force`
 * first, which creates the config and sets up proto/ component paths.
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

const MOCK_DIALOG: MockRegistryItem = {
  name: "dialog",
  type: "registry:ui",
  description: "A dialog component",
  dependencies: ["@base-ui/react"],
  devDependencies: [],
  registryDependencies: ["button"],
  files: [
    {
      path: "ui/dialog.tsx",
      type: "registry:ui",
      target: "components/proto/dialog.tsx",
      content: '"use client";\nexport function Dialog() { return <div />; }\n',
    },
  ],
};

let server: MockServer;

beforeAll(async () => {
  server = createRegistryServer([MOCK_BUTTON, MOCK_INPUT, MOCK_DIALOG]);
  await server.start();
});

afterAll(async () => {
  await server.stop();
});

describe("add integration", () => {
  let dir: string;

  beforeEach(async () => {
    dir = createFixtureTestDirectory("next-app");
    // All add tests require config — run init to create prototyper.json
    await npxCli(dir, ["init", "--force", "--json"], server.url);
  });

  // -----------------------------------------------------------------------
  // Single component
  // -----------------------------------------------------------------------

  it("writes button.tsx to components/proto/", async () => {
    await npxCli(
      dir,
      ["add", "button", "--force", "--no-install", "--json"],
      server.url,
    );
    const filePath = path.join(dir, "components/proto/button.tsx");
    expect(fs.existsSync(filePath)).toBe(true);
    const content = fs.readFileSync(filePath, "utf-8");
    expect(content).toContain("use client");
    expect(content).toContain("Button");
  });

  // -----------------------------------------------------------------------
  // Multiple components
  // -----------------------------------------------------------------------

  it("installs multiple components at once", async () => {
    await npxCli(
      dir,
      ["add", "button", "input", "--force", "--no-install", "--json"],
      server.url,
    );
    expect(fs.existsSync(path.join(dir, "components/proto/button.tsx"))).toBe(
      true,
    );
    expect(fs.existsSync(path.join(dir, "components/proto/input.tsx"))).toBe(
      true,
    );
  });

  // -----------------------------------------------------------------------
  // Dependency resolution
  // -----------------------------------------------------------------------

  it("resolves registry dependencies (dialog → button)", async () => {
    const result = await npxCli(
      dir,
      ["add", "dialog", "--force", "--no-install", "--json"],
      server.url,
    );
    const json = JSON.parse(result.stdout.trim());
    expect(json.installed).toContain("dialog");
    expect(json.installed).toContain("button");

    expect(fs.existsSync(path.join(dir, "components/proto/dialog.tsx"))).toBe(
      true,
    );
    expect(fs.existsSync(path.join(dir, "components/proto/button.tsx"))).toBe(
      true,
    );
  });

  // -----------------------------------------------------------------------
  // Registry 404
  // -----------------------------------------------------------------------

  it("handles unknown component gracefully", async () => {
    const result = await npxCli(
      dir,
      ["add", "nonexistent", "--force", "--no-install", "--json"],
      server.url,
    );
    expect(result.stdout).toContain("error");
  });

  // -----------------------------------------------------------------------
  // File content matches registry
  // -----------------------------------------------------------------------

  it("written file content matches registry", async () => {
    await npxCli(
      dir,
      ["add", "button", "--force", "--no-install", "--json"],
      server.url,
    );
    const content = fs.readFileSync(
      path.join(dir, "components/proto/button.tsx"),
      "utf-8",
    );
    expect(content).toBe(MOCK_BUTTON.files[0].content);
  });

  // -----------------------------------------------------------------------
  // Force overwrite
  // -----------------------------------------------------------------------

  it("overwrites existing file with --force", async () => {
    // Write a different file first
    const filePath = path.join(dir, "components/proto/button.tsx");
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, "// old content");

    await npxCli(
      dir,
      ["add", "button", "--force", "--no-install", "--json"],
      server.url,
    );

    const content = fs.readFileSync(filePath, "utf-8");
    expect(content).toBe(MOCK_BUTTON.files[0].content);
  });

  // -----------------------------------------------------------------------
  // JSON mode output
  // -----------------------------------------------------------------------

  it("JSON output contains installed and dependencies", async () => {
    const result = await npxCli(
      dir,
      ["add", "button", "--force", "--no-install", "--json"],
      server.url,
    );
    const json = JSON.parse(result.stdout.trim());
    expect(json.installed).toContain("button");
    expect(json.dependencies).toBeInstanceOf(Array);
    expect(json.dependencies).toContain("@base-ui/react");
    expect(json.dependencies).toContain("class-variance-authority");
  });

  // -----------------------------------------------------------------------
  // Dry-run
  // -----------------------------------------------------------------------

  it("dry-run does not write files", async () => {
    await npxCli(
      dir,
      ["add", "button", "--force", "--no-install", "--dry-run"],
      server.url,
    );
    expect(fs.existsSync(path.join(dir, "components/proto/button.tsx"))).toBe(
      false,
    );
  });

  // -----------------------------------------------------------------------
  // src/ detection — with config, proto alias resolves to src/components/proto
  // -----------------------------------------------------------------------

  it("uses src/components/proto when src/ exists", async () => {
    // Create a fresh dir with src/
    const srcDir = createFixtureTestDirectory("next-app");
    fs.mkdirSync(path.join(srcDir, "src"), { recursive: true });
    // Init creates config that detects src/ and resolves @/ to src/
    await npxCli(srcDir, ["init", "--force", "--json"], server.url);
    await npxCli(
      srcDir,
      ["add", "button", "--force", "--no-install", "--json"],
      server.url,
    );
    expect(
      fs.existsSync(path.join(srcDir, "src/components/proto/button.tsx")),
    ).toBe(true);
  });

  // -----------------------------------------------------------------------
  // Deduplication on install
  // -----------------------------------------------------------------------

  it("deduplicates npm dependencies from multiple components", async () => {
    const result = await npxCli(
      dir,
      ["add", "button", "input", "--force", "--no-install", "--json"],
      server.url,
    );
    const json = JSON.parse(result.stdout.trim());
    // @base-ui/react appears in both but should only appear once
    const baseUiCount = json.dependencies.filter(
      (d: string) => d === "@base-ui/react",
    ).length;
    expect(baseUiCount).toBe(1);
  });

  // -----------------------------------------------------------------------
  // List mode (no components specified)
  // -----------------------------------------------------------------------

  it("lists available components in JSON mode with no args", async () => {
    const result = await npxCli(dir, ["add", "--json"], server.url);
    const json = JSON.parse(result.stdout.trim());
    expect(json.components).toBeInstanceOf(Array);
    expect(json.components.length).toBeGreaterThan(0);
    const names = json.components.map((c: { name: string }) => c.name);
    expect(names).toContain("button");
  });

  // -----------------------------------------------------------------------
  // --all flag installs all components
  // -----------------------------------------------------------------------

  it("installs all components with --all flag", async () => {
    const result = await npxCli(
      dir,
      ["add", "--all", "--force", "--no-install", "--json"],
      server.url,
    );
    const json = JSON.parse(result.stdout.trim());
    expect(json.installed).toContain("button");
    expect(json.installed).toContain("input");
    expect(json.installed).toContain("dialog");
    // dialog depends on button, should still only appear once
    const buttonCount = json.installed.filter(
      (n: string) => n === "button",
    ).length;
    expect(buttonCount).toBe(1);
  });

  // -----------------------------------------------------------------------
  // Fetch by full URL (not just name)
  // -----------------------------------------------------------------------

  it("fetches component by full URL", async () => {
    const result = await npxCli(
      dir,
      [
        "add",
        `${server.url}/r/button.json`,
        "--force",
        "--no-install",
        "--json",
      ],
      server.url,
    );
    const json = JSON.parse(result.stdout.trim());
    expect(json.installed).toContain("button");
    expect(fs.existsSync(path.join(dir, "components/proto/button.tsx"))).toBe(
      true,
    );
  });

  // -----------------------------------------------------------------------
  // Multiple deps: devDependencies separated
  // -----------------------------------------------------------------------

  it("separates dependencies and devDependencies in JSON output", async () => {
    const result = await npxCli(
      dir,
      ["add", "button", "--force", "--no-install", "--json"],
      server.url,
    );
    const json = JSON.parse(result.stdout.trim());
    expect(json.dependencies).toBeInstanceOf(Array);
    expect(json.devDependencies).toBeInstanceOf(Array);
  });

  // -----------------------------------------------------------------------
  // List mode excludes utils and index
  // -----------------------------------------------------------------------

  it("list mode excludes utils and index entries", async () => {
    const result = await npxCli(dir, ["add", "--json"], server.url);
    const json = JSON.parse(result.stdout.trim());
    const names = json.components.map((c: { name: string }) => c.name);
    expect(names).not.toContain("utils");
    expect(names).not.toContain("index");
  });

  // -----------------------------------------------------------------------
  // Components installed marker in list mode
  // -----------------------------------------------------------------------

  it("marks already-installed components in list output", async () => {
    // First install button
    await npxCli(
      dir,
      ["add", "button", "--force", "--no-install", "--json"],
      server.url,
    );

    // Then list
    const result = await npxCli(dir, ["add", "--json"], server.url);
    const json = JSON.parse(result.stdout.trim());
    const button = json.components.find(
      (c: { name: string }) => c.name === "button",
    );
    expect(button?.installed).toBe(true);

    const input = json.components.find(
      (c: { name: string }) => c.name === "input",
    );
    expect(input?.installed).toBe(false);
  });

  // -----------------------------------------------------------------------
  // Config required — error when no prototyper.json
  // -----------------------------------------------------------------------

  it("errors when no config file exists", async () => {
    const noConfigDir = createFixtureTestDirectory("next-app");
    // Don't run init — no prototyper.json
    const result = await npxCli(
      noConfigDir,
      ["add", "button", "--force", "--no-install", "--json"],
      server.url,
    );
    const json = JSON.parse(result.stdout.trim());
    expect(json.error).toContain("prototyper.json");
  });

  // -----------------------------------------------------------------------
  // Safe path: rejects traversal in registry file path
  // -----------------------------------------------------------------------

  it("rejects component with traversal path in files", async () => {
    // Create a server with a malicious component
    const evilServer = createRegistryServer([
      {
        name: "evil",
        type: "registry:ui",
        dependencies: [],
        devDependencies: [],
        registryDependencies: [],
        files: [
          {
            path: "../../etc/evil.tsx",
            type: "registry:ui",
            content: "malicious content",
          },
        ],
      },
    ]);
    await evilServer.start();

    try {
      await npxCli(
        dir,
        ["add", "evil", "--force", "--no-install", "--json"],
        evilServer.url,
      );
      // The malicious file should NOT be written outside the project
      expect(fs.existsSync(path.resolve(dir, "../../etc/evil.tsx"))).toBe(
        false,
      );
    } finally {
      await evilServer.stop();
    }
  });
});
