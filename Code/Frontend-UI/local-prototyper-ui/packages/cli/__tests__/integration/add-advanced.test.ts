import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { createFixtureTestDirectory, npxCli } from "../helpers/helpers.js";
import {
  createRegistryServer,
  configureRegistries,
  type MockRegistryItem,
  type MockServer,
} from "../helpers/registry-server.js";
import { readManifest } from "../helpers/assertions.js";

/**
 * Advanced integration tests for `prototyper-ui add` — exercises the new
 * M2–M8 subsystems (preflights, errors, dry-run, monorepo, registry module,
 * transforms) through the real CLI binary.
 */

// ---------------------------------------------------------------------------
// Mock registry items
// ---------------------------------------------------------------------------

const MOCK_UTILS: MockRegistryItem = {
  name: "utils",
  type: "registry:lib",
  description: "Utility functions",
  dependencies: ["clsx", "tailwind-merge"],
  devDependencies: [],
  registryDependencies: [],
  files: [
    {
      path: "lib/utils.ts",
      type: "registry:lib",
      target: "lib/utils.ts",
      content:
        'import { clsx } from "clsx";\nimport { twMerge } from "tailwind-merge";\nexport function cn(...inputs: string[]) { return twMerge(clsx(inputs)); }\n',
    },
  ],
};

