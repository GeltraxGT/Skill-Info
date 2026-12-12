import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { extractThemeTokens, exportContext } from "../src/context-export.js";

const FIXTURES_DIR = path.resolve(import.meta.dirname, "fixtures");
const CONTEXT_FIXTURE = path.join(FIXTURES_DIR, "context-export");

// ---------------------------------------------------------------------------
// extractThemeTokens (unit)
// ---------------------------------------------------------------------------

describe("extractThemeTokens", () => {
  it("extracts light and dark tokens from CSS", () => {
    const css = `
:root {
  --background: 100% 0 0;
  --foreground: 14.05% 0.004 285.8;
  --primary: 39.11% 0.084 240.8;
  --radius: 0.5rem;
}

.dark {
  --background: 14.05% 0.004 285.8;
  --foreground: 98.48% 0 0;
}
`;
    const tokens = extractThemeTokens(css);

    expect(tokens.light["--background"]).toBe("100% 0 0");
    expect(tokens.light["--foreground"]).toBe("14.05% 0.004 285.8");
    expect(tokens.light["--primary"]).toBe("39.11% 0.084 240.8");
    expect(tokens.light["--radius"]).toBe("0.5rem");

    expect(tokens.dark["--background"]).toBe("14.05% 0.004 285.8");
    expect(tokens.dark["--foreground"]).toBe("98.48% 0 0");
  });

  it("returns empty objects for CSS without :root or .dark", () => {
    const tokens = extractThemeTokens("body { color: red; }");
    expect(Object.keys(tokens.light)).toHaveLength(0);
    expect(Object.keys(tokens.dark)).toHaveLength(0);
  });

  it("handles empty string", () => {
    const tokens = extractThemeTokens("");
    expect(Object.keys(tokens.light)).toHaveLength(0);
    expect(Object.keys(tokens.dark)).toHaveLength(0);
  });
});

// ---------------------------------------------------------------------------
// exportContext (integration with fixture)
// ---------------------------------------------------------------------------

describe("exportContext", () => {
  it("collects installed components from fixture", async () => {
    const logs: string[] = [];
    const origLog = console.log;
    console.log = (...args: unknown[]) => logs.push(args.join(" "));

    try {
      await exportContext(CONTEXT_FIXTURE, {});
    } finally {
      console.log = origLog;
    }

    const output = logs.join("\n");

    // Should list the header
    expect(output).toContain("=== PROTOTYPER UI PROJECT CONTEXT ===");

    // Should find installed components
    expect(output).toContain("=== INSTALLED COMPONENTS (2) ===");
    expect(output).toContain("Button:");
    expect(output).toContain("Card:");

    // Button should show variant info
    expect(output).toMatch(
      /variant\s*\(.*default.*outline.*ghost.*destructive.*\)/,
    );
    expect(output).toMatch(/size\s*\(.*sm.*default.*lg.*\)/);
  });

  it("extracts theme tokens from fixture globals.css", async () => {
    const logs: string[] = [];
    const origLog = console.log;
    console.log = (...args: unknown[]) => logs.push(args.join(" "));

    try {
      await exportContext(CONTEXT_FIXTURE, {});
    } finally {
      console.log = origLog;
    }

    const output = logs.join("\n");

    expect(output).toContain("=== THEME TOKENS");
    expect(output).toContain("--primary: 39.11% 0.084 240.8");
    expect(output).toContain("--background: 100% 0 0");
    expect(output).toContain("--radius: 0.5rem");
  });

  it("JSON mode outputs valid JSON", async () => {
    const logs: string[] = [];
    const origLog = console.log;
    console.log = (...args: unknown[]) => logs.push(args.join(" "));

    try {
      await exportContext(CONTEXT_FIXTURE, { json: true });
    } finally {
      console.log = origLog;
    }

    const output = logs.join("\n");
    const data = JSON.parse(output);

    expect(data).toHaveProperty("generated");
    expect(data).toHaveProperty("components");
    expect(data).toHaveProperty("theme");
    expect(data).toHaveProperty("structure");
    expect(data).toHaveProperty("commands");

    // Components
    expect(data.components).toHaveLength(2);
    const button = data.components.find(
      (c: { name: string }) => c.name === "button",
    );
    expect(button).toBeDefined();
    expect(button.variants).toHaveProperty("variant");
    expect(button.variants.variant).toContain("default");

    // Theme
    expect(data.theme.light["--primary"]).toBe("39.11% 0.084 240.8");
    expect(data.theme.dark["--background"]).toBe("14.05% 0.004 285.8");
  });

  it("includes CLI commands list", async () => {
    const logs: string[] = [];
    const origLog = console.log;
    console.log = (...args: unknown[]) => logs.push(args.join(" "));

    try {
      await exportContext(CONTEXT_FIXTURE, {});
    } finally {
      console.log = origLog;
    }

    const output = logs.join("\n");

    expect(output).toContain("=== CLI COMMANDS ===");
    expect(output).toContain("bunx @prototyperco/cli add <component>");
    expect(output).toContain("bunx @prototyperco/cli doctor");
    expect(output).toContain("bunx @prototyperco/cli export:context");
  });

  it("writes to file with --output", async () => {
    const tmpDir = path.join(os.tmpdir(), `prototyper-ctx-test-${Date.now()}`);
    fs.mkdirSync(tmpDir, { recursive: true });
    const outFile = path.join(tmpDir, "context.txt");

    const logs: string[] = [];
    const origLog = console.log;
    console.log = (...args: unknown[]) => logs.push(args.join(" "));

    try {
      await exportContext(CONTEXT_FIXTURE, { output: outFile });
    } finally {
      console.log = origLog;
    }

    expect(fs.existsSync(outFile)).toBe(true);
    const content = fs.readFileSync(outFile, "utf-8");
    expect(content).toContain("=== PROTOTYPER UI PROJECT CONTEXT ===");
    expect(content).toContain("Button:");

    // Cleanup
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("shows error when no config found", async () => {
    const tmpDir = path.join(
      os.tmpdir(),
      `prototyper-ctx-noconfig-${Date.now()}`,
    );
    fs.mkdirSync(tmpDir, { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "package.json"), "{}", "utf-8");

    const logs: string[] = [];
    const origLog = console.log;
    console.log = (...args: unknown[]) => logs.push(args.join(" "));

    try {
      await exportContext(tmpDir, {});
    } finally {
      console.log = origLog;
    }

    const output = logs.join("\n");
    expect(output).toContain("No prototyper.json or components.json found");

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });
});
