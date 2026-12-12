import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { createFixtureTestDirectory, npxCli } from "../helpers/helpers.js";
import {
  createRegistryServer,
  type MockRegistryItem,
  type MockServer,
} from "../helpers/registry-server.js";
import { computeHash, readManifest } from "../../src/manifest.js";

/**
 * Advanced integration tests for `prototyper-ui update` and `prototyper-ui diff`
 * — exercises dry-run JSON output, pristine vs. customized detection via hashes,
 * batch updates, --force overwrite, and diff structured output.
 */

const MOCK_BUTTON_V1: MockRegistryItem = {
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
        '"use client";\nexport function Button() { return <button />; }\n',
    },
  ],
};

const MOCK_INPUT_V1: MockRegistryItem = {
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

const MOCK_BUTTON_V2: MockRegistryItem = {
  ...MOCK_BUTTON_V1,
  files: [
    {
      path: "ui/button.tsx",
      type: "registry:ui",
      target: "components/proto/button.tsx",
      content:
        '"use client";\nexport function Button({ children }: { children: React.ReactNode }) { return <button>{children}</button>; }\n',
    },
  ],
};

const MOCK_INPUT_V2: MockRegistryItem = {
  ...MOCK_INPUT_V1,
  files: [
    {
      path: "ui/input.tsx",
      type: "registry:ui",
      target: "components/proto/input.tsx",
      content:
        '"use client";\nexport function Input({ type }: { type?: string }) { return <input type={type} />; }\n',
    },
  ],
};

let v1Server: MockServer;

beforeAll(async () => {
  v1Server = createRegistryServer([MOCK_BUTTON_V1, MOCK_INPUT_V1]);
  await v1Server.start();
});

afterAll(async () => {
  await v1Server.stop();
});

describe("update/diff advanced integration", () => {
  let dir: string;

  beforeEach(async () => {
    dir = createFixtureTestDirectory("next-app");
    await npxCli(dir, ["init", "--force", "--json"], v1Server.url);
  });

  async function initAndAdd(...names: string[]) {
    for (const name of names) {
      await npxCli(
        dir,
        ["add", name, "--force", "--no-install", "--json"],
        v1Server.url,
      );
    }
  }

  // -----------------------------------------------------------------------
  // 1. Update with --dry-run shows what would change
  // -----------------------------------------------------------------------

  it("update --dry-run shows what would change", async () => {
    await initAndAdd("button");

    // Modify locally so update detects a difference
    const buttonPath = path.join(dir, "components/proto/button.tsx");
    fs.writeFileSync(buttonPath, "// locally modified\n");

    const result = await npxCli(
      dir,
      ["update", "--dry-run", "--force", "--json"],
      v1Server.url,
    );
    const json = JSON.parse(result.stdout.trim());

    // Should have files array with an overwrite action
    expect(json.files).toBeInstanceOf(Array);
    const buttonFile = json.files.find((f: { path: string }) =>
      f.path.includes("button"),
    );
    expect(buttonFile).toBeDefined();
    expect(buttonFile.action).toBe("overwrite");

    // File should NOT have been overwritten
    const content = fs.readFileSync(buttonPath, "utf-8");
    expect(content).toBe("// locally modified\n");
  });

  // -----------------------------------------------------------------------
  // 2. Update with --dry-run --json outputs DryRunResult
  // -----------------------------------------------------------------------

  it("update --dry-run --json outputs structured DryRunResult", async () => {
    await initAndAdd("button", "input");

    const result = await npxCli(
      dir,
      ["update", "--dry-run", "--force", "--json"],
      v1Server.url,
    );
    const json = JSON.parse(result.stdout.trim());

    expect(json.files).toBeInstanceOf(Array);
    // Both components should be reported (as skip since content matches)
    expect(json.files.length).toBeGreaterThanOrEqual(2);

    for (const file of json.files) {
      expect(file.path).toBeDefined();
      expect(file.action).toBeDefined();
      expect(["create", "overwrite", "skip"]).toContain(file.action);
    }
  });

  // -----------------------------------------------------------------------
  // 3. Update detects pristine vs customized via hash
  // -----------------------------------------------------------------------

  it("detects pristine (unchanged) component via manifest hash", async () => {
    await initAndAdd("button");

    // Component should be pristine (not modified)
    const manifest = readManifest(dir);
    expect(manifest.installed.button).toBeDefined();
    expect(manifest.installed.button.customized).toBe(false);

    const result = await npxCli(
      dir,
      ["update", "--force", "--json"],
      v1Server.url,
    );
    const json = JSON.parse(result.stdout.trim());
    // Pristine and same content → upToDate
    expect(json.upToDate).toContain("button");
  });

  // -----------------------------------------------------------------------
  // 4. Update batch-updates pristine components
  // -----------------------------------------------------------------------

  it("batch-updates multiple pristine components when registry has new versions", async () => {
    await initAndAdd("button", "input");

    // Start a v2 server with updated content
    const v2Server = createRegistryServer([MOCK_BUTTON_V2, MOCK_INPUT_V2]);
    await v2Server.start();

    try {
      const result = await npxCli(
        dir,
        ["update", "--force", "--json"],
        v2Server.url,
      );
      const json = JSON.parse(result.stdout.trim());
      expect(json.updated).toContain("button");
      expect(json.updated).toContain("input");

      // Verify files match v2 content
      const buttonContent = fs.readFileSync(
        path.join(dir, "components/proto/button.tsx"),
        "utf-8",
      );
      expect(buttonContent).toBe(MOCK_BUTTON_V2.files[0].content);

      const inputContent = fs.readFileSync(
        path.join(dir, "components/proto/input.tsx"),
        "utf-8",
      );
      expect(inputContent).toBe(MOCK_INPUT_V2.files[0].content);
    } finally {
      await v2Server.stop();
    }
  });

  // -----------------------------------------------------------------------
  // 5. Update skips customized components (no --force)
  // -----------------------------------------------------------------------

  it("skips customized components without --force", async () => {
    await initAndAdd("button");

    const v2Server = createRegistryServer([MOCK_BUTTON_V2]);
    await v2Server.start();

    try {
      // Customize the button locally
      const buttonPath = path.join(dir, "components/proto/button.tsx");
      fs.writeFileSync(buttonPath, "// my custom button\n");

      // Update without --force
      const result = await npxCli(dir, ["update", "--json"], v2Server.url);
      const json = JSON.parse(result.stdout.trim());
      expect(json.skipped).toContain("button");

      // File should still have custom content
      const content = fs.readFileSync(buttonPath, "utf-8");
      expect(content).toBe("// my custom button\n");
    } finally {
      await v2Server.stop();
    }
  });

  // -----------------------------------------------------------------------
  // 6. Update with --force overwrites everything
  // -----------------------------------------------------------------------

  it("--force overwrites customized components", async () => {
    await initAndAdd("button");

    const v2Server = createRegistryServer([MOCK_BUTTON_V2]);
    await v2Server.start();

    try {
      const buttonPath = path.join(dir, "components/proto/button.tsx");
      fs.writeFileSync(buttonPath, "// my custom button\n");

      const result = await npxCli(
        dir,
        ["update", "--force", "--json"],
        v2Server.url,
      );
      const json = JSON.parse(result.stdout.trim());
      expect(json.updated).toContain("button");

      const content = fs.readFileSync(buttonPath, "utf-8");
      expect(content).toBe(MOCK_BUTTON_V2.files[0].content);
    } finally {
      await v2Server.stop();
    }
  });

  // -----------------------------------------------------------------------
  // 7. Diff shows unified diff for modified component
  // -----------------------------------------------------------------------

  it("diff reports modified component", async () => {
    await initAndAdd("button");

    // Modify button locally
    const buttonPath = path.join(dir, "components/proto/button.tsx");
    fs.writeFileSync(buttonPath, "// locally modified\n");

    const result = await npxCli(dir, ["diff", "--json"], v1Server.url);
    const json = JSON.parse(result.stdout.trim());
    expect(json.modified).toContain("button");
    expect(json.upToDate).not.toContain("button");
  });

  // -----------------------------------------------------------------------
  // 8. Diff --json outputs structured result
  // -----------------------------------------------------------------------

  it("diff --json outputs structured result with all fields", async () => {
    await initAndAdd("button", "input");

    // Modify only button
    const buttonPath = path.join(dir, "components/proto/button.tsx");
    fs.writeFileSync(buttonPath, "// modified button\n");

    const result = await npxCli(dir, ["diff", "--json"], v1Server.url);
    const json = JSON.parse(result.stdout.trim());

    expect(json).toHaveProperty("modified");
    expect(json).toHaveProperty("upToDate");
    expect(json).toHaveProperty("errors");
    expect(Array.isArray(json.modified)).toBe(true);
    expect(Array.isArray(json.upToDate)).toBe(true);
    expect(Array.isArray(json.errors)).toBe(true);

    expect(json.modified).toContain("button");
    expect(json.upToDate).toContain("input");
  });
});
