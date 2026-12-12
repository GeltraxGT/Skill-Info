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
 * Integration tests for `prototyper-ui update` — spawns the real CLI binary
 * against a mock registry server and verifies update behavior.
 *
 * With config-aware paths, components install to components/proto/ (not ui/).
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

// Updated registry versions for testing update detection
const MOCK_BUTTON_V2: MockRegistryItem = {
  ...MOCK_BUTTON,
  files: [
    {
      path: "ui/button.tsx",
      type: "registry:ui",
      target: "components/proto/button.tsx",
      content:
        '"use client";\nexport function Button({ children }) { return <button>{children}</button>; }\nexport const buttonVariants = {};\n',
    },
  ],
};

const MOCK_INPUT_V2: MockRegistryItem = {
  ...MOCK_INPUT,
  files: [
    {
      path: "ui/input.tsx",
      type: "registry:ui",
      target: "components/proto/input.tsx",
      content:
        '"use client";\nexport function Input({ type }) { return <input type={type} />; }\n',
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

describe("update integration", () => {
  let dir: string;

  beforeEach(() => {
    dir = createFixtureTestDirectory("next-app");
  });

  function getComponentPath(name: string): string {
    const candidates = [
      path.join(dir, "components/proto", `${name}.tsx`),
      path.join(dir, "src/components/proto", `${name}.tsx`),
    ];

    const existing = candidates.find((candidate) => fs.existsSync(candidate));
    return existing ?? candidates[0];
  }

  // Helper: init project and add a component
  async function initAndAdd(...componentNames: string[]) {
    const initResult = await npxCli(
      dir,
      ["init", "--force", "--json"],
      server.url,
    );
    expect(initResult.exitCode).toBe(0);
    for (const name of componentNames) {
      const addResult = await npxCli(
        dir,
        ["add", name, "--force", "--no-install", "--json"],
        server.url,
      );
      expect(addResult.exitCode).toBe(0);
      expect(fs.existsSync(getComponentPath(name))).toBe(true);
    }
  }

  // -----------------------------------------------------------------------
  // Update detects changes
  // -----------------------------------------------------------------------

  it("detects changes and updates modified component", async () => {
    await initAndAdd("button");

    // Modify button.tsx locally — now in proto/ directory
    const buttonPath = getComponentPath("button");
    fs.writeFileSync(buttonPath, "// locally modified\n");

    const result = await npxCli(
      dir,
      ["update", "--force", "--json"],
      server.url,
    );
    const json = JSON.parse(result.stdout.trim());
    expect(json.updated).toContain("button");
  });

  // -----------------------------------------------------------------------
  // Up-to-date detection
  // -----------------------------------------------------------------------

  it("detects component as up to date when unchanged", async () => {
    await initAndAdd("button");

    const result = await npxCli(
      dir,
      ["update", "--force", "--json"],
      server.url,
    );
    const json = JSON.parse(result.stdout.trim());
    expect(json.errors).toEqual([]);
    expect(json.upToDate).toContain("button");
  });

  // -----------------------------------------------------------------------
  // Dry-run
  // -----------------------------------------------------------------------

  it("dry-run does not overwrite modified file", async () => {
    await initAndAdd("button");

    const buttonPath = getComponentPath("button");
    const modifiedContent = "// locally modified content\n";
    fs.writeFileSync(buttonPath, modifiedContent);

    const result = await npxCli(
      dir,
      ["update", "--dry-run", "--force", "--json"],
      server.url,
    );
    const json = JSON.parse(result.stdout.trim());
    // New dry-run format: files array with action field
    const buttonFile = json.files.find((f: { path: string }) =>
      f.path.includes("button"),
    );
    expect(buttonFile).toBeDefined();
    expect(buttonFile.action).toBe("overwrite");

    // File should still have the modified content
    const fileContent = fs.readFileSync(buttonPath, "utf-8");
    expect(fileContent).toBe(modifiedContent);
  });

  // -----------------------------------------------------------------------
  // Force mode
  // -----------------------------------------------------------------------

  it("force mode overwrites modified file with registry version", async () => {
    await initAndAdd("button");

    const buttonPath = getComponentPath("button");
    fs.writeFileSync(buttonPath, "// locally modified\n");

    await npxCli(dir, ["update", "--force", "--json"], server.url);

    const fileContent = fs.readFileSync(buttonPath, "utf-8");
    expect(fileContent).toBe(MOCK_BUTTON.files[0].content);
  });

  // -----------------------------------------------------------------------
  // No components installed
  // -----------------------------------------------------------------------

  it("reports error when no components are installed", async () => {
    await npxCli(dir, ["init", "--force", "--json"], server.url);

    const result = await npxCli(dir, ["update", "--json"], server.url);
    const json = JSON.parse(result.stdout.trim());
    expect(json.code).toBe("COMPONENTS_DIR_NOT_FOUND");
    expect(json.error).toBe("No components directory found");
    expect(json.suggestion).toContain("add <component>");
  });

  // -----------------------------------------------------------------------
  // Registry unreachable
  // -----------------------------------------------------------------------

  it("puts component in errors when registry returns 500", async () => {
    await initAndAdd("button");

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
        ["update", "--force", "--json"],
        errorServer.url,
      );
      const json = JSON.parse(result.stdout.trim());
      expect(json.errors).toContain("button");
    } finally {
      await errorServer.stop();
    }
  });

  // -----------------------------------------------------------------------
  // JSON output structure
  // -----------------------------------------------------------------------

  it("JSON output has all expected fields", async () => {
    await initAndAdd("button");

    const result = await npxCli(
      dir,
      ["update", "--force", "--json"],
      server.url,
    );
    const json = JSON.parse(result.stdout.trim());
    expect(json).toHaveProperty("updated");
    expect(json).toHaveProperty("skipped");
    expect(json).toHaveProperty("upToDate");
    expect(json).toHaveProperty("errors");
    expect(Array.isArray(json.updated)).toBe(true);
    expect(Array.isArray(json.skipped)).toBe(true);
    expect(Array.isArray(json.upToDate)).toBe(true);
    expect(Array.isArray(json.errors)).toBe(true);
  });

  // -----------------------------------------------------------------------
  // Multiple components
  // -----------------------------------------------------------------------

  it("handles multiple components: modified in updated, unchanged in upToDate", async () => {
    await initAndAdd("button", "input");

    // Modify only button
    const buttonPath = getComponentPath("button");
    fs.writeFileSync(buttonPath, "// modified button\n");

    const result = await npxCli(
      dir,
      ["update", "--force", "--json"],
      server.url,
    );
    const json = JSON.parse(result.stdout.trim());
    expect(json.updated).toContain("button");
    expect(json.upToDate).toContain("input");
  });

  // -----------------------------------------------------------------------
  // Config required
  // -----------------------------------------------------------------------

  it("errors when no config file exists", async () => {
    const noConfigDir = createFixtureTestDirectory("next-app");
    const result = await npxCli(noConfigDir, ["update", "--json"], server.url);
    const json = JSON.parse(result.stdout.trim());
    expect(json.code).toBe("CONFIG_NOT_FOUND");
    expect(json.error).toBe("No prototyper.json found");
    expect(json.suggestion).toContain("init");
  });

  // -----------------------------------------------------------------------
  // M3.1: Pristine components auto-detected and batch-updated
  // -----------------------------------------------------------------------

  it("auto-updates pristine components (hash matches manifest)", async () => {
    await initAndAdd("button");

    // Verify manifest has the correct hash after add
    const manifest = readManifest(dir);
    expect(manifest.installed.button).toBeDefined();
    expect(manifest.installed.button.hash).toBe(
      computeHash(MOCK_BUTTON.files[0].content),
    );

    // Component is pristine (file == installed hash) and matches registry
    // => should be in upToDate since content hasn't changed
    const result = await npxCli(
      dir,
      ["update", "--force", "--json"],
      server.url,
    );
    const json = JSON.parse(result.stdout.trim());
    expect(json.upToDate).toContain("button");
  });

  // -----------------------------------------------------------------------
  // M3.1: Customized components detected and asked individually
  // -----------------------------------------------------------------------

  it("skips customized components in JSON mode (without --force)", async () => {
    // Use a server with v2 content so there's an actual update available
    const v2Server = createRegistryServer([MOCK_BUTTON_V2, MOCK_INPUT_V2]);
    await v2Server.start();

    try {
      // Install with v1 content from original server
      await initAndAdd("button");

      // Modify button locally (making it customized)
      const buttonPath = getComponentPath("button");
      fs.writeFileSync(buttonPath, "// my custom button code\n");

      // Now update against v2 server without --force
      // In JSON mode without --force, customized components should be skipped
      const result = await npxCli(dir, ["update", "--json"], v2Server.url);
      const json = JSON.parse(result.stdout.trim());
      expect(json.skipped).toContain("button");

      // File should still have the custom content
      const fileContent = fs.readFileSync(buttonPath, "utf-8");
      expect(fileContent).toBe("// my custom button code\n");
    } finally {
      await v2Server.stop();
    }
  });

  // -----------------------------------------------------------------------
  // M3.1: Skip preserves local file
  // -----------------------------------------------------------------------

  it("skip preserves local file for customized component", async () => {
    const v2Server = createRegistryServer([MOCK_BUTTON_V2]);
    await v2Server.start();

    try {
      await initAndAdd("button");

      const buttonPath = getComponentPath("button");
      const customContent =
        "// my custom modifications\nexport function Button() {}\n";
      fs.writeFileSync(buttonPath, customContent);

      // JSON mode without --force skips customized
      const result = await npxCli(dir, ["update", "--json"], v2Server.url);
      const json = JSON.parse(result.stdout.trim());
      expect(json.skipped).toContain("button");

      // Verify file is unchanged
      const fileContent = fs.readFileSync(buttonPath, "utf-8");
      expect(fileContent).toBe(customContent);
    } finally {
      await v2Server.stop();
    }
  });

  // -----------------------------------------------------------------------
  // M3.1: --force updates everything including customized
  // -----------------------------------------------------------------------

  it("--force updates customized components", async () => {
    const v2Server = createRegistryServer([MOCK_BUTTON_V2]);
    await v2Server.start();

    try {
      await initAndAdd("button");

      const buttonPath = getComponentPath("button");
      fs.writeFileSync(buttonPath, "// my custom button code\n");

      const result = await npxCli(
        dir,
        ["update", "--force", "--json"],
        v2Server.url,
      );
      const json = JSON.parse(result.stdout.trim());
      expect(json.updated).toContain("button");

      // File should now have v2 content
      const fileContent = fs.readFileSync(buttonPath, "utf-8");
      expect(fileContent).toBe(MOCK_BUTTON_V2.files[0].content);
    } finally {
      await v2Server.stop();
    }
  });

  // -----------------------------------------------------------------------
  // M3.4: Audit trail written to manifest
  // -----------------------------------------------------------------------

  it("writes audit trail to manifest after update", async () => {
    const v2Server = createRegistryServer([MOCK_BUTTON_V2]);
    await v2Server.start();

    try {
      await initAndAdd("button");

      const buttonPath = getComponentPath("button");
      fs.writeFileSync(buttonPath, "// modified for update\n");

      await npxCli(dir, ["update", "--force", "--json"], v2Server.url);

      // Read raw manifest to check audit trail
      const raw = JSON.parse(
        fs.readFileSync(path.join(dir, "prototyper-manifest.json"), "utf8"),
      );
      expect(raw.lastUpdate).toBeDefined();
      expect(typeof raw.lastUpdate).toBe("string");
      // Verify it's a valid ISO timestamp
      expect(new Date(raw.lastUpdate).toISOString()).toBe(raw.lastUpdate);
      expect(raw.updated).toContain("button");
      expect(raw.log).toBeDefined();
      expect(Array.isArray(raw.log)).toBe(true);
      expect(raw.log.length).toBeGreaterThan(0);
      expect(raw.log[0].component).toBe("button");
      expect(raw.log[0].action).toBe("updated");
    } finally {
      await v2Server.stop();
    }
  });

  // -----------------------------------------------------------------------
  // M3.4: Hash updated after update
  // -----------------------------------------------------------------------

  it("updates hash in manifest after successful update", async () => {
    const v2Server = createRegistryServer([MOCK_BUTTON_V2]);
    await v2Server.start();

    try {
      await initAndAdd("button");

      // Get initial hash
      const manifestBefore = readManifest(dir);
      const hashBefore = manifestBefore.installed.button.hash;

      // Modify to trigger update
      const buttonPath = getComponentPath("button");
      fs.writeFileSync(buttonPath, "// modified for update\n");

      await npxCli(dir, ["update", "--force", "--json"], v2Server.url);

      // Hash should be updated to match v2 content
      const manifestAfter = readManifest(dir);
      const hashAfter = manifestAfter.installed.button.hash;
      expect(hashAfter).not.toBe(hashBefore);
      expect(hashAfter).toBe(computeHash(MOCK_BUTTON_V2.files[0].content));
      expect(manifestAfter.installed.button.customized).toBe(false);
    } finally {
      await v2Server.stop();
    }
  });

  // -----------------------------------------------------------------------
  // M3.4: Skipped customized components marked in manifest
  // -----------------------------------------------------------------------

  it("marks skipped customized components in manifest", async () => {
    const v2Server = createRegistryServer([MOCK_BUTTON_V2]);
    await v2Server.start();

    try {
      await initAndAdd("button");

      const buttonPath = getComponentPath("button");
      fs.writeFileSync(buttonPath, "// customized code\n");

      // JSON mode without --force skips customized
      await npxCli(dir, ["update", "--json"], v2Server.url);

      // Manifest should show customized: true
      const manifest = readManifest(dir);
      expect(manifest.installed.button.customized).toBe(true);
    } finally {
      await v2Server.stop();
    }
  });

  // -----------------------------------------------------------------------
  // M3: JSON output includes audit log
  // -----------------------------------------------------------------------

  it("JSON output includes lastUpdate and log fields", async () => {
    const v2Server = createRegistryServer([MOCK_BUTTON_V2, MOCK_INPUT_V2]);
    await v2Server.start();

    try {
      await initAndAdd("button", "input");

      // Modify button (customized), leave input (pristine but different from v2)
      const buttonPath = getComponentPath("button");
      fs.writeFileSync(buttonPath, "// customized button\n");

      const result = await npxCli(
        dir,
        ["update", "--force", "--json"],
        v2Server.url,
      );
      const json = JSON.parse(result.stdout.trim());

      expect(json.lastUpdate).toBeDefined();
      expect(json.log).toBeDefined();
      expect(Array.isArray(json.log)).toBe(true);

      // Both should be updated with --force
      expect(json.updated).toContain("button");
      expect(json.updated).toContain("input");
    } finally {
      await v2Server.stop();
    }
  });

  // -----------------------------------------------------------------------
  // Dry-run does not write audit trail
  // -----------------------------------------------------------------------

  it("dry-run does not write audit trail to manifest", async () => {
    const v2Server = createRegistryServer([MOCK_BUTTON_V2]);
    await v2Server.start();

    try {
      await initAndAdd("button");

      const buttonPath = getComponentPath("button");
      fs.writeFileSync(buttonPath, "// modified\n");

      // Get manifest state before dry-run
      const manifestBefore = readManifest(dir);
      const hashBefore = manifestBefore.installed.button.hash;

      await npxCli(
        dir,
        ["update", "--dry-run", "--force", "--json"],
        v2Server.url,
      );

      // Manifest should be unchanged after dry-run
      const manifestAfter = readManifest(dir);
      expect(manifestAfter.installed.button.hash).toBe(hashBefore);

      const raw = JSON.parse(
        fs.readFileSync(path.join(dir, "prototyper-manifest.json"), "utf8"),
      );
      expect(raw.lastUpdate).toBeUndefined();
    } finally {
      await v2Server.stop();
    }
  });
});