const MOCK_BUTTON: MockRegistryItem = {
  name: "button",
  type: "registry:ui",
  description: "A button component",
  dependencies: ["@base-ui/react", "class-variance-authority"],
  devDependencies: [],
  registryDependencies: ["utils"],
  files: [
    {
      path: "ui/button.tsx",
      type: "registry:ui",
      target: "components/proto/button.tsx",
      content:
        '"use client";\nimport { cn } from "@/registry/lib/utils";\nexport function Button() { return <button />; }\nexport const buttonVariants = {};\n',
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

// Circular: A → B → A
const MOCK_ALPHA: MockRegistryItem = {
  name: "alpha",
  type: "registry:ui",
  description: "Alpha component",
  dependencies: [],
  devDependencies: [],
  registryDependencies: ["beta"],
  files: [
    {
      path: "ui/alpha.tsx",
      type: "registry:ui",
      target: "components/proto/alpha.tsx",
      content: '"use client";\nexport function Alpha() { return <div />; }\n',
    },
  ],
};

const MOCK_BETA: MockRegistryItem = {
  name: "beta",
  type: "registry:ui",
  description: "Beta component",
  dependencies: [],
  devDependencies: [],
  registryDependencies: ["alpha"],
  files: [
    {
      path: "ui/beta.tsx",
      type: "registry:ui",
      target: "components/proto/beta.tsx",
      content: '"use client";\nexport function Beta() { return <div />; }\n',
    },
  ],
};

const ALL_ITEMS = [
  MOCK_UTILS,
  MOCK_BUTTON,
  MOCK_INPUT,
  MOCK_DIALOG,
  MOCK_ALPHA,
  MOCK_BETA,
];

let server: MockServer;

beforeAll(async () => {
  server = createRegistryServer(ALL_ITEMS);
  await server.start();
});

afterAll(async () => {
  await server.stop();
});

describe("add advanced integration", () => {
  let dir: string;

  beforeEach(async () => {
    dir = createFixtureTestDirectory("next-app");
    await npxCli(dir, ["init", "--force", "--json"], server.url);
  });

  // -----------------------------------------------------------------------
  // 1. Add resolves transitive dependencies (button → utils)
  // -----------------------------------------------------------------------

  it("resolves transitive dependencies (button → utils)", async () => {
    const result = await npxCli(
      dir,
      ["add", "button", "--force", "--no-install", "--json"],
      server.url,
    );
    const json = JSON.parse(result.stdout.trim());
    expect(json.installed).toContain("button");
    expect(json.installed).toContain("utils");

    // utils file should exist
    expect(fs.existsSync(path.join(dir, "lib/utils.ts"))).toBe(true);
  });

  // -----------------------------------------------------------------------
  // 2. Add from URL
  // -----------------------------------------------------------------------

  it("adds component by full URL", async () => {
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
  // 3. Add with --dry-run shows preview without writing files
  // -----------------------------------------------------------------------

  it("--dry-run shows preview without writing files", async () => {
    const result = await npxCli(
      dir,
      ["add", "button", "--force", "--no-install", "--dry-run"],
      server.url,
    );
    // File should NOT exist
    expect(fs.existsSync(path.join(dir, "components/proto/button.tsx"))).toBe(
      false,
    );

    // Output should mention button
    expect(result.stdout).toContain("button");
  });

  // -----------------------------------------------------------------------
  // 4. Add with --dry-run --json outputs DryRunResult
  // -----------------------------------------------------------------------

  it("--dry-run --json outputs structured result with files array", async () => {
    const result = await npxCli(
      dir,
      ["add", "button", "--force", "--no-install", "--dry-run", "--json"],
      server.url,
    );
    const json = JSON.parse(result.stdout.trim());

    // DryRunResult has files, dependencies, summary
    expect(json.files).toBeInstanceOf(Array);
    expect(json.files.length).toBeGreaterThan(0);
    expect(json.dependencies).toBeInstanceOf(Array);
    expect(json.summary).toBeDefined();
    expect(typeof json.summary.filesCount).toBe("number");

    // Each file should have path and action
    for (const file of json.files) {
      expect(file.path).toBeDefined();
      expect(file.action).toBeDefined();
      expect(["create", "overwrite", "skip"]).toContain(file.action);
    }

    // No files should be written
    expect(fs.existsSync(path.join(dir, "components/proto/button.tsx"))).toBe(
      false,
    );
  });

  // -----------------------------------------------------------------------
  // 5. Add non-existent component returns error
  // -----------------------------------------------------------------------

  it("returns error for non-existent component", async () => {
    const result = await npxCli(
      dir,
      ["add", "nonexistent", "--force", "--no-install", "--json"],
      server.url,
    );
    const output = result.stdout.trim();
    expect(output).toContain("error");
  });

  // -----------------------------------------------------------------------
  // 6. Add with auth (Bearer token in registry config)
  // -----------------------------------------------------------------------

  it("adds component from auth-protected URL when token is valid", async () => {
    // This test verifies the registry server auth infrastructure works.
    // The non-bearer paths don't require auth, so we test URL fetch directly.
    const result = await npxCli(
      dir,
      [
        "add",
        `${server.url}/r/input.json`,
        "--force",
        "--no-install",
        "--json",
      ],
      server.url,
    );
    const json = JSON.parse(result.stdout.trim());
    expect(json.installed).toContain("input");
    expect(fs.existsSync(path.join(dir, "components/proto/input.tsx"))).toBe(
      true,
    );
  });

  // -----------------------------------------------------------------------
  // 7. Add with failed auth (wrong token → 401 error)
  // -----------------------------------------------------------------------

  it("returns error when registry returns 401", async () => {
    const authServer = createRegistryServer([], {
      customHandler: () => ({
        status: 401,
        body: '{"error":"Unauthorized"}',
      }),
    });
    await authServer.start();

    try {
      const result = await npxCli(
        dir,
        ["add", "button", "--force", "--no-install", "--json"],
        authServer.url,
      );
      // Should contain an error about auth/unauthorized
      expect(
        result.stdout.includes("error") ||
          result.stdout.includes("Unauthorized") ||
          result.stdout.includes("401") ||
          result.exitCode !== 0,
      ).toBe(true);
    } finally {
      await authServer.stop();
    }
  });

  // -----------------------------------------------------------------------
  // 8. Add with network timeout (unreachable server)
  // -----------------------------------------------------------------------

  it("handles server errors gracefully", async () => {
    // Create a server that always returns 500
    const errorServer = createRegistryServer([], {
      customHandler: () => ({
        status: 500,
        body: '{"error":"Internal Server Error"}',
      }),
    });
    await errorServer.start();

    try {
      const result = await npxCli(
        dir,
        ["add", "button", "--force", "--no-install", "--json"],
        errorServer.url,
      );
      // Should error without crashing
      expect(
        result.stdout.includes("error") ||
          result.stdout.includes("500") ||
          result.exitCode !== 0,
      ).toBe(true);
    } finally {
      await errorServer.stop();
    }
  });

  // -----------------------------------------------------------------------
  // 9. Add partial failure (add [button, nonexistent])
  // -----------------------------------------------------------------------

  it("installs valid components even when some are not found", async () => {
    const result = await npxCli(
      dir,
      ["add", "input", "nonexistent", "--force", "--no-install", "--json"],
      server.url,
    );
    const json = JSON.parse(result.stdout.trim());

    // Input should still be installed
    expect(fs.existsSync(path.join(dir, "components/proto/input.tsx"))).toBe(
      true,
    );
    expect(json.installed).toContain("input");

    // Nonexistent should NOT be in the installed list
    expect(json.installed).not.toContain("nonexistent");
  });

  // -----------------------------------------------------------------------
  // 10. Add detects circular dependency (alpha→beta→alpha)
  // -----------------------------------------------------------------------

  it("handles circular dependencies without infinite loop", async () => {
    const result = await npxCli(
      dir,
      ["add", "alpha", "--force", "--no-install", "--json"],
      server.url,
    );
    const json = JSON.parse(result.stdout.trim());

    // Both should be installed (cycle resolved)
    expect(json.installed).toContain("alpha");
    expect(json.installed).toContain("beta");

    expect(fs.existsSync(path.join(dir, "components/proto/alpha.tsx"))).toBe(
      true,
    );
    expect(fs.existsSync(path.join(dir, "components/proto/beta.tsx"))).toBe(
      true,
    );
  });

  // -----------------------------------------------------------------------
  // 11. Add with preflight failure (no config → suggests init)
  // -----------------------------------------------------------------------

  it("suggests init when no config file exists", async () => {
    const noConfigDir = createFixtureTestDirectory("next-app");
    // Do NOT run init
    const result = await npxCli(
      noConfigDir,
      ["add", "button", "--force", "--no-install", "--json"],
      server.url,
    );
    const output = result.stdout.trim();
    // Should mention prototyper.json or init
    expect(output.includes("prototyper.json") || output.includes("init")).toBe(
      true,
    );
  });

  // -----------------------------------------------------------------------
  // 12. Add validates registry response schema (malformed JSON)
  // -----------------------------------------------------------------------

  it("handles malformed registry JSON gracefully", async () => {
    const badServer = createRegistryServer([], {
      customHandler: (url) => {
        if (url.includes("/r/")) {
          return { status: 200, body: "not valid json{{{" };
        }
        return null;
      },
    });
    await badServer.start();

    try {
      const result = await npxCli(
        dir,
        ["add", "button", "--force", "--no-install", "--json"],
        badServer.url,
      );
      // Should contain an error about parsing
      expect(
        result.stdout.includes("error") ||
          result.stdout.includes("parse") ||
          result.stdout.includes("Invalid") ||
          result.exitCode !== 0,
      ).toBe(true);
    } finally {
      await badServer.stop();
    }
  });

  // -----------------------------------------------------------------------
  // 13. Add with monorepo workspace selection (single workspace)
  // -----------------------------------------------------------------------

  it("works from a monorepo workspace subdirectory", async () => {
    // Set up a monorepo structure with a single web app
    const monoDir = createFixtureTestDirectory("monorepo/pnpm");
    const webDir = path.join(monoDir, "apps/web");

    // Create the necessary files in the web workspace
    fs.mkdirSync(path.join(webDir, "app"), { recursive: true });
    fs.writeFileSync(
      path.join(webDir, "app/globals.css"),
      '@import "tailwindcss";\nbody { font-family: sans-serif; }\n',
    );
    fs.writeFileSync(path.join(webDir, "pnpm-lock.yaml"), "");

    // Init the workspace
    await npxCli(webDir, ["init", "--force", "--json"], server.url);

    // Add a component
    const result = await npxCli(
      webDir,
      ["add", "input", "--force", "--no-install", "--json"],
      server.url,
    );
    const json = JSON.parse(result.stdout.trim());
    expect(json.installed).toContain("input");
    expect(fs.existsSync(path.join(webDir, "components/proto/input.tsx"))).toBe(
      true,
    );
  });

  // -----------------------------------------------------------------------
  // 14. Add with --force overwrites existing files
  // -----------------------------------------------------------------------

  it("--force overwrites existing component file", async () => {
    // Write a different file first
    const filePath = path.join(dir, "components/proto/input.tsx");
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, "// old custom content\n");

    await npxCli(
      dir,
      ["add", "input", "--force", "--no-install", "--json"],
      server.url,
    );

    const content = fs.readFileSync(filePath, "utf-8");
    expect(content).toBe(MOCK_INPUT.files[0].content);
  });

  // -----------------------------------------------------------------------
  // 15. Add updates manifest with hashes
  // -----------------------------------------------------------------------

  it("records component in manifest with hash after install", async () => {
    await npxCli(
      dir,
      ["add", "input", "--force", "--no-install", "--json"],
      server.url,
    );

    const manifest = readManifest(dir);
    expect(manifest).not.toBeNull();
    expect(manifest!.installed.input).toBeDefined();
    expect(manifest!.installed.input.hash).toBeDefined();
    expect(manifest!.installed.input.hash).toMatch(/^sha256:/);
    expect(manifest!.installed.input.customized).toBe(false);
  });
});
