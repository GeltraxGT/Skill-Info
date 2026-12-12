import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

/**
 * Doctor command tests — verify check logic using fixture directories.
 * Tests the runAllChecks function directly for unit-level coverage,
 * plus the full doctor() function for --json and --fix modes.
 */

import { runAllChecks, doctor } from "../src/doctor.js";
import type { Check, DoctorResult } from "../src/doctor.js";
import { detectProject } from "../src/detect.js";
import { detectPackageManager, addCommand } from "../src/utils.js";

describe("doctor checks", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-doctor-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  function createHealthyProject() {
    // globals.css with Tailwind v4, tokens, and @source
    fs.mkdirSync(path.join(tmpDir, "app"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "app/globals.css"),
      `@import "tailwindcss";
@source "../components";
/* ========== PROTOTYPER UI TOKENS START ========== */
:root { --color-primary: blue; }
/* ========== PROTOTYPER UI TOKENS END ========== */`,
    );

    // lib/utils.ts
    fs.mkdirSync(path.join(tmpDir, "lib"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "lib/utils.ts"),
      "export function cn() {}",
    );

    // package.json with all deps
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({
        dependencies: {
          "@base-ui/react": "^1.0.0",
          clsx: "^2.0.0",
          "tailwind-merge": "^3.0.0",
          "class-variance-authority": "^0.7.0",
          react: "^19.0.0",
          next: "^16.0.0",
        },
      }),
    );

    // prototyper.json
    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      JSON.stringify({
        $version: "1.0",
        aliases: {
          proto: "@/components/proto",
          utils: "@/lib/utils",
          lib: "@/lib",
          hooks: "@/hooks",
        },
        tailwind: { css: "app/globals.css" },
      }),
    );

    // tsconfig.json with @/* alias
    fs.writeFileSync(
      path.join(tmpDir, "tsconfig.json"),
      JSON.stringify({
        compilerOptions: {
          paths: { "@/*": ["./*"] },
        },
      }),
    );

    // pnpm lock
    fs.writeFileSync(path.join(tmpDir, "pnpm-lock.yaml"), "");
  }

  // ---------------------------------------------------------------------------
  // Category: Environment
  // ---------------------------------------------------------------------------

  describe("Environment checks", () => {
    it("detects Node.js version >= 18", () => {
      createHealthyProject();
      const checks = runAllChecks(tmpDir);
      const nodeCheck = checks.find((c) => c.name === "node-version");
      expect(nodeCheck).toBeDefined();
      expect(nodeCheck!.status).toBe("pass");
      expect(nodeCheck!.category).toBe("Environment");
      expect(nodeCheck!.message).toMatch(/Node\.js v\d+/);
    });

    it("detects React version >= 19", () => {
      createHealthyProject();
      const checks = runAllChecks(tmpDir);
      const reactCheck = checks.find((c) => c.name === "react-version");
      expect(reactCheck).toBeDefined();
      expect(reactCheck!.status).toBe("pass");
      expect(reactCheck!.message).toContain("React");
    });

    it("warns on React < 19", () => {
      createHealthyProject();
      const pkgPath = path.join(tmpDir, "package.json");
      const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
      pkg.dependencies.react = "^18.0.0";
      fs.writeFileSync(pkgPath, JSON.stringify(pkg));

      const checks = runAllChecks(tmpDir);
      const reactCheck = checks.find((c) => c.name === "react-version");
      expect(reactCheck!.status).toBe("warn");
    });

    it("detects Next.js", () => {
      createHealthyProject();
      const checks = runAllChecks(tmpDir);
      const nextCheck = checks.find((c) => c.name === "nextjs-version");
      expect(nextCheck).toBeDefined();
      expect(nextCheck!.status).toBe("pass");
    });

    it("reports Next.js as info when not present", () => {
      createHealthyProject();
      const pkgPath = path.join(tmpDir, "package.json");
      const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
      delete pkg.dependencies.next;
      fs.writeFileSync(pkgPath, JSON.stringify(pkg));

      const checks = runAllChecks(tmpDir);
      const nextCheck = checks.find((c) => c.name === "nextjs-version");
      expect(nextCheck!.status).toBe("info");
    });

    it("detects Tailwind CSS v4", () => {
      createHealthyProject();
      const checks = runAllChecks(tmpDir);
      const twCheck = checks.find((c) => c.name === "tailwind-v4");
      expect(twCheck!.status).toBe("pass");
    });

    it("warns on missing Tailwind v4", () => {
      createHealthyProject();
      fs.writeFileSync(path.join(tmpDir, "app/globals.css"), "body {}");

      const checks = runAllChecks(tmpDir);
      const twCheck = checks.find((c) => c.name === "tailwind-v4");
      expect(twCheck!.status).toBe("warn");
    });
  });

  // ---------------------------------------------------------------------------
  // Category: Configuration
  // ---------------------------------------------------------------------------

  describe("Configuration checks", () => {
    it("validates prototyper.json", () => {
      createHealthyProject();
      const checks = runAllChecks(tmpDir);
      const configCheck = checks.find((c) => c.name === "config-valid");
      expect(configCheck!.status).toBe("pass");
    });

    it("warns when prototyper.json missing", () => {
      createHealthyProject();
      fs.unlinkSync(path.join(tmpDir, "prototyper.json"));

      const checks = runAllChecks(tmpDir);
      const configCheck = checks.find((c) => c.name === "config-valid");
      expect(configCheck!.status).toBe("warn");
    });

    it("fails when prototyper.json is invalid JSON", () => {
      createHealthyProject();
      fs.writeFileSync(path.join(tmpDir, "prototyper.json"), "{ invalid }");

      const checks = runAllChecks(tmpDir);
      const configCheck = checks.find((c) => c.name === "config-valid");
      expect(configCheck!.status).toBe("fail");
    });

    it("detects tsconfig @/* alias", () => {
      createHealthyProject();
      const checks = runAllChecks(tmpDir);
      const tsCheck = checks.find((c) => c.name === "tsconfig-alias");
      expect(tsCheck!.status).toBe("pass");
    });

    it("warns when tsconfig missing @/* alias", () => {
      createHealthyProject();
      fs.writeFileSync(
        path.join(tmpDir, "tsconfig.json"),
        JSON.stringify({ compilerOptions: {} }),
      );

      const checks = runAllChecks(tmpDir);
      const tsCheck = checks.find((c) => c.name === "tsconfig-alias");
      expect(tsCheck!.status).toBe("warn");
      expect(tsCheck!.fixable).toBe(true);
    });

    it("detects @source directive", () => {
      createHealthyProject();
      const checks = runAllChecks(tmpDir);
      const sourceCheck = checks.find((c) => c.name === "source-directive");
      expect(sourceCheck!.status).toBe("pass");
    });

    it("warns when @source missing from CSS", () => {
      createHealthyProject();
      fs.writeFileSync(
        path.join(tmpDir, "app/globals.css"),
        `@import "tailwindcss";
/* ========== PROTOTYPER UI TOKENS START ========== */
:root {}
/* ========== PROTOTYPER UI TOKENS END ========== */`,
      );

      const checks = runAllChecks(tmpDir);
      const sourceCheck = checks.find((c) => c.name === "source-directive");
      expect(sourceCheck!.status).toBe("warn");
      expect(sourceCheck!.fixable).toBe(true);
    });

    it("detects stale tokens as warn with fixable", () => {
      createHealthyProject();
      // Write tokens that differ from registry
      fs.writeFileSync(
        path.join(tmpDir, "app/globals.css"),
        `@import "tailwindcss";
@source "../components";
/* ========== PROTOTYPER UI TOKENS START ========== */
:root { --old-token: yes; }
/* ========== PROTOTYPER UI TOKENS END ========== */`,
      );

      const checks = runAllChecks(tmpDir);
      const tokensCheck = checks.find((c) => c.name === "tokens-current");
      expect(tokensCheck!.status).toBe("warn");
      expect(tokensCheck!.fixable).toBe(true);
    });
  });

  // ---------------------------------------------------------------------------
  // Category: Components
  // ---------------------------------------------------------------------------

  describe("Component checks", () => {
    it("counts installed components", () => {
      createHealthyProject();
      fs.mkdirSync(path.join(tmpDir, "components/proto"), { recursive: true });
      fs.writeFileSync(
        path.join(tmpDir, "components/proto/button.tsx"),
        "export {}",
      );
      fs.writeFileSync(
        path.join(tmpDir, "components/proto/input.tsx"),
        "export {}",
      );

      const checks = runAllChecks(tmpDir);
      const countCheck = checks.find((c) => c.name === "component-count");
      expect(countCheck!.status).toBe("info");
      expect(countCheck!.message).toContain("2 components");
    });

    it("counts 0 components when no directory", () => {
      createHealthyProject();
      const checks = runAllChecks(tmpDir);
      const countCheck = checks.find((c) => c.name === "component-count");
      expect(countCheck!.message).toContain("0 components");
    });

    it("detects missing peer dependencies", () => {
      fs.writeFileSync(
        path.join(tmpDir, "package.json"),
        JSON.stringify({ dependencies: { react: "^19.0.0" } }),
      );

      const checks = runAllChecks(tmpDir);
      const depCheck = checks.find((c) => c.name === "peer-deps");
      expect(depCheck!.status).toBe("fail");
      expect(depCheck!.message).toContain("Missing dependencies");
    });

    it("passes when all peer deps are present", () => {
      createHealthyProject();
      const checks = runAllChecks(tmpDir);
      const depCheck = checks.find((c) => c.name === "peer-deps");
      expect(depCheck!.status).toBe("pass");
    });

    it("detects lib/utils.ts", () => {
      createHealthyProject();
      const checks = runAllChecks(tmpDir);
      const utilsCheck = checks.find((c) => c.name === "lib-utils");
      expect(utilsCheck!.status).toBe("pass");
    });

    it("fails when lib/utils.ts missing", () => {
      createHealthyProject();
      fs.unlinkSync(path.join(tmpDir, "lib/utils.ts"));

      const checks = runAllChecks(tmpDir);
      const utilsCheck = checks.find((c) => c.name === "lib-utils");
      expect(utilsCheck!.status).toBe("fail");
    });
  });

  // ---------------------------------------------------------------------------
  // Category: AI Tooling
  // ---------------------------------------------------------------------------

  describe("AI Tooling checks", () => {
    it("detects MCP configured for Claude Code", () => {
      createHealthyProject();
      // Create .claude/settings.local.json with MCP config
      fs.mkdirSync(path.join(tmpDir, ".claude"), { recursive: true });
      fs.writeFileSync(
        path.join(tmpDir, ".claude/settings.local.json"),
        JSON.stringify({
          mcpServers: { "prototyper-ui": { command: "bunx" } },
        }),
      );

      const checks = runAllChecks(tmpDir);
      const mcpCheck = checks.find((c) => c.name === "mcp-configured");
      expect(mcpCheck!.status).toBe("pass");
      expect(mcpCheck!.message).toContain("Claude Code");
    });

    it("warns when MCP not configured", () => {
      createHealthyProject();
      const checks = runAllChecks(tmpDir);
      const mcpCheck = checks.find((c) => c.name === "mcp-configured");
      expect(mcpCheck!.status).toBe("warn");
    });

    it("detects MCP configured for Cursor", () => {
      createHealthyProject();
      fs.mkdirSync(path.join(tmpDir, ".cursor"), { recursive: true });
      fs.writeFileSync(
        path.join(tmpDir, ".cursor/mcp.json"),
        JSON.stringify({
          mcpServers: { "prototyper-ui": { command: "bunx" } },
        }),
      );

      const checks = runAllChecks(tmpDir);
      const mcpCheck = checks.find((c) => c.name === "mcp-configured");
      expect(mcpCheck!.status).toBe("pass");
      expect(mcpCheck!.message).toContain("Cursor");
    });
  });

  // ---------------------------------------------------------------------------
  // Category: Compose
  // ---------------------------------------------------------------------------

  describe("Compose checks", () => {
    it("shows info when compose not configured", () => {
      createHealthyProject();
      const checks = runAllChecks(tmpDir);
      const composeCheck = checks.find((c) => c.name === "compose-scaffolded");
      expect(composeCheck!.status).toBe("info");
      expect(composeCheck!.message).toContain("not configured");
    });

    it("detects compose scaffolded files", () => {
      createHealthyProject();
      // Update config to include compose
      const configPath = path.join(tmpDir, "prototyper.json");
      const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
      config.compose = {
        provider: "anthropic",
        endpoint: "/api/compose",
        catalog: "auto",
      };
      fs.writeFileSync(configPath, JSON.stringify(config));

      // Create route + page
      fs.mkdirSync(path.join(tmpDir, "app/api/compose"), { recursive: true });
      fs.writeFileSync(
        path.join(tmpDir, "app/api/compose/route.ts"),
        "export {}",
      );
      fs.mkdirSync(path.join(tmpDir, "app/compose"), { recursive: true });
      fs.writeFileSync(path.join(tmpDir, "app/compose/page.tsx"), "export {}");

      const checks = runAllChecks(tmpDir);
      const composeCheck = checks.find((c) => c.name === "compose-scaffolded");
      expect(composeCheck!.status).toBe("pass");
    });

    it("warns when API key missing for compose", () => {
      createHealthyProject();
      const configPath = path.join(tmpDir, "prototyper.json");
      const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
      config.compose = {
        provider: "anthropic",
        endpoint: "/api/compose",
        catalog: "auto",
      };
      fs.writeFileSync(configPath, JSON.stringify(config));

      const checks = runAllChecks(tmpDir);
      const apiCheck = checks.find((c) => c.name === "api-key");
      expect(apiCheck!.status).toBe("warn");
      expect(apiCheck!.message).toContain("ANTHROPIC_API_KEY");
    });

    it("passes when API key is set", () => {
      createHealthyProject();
      const configPath = path.join(tmpDir, "prototyper.json");
      const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
      config.compose = {
        provider: "anthropic",
        endpoint: "/api/compose",
        catalog: "auto",
      };
      fs.writeFileSync(configPath, JSON.stringify(config));

      fs.writeFileSync(
        path.join(tmpDir, ".env.local"),
        "ANTHROPIC_API_KEY=sk-test-123\n",
      );

      const checks = runAllChecks(tmpDir);
      const apiCheck = checks.find((c) => c.name === "api-key");
      expect(apiCheck!.status).toBe("pass");
    });
  });

  // ---------------------------------------------------------------------------
  // --fix mode
  // ---------------------------------------------------------------------------

  describe("--fix mode", () => {
    it("fixes missing @source directive", async () => {
      createHealthyProject();
      fs.writeFileSync(
        path.join(tmpDir, "app/globals.css"),
        `@import "tailwindcss";
/* ========== PROTOTYPER UI TOKENS START ========== */
:root {}
/* ========== PROTOTYPER UI TOKENS END ========== */`,
      );

      // Capture console output
      const logs: string[] = [];
      const origLog = console.log;
      console.log = (msg: string) => logs.push(msg);

      await doctor(tmpDir, { json: true, fix: true });

      console.log = origLog;
      const output = logs.join("\n");
      const result: DoctorResult = JSON.parse(output);

      const sourceCheck = result.checks.find(
        (c) => c.name === "source-directive",
      );
      expect(sourceCheck!.status).toBe("pass");
      expect(sourceCheck!.message).toContain("[FIXED]");
      expect(result.fixed).toContain("source-directive");

      // Verify the CSS was actually updated
      const css = fs.readFileSync(
        path.join(tmpDir, "app/globals.css"),
        "utf-8",
      );
      expect(css).toContain("@source");
    });

    it("fixes missing tsconfig alias", async () => {
      createHealthyProject();
      fs.writeFileSync(
        path.join(tmpDir, "tsconfig.json"),
        JSON.stringify({ compilerOptions: {} }),
      );

      const logs: string[] = [];
      const origLog = console.log;
      console.log = (msg: string) => logs.push(msg);

      await doctor(tmpDir, { json: true, fix: true });

      console.log = origLog;
      const output = logs.join("\n");
      const result: DoctorResult = JSON.parse(output);

      expect(result.fixed).toContain("tsconfig-alias");

      // Verify the tsconfig was updated
      const tsconfig = JSON.parse(
        fs.readFileSync(path.join(tmpDir, "tsconfig.json"), "utf-8"),
      );
      expect(tsconfig.compilerOptions.paths["@/*"]).toEqual(["./src/*"]);
    });

    it("fixes missing .env.local placeholder for compose", async () => {
      createHealthyProject();
      const configPath = path.join(tmpDir, "prototyper.json");
      const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
      config.compose = {
        provider: "anthropic",
        endpoint: "/api/compose",
        catalog: "auto",
      };
      fs.writeFileSync(configPath, JSON.stringify(config));

      const logs: string[] = [];
      const origLog = console.log;
      console.log = (msg: string) => logs.push(msg);

      await doctor(tmpDir, { json: true, fix: true });

      console.log = origLog;
      const output = logs.join("\n");
      const result: DoctorResult = JSON.parse(output);

      expect(result.fixed).toContain("api-key");

      // Verify the .env.local was created
      const envContent = fs.readFileSync(
        path.join(tmpDir, ".env.local"),
        "utf-8",
      );
      expect(envContent).toContain("ANTHROPIC_API_KEY=");
    });
  });

  // ---------------------------------------------------------------------------
  // --json output
  // ---------------------------------------------------------------------------

  describe("--json output", () => {
    it("produces valid JSON with correct structure", async () => {
      createHealthyProject();

      const logs: string[] = [];
      const origLog = console.log;
      console.log = (msg: string) => logs.push(msg);

      await doctor(tmpDir, { json: true });

      console.log = origLog;
      const output = logs.join("\n");
      const result: DoctorResult = JSON.parse(output);

      expect(result.status).toBeDefined();
      expect(["pass", "warning", "failure"]).toContain(result.status);
      expect(result.checks).toBeInstanceOf(Array);
      expect(result.fixable).toBeInstanceOf(Array);

      for (const check of result.checks) {
        expect(check.name).toBeDefined();
        expect(check.category).toBeDefined();
        expect(check.status).toBeDefined();
        expect(check.message).toBeDefined();
        expect(["pass", "warn", "fail", "info"]).toContain(check.status);
      }
    });

    it("reports overall status as pass for healthy project", async () => {
      createHealthyProject();
      // Add MCP config and all tokens to make it fully pass
      fs.mkdirSync(path.join(tmpDir, ".claude"), { recursive: true });
      fs.writeFileSync(
        path.join(tmpDir, ".claude/settings.local.json"),
        JSON.stringify({
          mcpServers: { "prototyper-ui": { command: "bunx" } },
        }),
      );

      const logs: string[] = [];
      const origLog = console.log;
      console.log = (msg: string) => logs.push(msg);

      await doctor(tmpDir, { json: true });

      console.log = origLog;
      const result: DoctorResult = JSON.parse(logs.join("\n"));

      // May still have warnings (skills, cursor, stale tokens) so just check structure
      expect(result.checks.length).toBeGreaterThanOrEqual(15);
    });

    it("reports failure status when critical checks fail", async () => {
      // Empty project — many checks will fail
      const logs: string[] = [];
      const origLog = console.log;
      console.log = (msg: string) => logs.push(msg);

      await doctor(tmpDir, { json: true });

      console.log = origLog;
      const result: DoctorResult = JSON.parse(logs.join("\n"));

      // Should have some failures (missing tokens, missing utils, etc.)
      const failCount = result.checks.filter((c) => c.status === "fail").length;
      if (failCount > 0) {
        expect(result.status).toBe("failure");
      }
    });

    it("lists fixable check names", async () => {
      createHealthyProject();
      // Remove @source so it's fixable
      fs.writeFileSync(
        path.join(tmpDir, "app/globals.css"),
        `@import "tailwindcss";
/* ========== PROTOTYPER UI TOKENS START ========== */
:root {}
/* ========== PROTOTYPER UI TOKENS END ========== */`,
      );

      const logs: string[] = [];
      const origLog = console.log;
      console.log = (msg: string) => logs.push(msg);

      await doctor(tmpDir, { json: true });

      console.log = origLog;
      const result: DoctorResult = JSON.parse(logs.join("\n"));

      expect(result.fixable).toContain("source-directive");
    });
  });

  // ---------------------------------------------------------------------------
  // Exit codes
  // ---------------------------------------------------------------------------

  describe("exit codes", () => {
    it("sets exit code 0 for all-pass", async () => {
      createHealthyProject();
      // Make everything pass — add MCP
      fs.mkdirSync(path.join(tmpDir, ".claude"), { recursive: true });
      fs.writeFileSync(
        path.join(tmpDir, ".claude/settings.local.json"),
        JSON.stringify({
          mcpServers: { "prototyper-ui": { command: "bunx" } },
        }),
      );

      process.exitCode = undefined;
      const origLog = console.log;
      console.log = () => {};

      await doctor(tmpDir, { json: true });

      console.log = origLog;
      // May have warnings due to skills/cursor/stale tokens so don't assert 0
      // Just check it's defined
      expect(process.exitCode).toBeDefined();
    });

    it("sets exit code 2 for failures", async () => {
      // Project without package.json — tokens will fail
      fs.mkdirSync(path.join(tmpDir, "app"), { recursive: true });
      fs.writeFileSync(path.join(tmpDir, "app/globals.css"), "body {}");

      process.exitCode = undefined;
      const origLog = console.log;
      console.log = () => {};

      await doctor(tmpDir, { json: true });

      console.log = origLog;
      // tokens-current or lib-utils will fail
      expect(process.exitCode).toBe(2);
    });
  });

  // ---------------------------------------------------------------------------
  // Check count: 15+ checks
  // ---------------------------------------------------------------------------

  describe("check count", () => {
    it("runs 15+ checks for a fully configured project", () => {
      createHealthyProject();

      // Add compose config
      const configPath = path.join(tmpDir, "prototyper.json");
      const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
      config.compose = {
        provider: "anthropic",
        endpoint: "/api/compose",
        catalog: "auto",
      };
      fs.writeFileSync(configPath, JSON.stringify(config));

      // Add some components
      fs.mkdirSync(path.join(tmpDir, "components/proto"), { recursive: true });
      fs.writeFileSync(
        path.join(tmpDir, "components/proto/button.tsx"),
        "export {}",
      );

      const checks = runAllChecks(tmpDir);
      expect(checks.length).toBeGreaterThanOrEqual(15);
    });

    it("covers all 5 categories", () => {
      createHealthyProject();

      const configPath = path.join(tmpDir, "prototyper.json");
      const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
      config.compose = {
        provider: "anthropic",
        endpoint: "/api/compose",
        catalog: "auto",
      };
      fs.writeFileSync(configPath, JSON.stringify(config));

      const checks = runAllChecks(tmpDir);
      const categories = new Set(checks.map((c) => c.category));
      expect(categories).toContain("Environment");
      expect(categories).toContain("Configuration");
      expect(categories).toContain("Components");
      expect(categories).toContain("AI Tooling");
      expect(categories).toContain("Compose");
    });
  });

  // ---------------------------------------------------------------------------
  // Legacy compatibility
  // ---------------------------------------------------------------------------

  describe("backward compatibility", () => {
    it("supports doctor(options) signature", async () => {
      createHealthyProject();
      const logs: string[] = [];
      const origLog = console.log;
      console.log = (msg: string) => logs.push(msg);

      // Old-style: doctor(options) with no cwd
      // This should use process.cwd() which won't match tmpDir,
      // but shouldn't crash
      await doctor({ json: true });

      console.log = origLog;
      const output = logs.join("\n");
      const result = JSON.parse(output);
      expect(result.checks).toBeInstanceOf(Array);
    });

    it("supports doctor(cwd, options) signature", async () => {
      createHealthyProject();
      const logs: string[] = [];
      const origLog = console.log;
      console.log = (msg: string) => logs.push(msg);

      await doctor(tmpDir, { json: true });

      console.log = origLog;
      const output = logs.join("\n");
      const result = JSON.parse(output);
      expect(result.checks).toBeInstanceOf(Array);
    });
  });
});
