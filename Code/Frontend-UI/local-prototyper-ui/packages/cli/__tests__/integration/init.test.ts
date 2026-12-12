import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  createFixtureTestDirectory,
  runCli,
  cssHasProperties,
} from "../helpers/helpers.js";

/**
 * Integration tests for `prototyper-ui init` — spawns the real CLI binary
 * against fixture project directories and verifies file outputs.
 */

describe("init integration", () => {
  let dir: string;

  beforeEach(() => {
    dir = createFixtureTestDirectory("next-app");
  });

  // -----------------------------------------------------------------------
  // Default init
  // -----------------------------------------------------------------------

  it("injects tokens into globals.css", async () => {
    const result = await runCli(dir, ["init", "--force"]);
    const css = fs.readFileSync(path.join(dir, "app/globals.css"), "utf-8");
    expect(css).toContain("PROTOTYPER UI TOKENS START");
    expect(css).toContain("PROTOTYPER UI TOKENS END");
  });

  it("creates lib/utils.ts", async () => {
    await runCli(dir, ["init", "--force"]);
    const utilsPath = path.join(dir, "lib/utils.ts");
    expect(fs.existsSync(utilsPath)).toBe(true);
    const content = fs.readFileSync(utilsPath, "utf-8");
    expect(content).toContain("cn(");
    expect(content).toContain("clsx");
    expect(content).toContain("twMerge");
  });

  it("writes prototyper.json config", async () => {
    await runCli(dir, ["init", "--force"]);
    const configPath = path.join(dir, "prototyper.json");
    expect(fs.existsSync(configPath)).toBe(true);
    const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
    expect(config.$version).toBe("1.0");
    expect(config.tailwind.css).toBe("app/globals.css");
    expect(config.aliases).toBeDefined();
    expect(config.aliases.proto).toBe("@/components/proto");
  });

  // -----------------------------------------------------------------------
  // CSS content validation
  // -----------------------------------------------------------------------

  it("tokens contain expected CSS custom properties", async () => {
    await runCli(dir, ["init", "--force"]);
    const css = fs.readFileSync(path.join(dir, "app/globals.css"), "utf-8");
    const check = cssHasProperties(css, [
      {
        selector: ":root",
        properties: { "--background": /\d/ },
      },
    ]);
    expect(check.pass).toBe(true);
  });

  it("preserves existing user CSS", async () => {
    await runCli(dir, ["init", "--force"]);
    const css = fs.readFileSync(path.join(dir, "app/globals.css"), "utf-8");
    // Original body rule should still be there
    expect(css).toContain("font-family: sans-serif");
  });

  // -----------------------------------------------------------------------
  // Idempotent re-init
  // -----------------------------------------------------------------------

  it("running init twice produces identical output", async () => {
    await runCli(dir, ["init", "--force"]);
    const first = fs.readFileSync(path.join(dir, "app/globals.css"), "utf-8");

    await runCli(dir, ["init", "--force"]);
    const second = fs.readFileSync(path.join(dir, "app/globals.css"), "utf-8");

    expect(first).toBe(second);
  });

  // -----------------------------------------------------------------------
  // Missing globals.css with --css flag
  // -----------------------------------------------------------------------

  it("creates CSS file with --css flag pointing to nonexistent file", async () => {
    // Remove existing globals.css
    fs.unlinkSync(path.join(dir, "app/globals.css"));

    await runCli(dir, ["init", "--force", "--css", "styles/custom.css"]);
    const cssPath = path.join(dir, "styles/custom.css");
    expect(fs.existsSync(cssPath)).toBe(true);
    const content = fs.readFileSync(cssPath, "utf-8");
    expect(content).toContain("PROTOTYPER UI TOKENS");
  });

  // -----------------------------------------------------------------------
  // JSON mode output
  // -----------------------------------------------------------------------

  it("outputs valid JSON in --json mode", async () => {
    const result = await runCli(dir, ["init", "--force", "--json"]);
    const json = JSON.parse(result.stdout.trim());
    expect(json.tokens).toBeDefined();
    expect(json.manifest).toBe("prototyper.json");
    expect(json.css).toBeDefined();
    expect(json.packageManager).toBeDefined();
    expect(json.dependencies).toBeInstanceOf(Array);
  });

  it("JSON output includes expected dependencies", async () => {
    const result = await runCli(dir, ["init", "--force", "--json"]);
    const json = JSON.parse(result.stdout.trim());
    expect(json.dependencies).toContain("@base-ui/react");
    expect(json.dependencies).toContain("clsx");
    expect(json.dependencies).toContain("tailwind-merge");
    expect(json.dependencies).toContain("class-variance-authority");
  });

  // -----------------------------------------------------------------------
  // Dry-run mode
  // -----------------------------------------------------------------------

  it("dry-run does not modify files", async () => {
    const cssBefore = fs.readFileSync(
      path.join(dir, "app/globals.css"),
      "utf-8",
    );
    const filesBefore = new Set(listAllFiles(dir));

    await runCli(dir, ["init", "--force", "--dry-run"]);

    const cssAfter = fs.readFileSync(
      path.join(dir, "app/globals.css"),
      "utf-8",
    );
    expect(cssAfter).toBe(cssBefore);

    // No new files should be created
    const filesAfter = new Set(listAllFiles(dir));
    const newFiles = [...filesAfter].filter((f) => !filesBefore.has(f));
    expect(newFiles).toEqual([]);
  });

  // -----------------------------------------------------------------------
  // Token replacement
  // -----------------------------------------------------------------------

  it("replaces existing tokens while preserving user CSS", async () => {
    // First init
    await runCli(dir, ["init", "--force"]);

    // Add user CSS after tokens
    const cssPath = path.join(dir, "app/globals.css");
    const css = fs.readFileSync(cssPath, "utf-8");
    fs.writeFileSync(cssPath, css + "\n.my-class { color: red; }\n");

    // Re-init
    await runCli(dir, ["init", "--force"]);
    const updated = fs.readFileSync(cssPath, "utf-8");
    expect(updated).toContain("PROTOTYPER UI TOKENS START");
    expect(updated).toContain(".my-class { color: red; }");
  });

  // -----------------------------------------------------------------------
  // Utils skip when exists
  // -----------------------------------------------------------------------

  it("does not overwrite existing lib/utils.ts", async () => {
    // Create custom utils first
    fs.mkdirSync(path.join(dir, "lib"), { recursive: true });
    fs.writeFileSync(path.join(dir, "lib/utils.ts"), "// my custom utils");

    await runCli(dir, ["init", "--force"]);

    const content = fs.readFileSync(path.join(dir, "lib/utils.ts"), "utf-8");
    expect(content).toBe("// my custom utils");
  });

  // -----------------------------------------------------------------------
  // src/ detection
  // -----------------------------------------------------------------------

  it("creates src/lib/utils.ts when src/ exists", async () => {
    fs.mkdirSync(path.join(dir, "src/app"), { recursive: true });
    // Move globals.css to src/app/
    const original = fs.readFileSync(
      path.join(dir, "app/globals.css"),
      "utf-8",
    );
    fs.writeFileSync(path.join(dir, "src/app/globals.css"), original);

    await runCli(dir, ["init", "--force"]);

    expect(fs.existsSync(path.join(dir, "src/lib/utils.ts"))).toBe(true);
  });

  // -----------------------------------------------------------------------
  // Package manager detection
  // -----------------------------------------------------------------------

  it("detects pnpm from lock file", async () => {
    const result = await runCli(dir, ["init", "--force", "--json"]);
    const json = JSON.parse(result.stdout.trim());
    expect(json.packageManager).toBe("pnpm");
  });

  // -----------------------------------------------------------------------
  // Basic fixture (no tailwind)
  // -----------------------------------------------------------------------

  it("still applies tokens to project without tailwind", async () => {
    const basicDir = createFixtureTestDirectory("basic");
    const result = await runCli(basicDir, ["init", "--force", "--json"]);
    const json = JSON.parse(result.stdout.trim());
    expect(json.tokens).toBeDefined();
  });

  // -----------------------------------------------------------------------
  // Missing globals.css without --css flag → error in JSON mode
  // -----------------------------------------------------------------------

  it("errors in JSON mode when no globals.css and no --css flag", async () => {
    // Remove the entire app/ directory
    fs.rmSync(path.join(dir, "app"), { recursive: true, force: true });

    const result = await runCli(dir, ["init", "--force", "--json"]);
    const json = JSON.parse(result.stdout.trim());
    expect(json.error).toBeDefined();
    expect(json.error).toContain("globals.css");
  });

  // -----------------------------------------------------------------------
  // Dark mode tokens present
  // -----------------------------------------------------------------------

  it("tokens include dark mode section", async () => {
    await runCli(dir, ["init", "--force"]);
    const css = fs.readFileSync(path.join(dir, "app/globals.css"), "utf-8");
    expect(css).toContain(".dark");
    expect(css).toContain("--background:");
  });

  // -----------------------------------------------------------------------
  // CSS utilities present
  // -----------------------------------------------------------------------

  it("tokens include CSS utilities", async () => {
    await runCli(dir, ["init", "--force"]);
    const css = fs.readFileSync(path.join(dir, "app/globals.css"), "utf-8");
    expect(css).toContain("@utility focus-ring");
    expect(css).toContain("@utility status-disabled");
  });

  // -----------------------------------------------------------------------
  // @theme section present
  // -----------------------------------------------------------------------

  it("tokens include @theme section with color registration", async () => {
    await runCli(dir, ["init", "--force"]);
    const css = fs.readFileSync(path.join(dir, "app/globals.css"), "utf-8");
    expect(css).toContain("@theme");
    expect(css).toContain("--color-primary:");
    expect(css).toContain("--shadow-surface:");
    expect(css).toContain("--ease-out-fluid:");
  });

  // -----------------------------------------------------------------------
  // Manifest componentsDir matches src detection
  // -----------------------------------------------------------------------

  it("manifest componentsDir is src/components when src/ exists", async () => {
    fs.mkdirSync(path.join(dir, "src/app"), { recursive: true });
    const original = fs.readFileSync(
      path.join(dir, "app/globals.css"),
      "utf-8",
    );
    fs.writeFileSync(path.join(dir, "src/app/globals.css"), original);

    const result = await runCli(dir, ["init", "--force", "--json"]);
    const json = JSON.parse(result.stdout.trim());
    expect(json.componentsDir).toBe("src/components");
  });

  // -----------------------------------------------------------------------
  // Detects npm from package-lock.json
  // -----------------------------------------------------------------------

  it("detects npm when package-lock.json exists", async () => {
    // Remove pnpm lock, add npm lock
    fs.unlinkSync(path.join(dir, "pnpm-lock.yaml"));
    fs.writeFileSync(path.join(dir, "package-lock.json"), "{}");

    const result = await runCli(dir, ["init", "--force", "--json"]);
    const json = JSON.parse(result.stdout.trim());
    expect(json.packageManager).toBe("npm");
  });

  // -----------------------------------------------------------------------
  // Detects yarn from yarn.lock
  // -----------------------------------------------------------------------

  it("detects yarn when yarn.lock exists", async () => {
    fs.unlinkSync(path.join(dir, "pnpm-lock.yaml"));
    fs.writeFileSync(path.join(dir, "yarn.lock"), "");

    const result = await runCli(dir, ["init", "--force", "--json"]);
    const json = JSON.parse(result.stdout.trim());
    expect(json.packageManager).toBe("yarn");
  });

  // -----------------------------------------------------------------------
  // Stream UI scaffolding via JSON mode
  // -----------------------------------------------------------------------

  it("JSON output includes componentsDir field", async () => {
    const result = await runCli(dir, ["init", "--force", "--json"]);
    const json = JSON.parse(result.stdout.trim());
    expect(json.componentsDir).toBe("components");
  });

  // -----------------------------------------------------------------------
  // --compose flag creates compose files
  // -----------------------------------------------------------------------

  it("--compose flag scaffolds compose files in JSON mode", async () => {
    const result = await runCli(dir, [
      "init",
      "--force",
      "--json",
      "--compose",
    ]);
    const json = JSON.parse(result.stdout.trim());
    expect(json.compose).toBeDefined();
    expect(json.compose.files).toBeInstanceOf(Array);
    expect(json.compose.files.length).toBeGreaterThan(0);

    // Verify actual files on disk
    expect(fs.existsSync(path.join(dir, "compose/catalog.ts"))).toBe(true);
    expect(fs.existsSync(path.join(dir, "compose/renderer.tsx"))).toBe(true);
    expect(fs.existsSync(path.join(dir, "compose/ai.ts"))).toBe(true);
  });

  it("--compose adds compose dependencies", async () => {
    const result = await runCli(dir, [
      "init",
      "--force",
      "--json",
      "--compose",
    ]);
    const json = JSON.parse(result.stdout.trim());
    expect(json.dependencies).toContain("@prototyperco/compose");
    expect(json.dependencies).toContain("zod");
  });

  // -----------------------------------------------------------------------
  // Tokens contain easing and animation keyframes
  // -----------------------------------------------------------------------

  it("tokens contain easing and animation definitions", async () => {
    await runCli(dir, ["init", "--force"]);
    const css = fs.readFileSync(path.join(dir, "app/globals.css"), "utf-8");
    expect(css).toContain("--ease-smooth:");
    expect(css).toContain("@keyframes accordion-down");
    expect(css).toContain("@keyframes progress-indeterminate");
  });
});

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function listAllFiles(dir: string): string[] {
  const result: string[] = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      result.push(...listAllFiles(fullPath));
    } else {
      result.push(path.relative(dir, fullPath));
    }
  }
  return result;
}
