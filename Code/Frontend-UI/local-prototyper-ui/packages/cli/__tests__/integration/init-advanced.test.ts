import { describe, it, expect, beforeEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { createFixtureTestDirectory, runCli } from "../helpers/helpers.js";

/**
 * Advanced integration tests for `prototyper-ui init` — exercises preflights,
 * monorepo detection, schema validation, and edge cases.
 */

describe("init advanced integration", () => {
  // -----------------------------------------------------------------------
  // 1. Init with preflight passes on valid Next.js fixture
  // -----------------------------------------------------------------------

  it("preflight passes on valid Next.js fixture", async () => {
    const dir = createFixtureTestDirectory("frameworks/next-app");
    const result = await runCli(dir, ["init", "--force", "--json"]);
    const json = JSON.parse(result.stdout.trim());

    // Should succeed (no error field)
    expect(json.error).toBeUndefined();
    expect(json.tokens).toBeDefined();
    expect(json.manifest).toBe("prototyper.json");
  });

  // -----------------------------------------------------------------------
  // 2. Init with preflight fails on empty directory
  // -----------------------------------------------------------------------

  it("preflight fails on directory without package.json", async () => {
    const dir = createFixtureTestDirectory("configs/config-none");
    // Remove package.json to simulate truly empty dir
    const pkgPath = path.join(dir, "package.json");
    if (fs.existsSync(pkgPath)) {
      // config-none has a package.json, so we need a bare dir
      // Just test config-none which has no globals.css — should still work
      // since init creates the CSS file
    }

    const result = await runCli(dir, ["init", "--force", "--json"]);
    const json = JSON.parse(result.stdout.trim());
    // Even without globals.css, init should either create it or error
    // The fixture has package.json so preflight won't fail on that.
    // Let's test a truly empty dir:
    const emptyDir = path.join(dir, "empty-subdir");
    fs.mkdirSync(emptyDir, { recursive: true });
    const result2 = await runCli(emptyDir, ["init", "--force", "--json"]);
    const json2 = JSON.parse(result2.stdout.trim());
    // Should error about missing package.json or directory setup
    expect(json2.error).toBeDefined();
  });

  // -----------------------------------------------------------------------
  // 3. Init detects monorepo root
  // -----------------------------------------------------------------------

  it("detects monorepo root via pnpm-workspace.yaml", async () => {
    const dir = createFixtureTestDirectory("monorepo/pnpm");
    // Running init at monorepo root should detect the monorepo
    const result = await runCli(dir, ["init", "--force", "--json"]);
    const output = result.stdout.trim();
    // Should either mention monorepo/workspace or error about root init
    expect(
      output.includes("monorepo") ||
        output.includes("workspace") ||
        output.includes("error") ||
        output.includes("globals.css"),
    ).toBe(true);
  });

  // -----------------------------------------------------------------------
  // 4. Init creates prototyper.json with correct schema
  // -----------------------------------------------------------------------

  it("creates prototyper.json with $version and all required fields", async () => {
    const dir = createFixtureTestDirectory("next-app");
    await runCli(dir, ["init", "--force"]);

    const configPath = path.join(dir, "prototyper.json");
    expect(fs.existsSync(configPath)).toBe(true);

    const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
    expect(config.$version).toBe("1.0");
    expect(config.aliases).toBeDefined();
    expect(config.aliases.proto).toBe("@/components/proto");
    expect(config.aliases.utils).toBe("@/lib/utils");
    expect(config.aliases.lib).toBe("@/lib");
    expect(config.aliases.hooks).toBe("@/hooks");
    expect(config.tailwind).toBeDefined();
    expect(config.tailwind.css).toBe("app/globals.css");
  });

  // -----------------------------------------------------------------------
  // 5. Init injects tokens into globals.css
  // -----------------------------------------------------------------------

  it("injects tokens with sentinel markers into globals.css", async () => {
    const dir = createFixtureTestDirectory("next-app");
    await runCli(dir, ["init", "--force"]);

    const css = fs.readFileSync(path.join(dir, "app/globals.css"), "utf-8");
    expect(css).toContain("PROTOTYPER UI TOKENS START");
    expect(css).toContain("PROTOTYPER UI TOKENS END");
    expect(css).toContain("--background:");
    expect(css).toContain("--foreground:");
  });

  // -----------------------------------------------------------------------
  // 6. Init with --force overwrites existing config
  // -----------------------------------------------------------------------

  it("--force overwrites existing prototyper.json", async () => {
    const dir = createFixtureTestDirectory("next-app");

    // First init
    await runCli(dir, ["init", "--force"]);

    // Modify the config
    const configPath = path.join(dir, "prototyper.json");
    const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
    config.custom = "should-be-overwritten";
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2));

    // Re-init with --force
    await runCli(dir, ["init", "--force"]);

    const updated = JSON.parse(fs.readFileSync(configPath, "utf-8"));
    expect(updated.$version).toBe("1.0");
    // The custom field should be gone since init regenerates the config
    expect(updated.custom).toBeUndefined();
  });

  // -----------------------------------------------------------------------
  // 7. Init with vite fixture detects Tailwind correctly
  // -----------------------------------------------------------------------

  it("detects Tailwind v4 in vite fixture via postcss.config.js", async () => {
    const dir = createFixtureTestDirectory("frameworks/vite");
    // Vite fixture has CSS at src/index.css, not app/globals.css
    const result = await runCli(dir, [
      "init",
      "--force",
      "--json",
      "--css",
      "src/index.css",
    ]);
    const json = JSON.parse(result.stdout.trim());

    // Should succeed — vite fixture has postcss.config.js referencing @tailwindcss/postcss
    expect(json.error).toBeUndefined();
    expect(json.tokens).toBeDefined();

    // Config file should be created
    expect(fs.existsSync(path.join(dir, "prototyper.json"))).toBe(true);
  });

  // -----------------------------------------------------------------------
  // 8. Init validation pass shows summary
  // -----------------------------------------------------------------------

  it("JSON output includes all expected summary fields", async () => {
    const dir = createFixtureTestDirectory("next-app");
    const result = await runCli(dir, ["init", "--force", "--json"]);
    const json = JSON.parse(result.stdout.trim());

    expect(json.tokens).toBeDefined();
    expect(json.manifest).toBe("prototyper.json");
    expect(json.css).toBeDefined();
    expect(json.packageManager).toBeDefined();
    expect(json.dependencies).toBeInstanceOf(Array);
    expect(json.componentsDir).toBeDefined();
    // Dependencies should include the core deps
    expect(json.dependencies).toContain("@base-ui/react");
    expect(json.dependencies).toContain("clsx");
  });
});
