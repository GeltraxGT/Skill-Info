import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

/**
 * Tests for MCP CLI subcommand configuration (mcp init).
 * Tests the file-writing logic for Claude Code, Cursor, VS Code, and Gemini CLI configs.
 */

// We test the ai-setup module directly since mcp.ts delegates to it
import { configureMCPForTool, detectAITools } from "../src/ai-setup.js";

describe("mcp: configureMCPForTool", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-mcp-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("configures Claude Code (.claude/settings.local.json)", () => {
    const result = configureMCPForTool("Claude Code", tmpDir);
    expect(result).toBe(true);

    const settingsPath = path.join(tmpDir, ".claude/settings.local.json");
    expect(fs.existsSync(settingsPath)).toBe(true);

    const settings = JSON.parse(fs.readFileSync(settingsPath, "utf-8"));
    expect(settings.mcpServers).toBeDefined();
    expect(settings.mcpServers["prototyper-ui"]).toBeDefined();
    expect(settings.mcpServers["prototyper-ui"].command).toBe("npx");
    expect(settings.mcpServers["prototyper-ui"].args).toEqual([
      "-y",
      "@prototyperco/mcp@latest",
    ]);
  });

  it("configures Cursor (.cursor/mcp.json)", () => {
    const result = configureMCPForTool("Cursor", tmpDir);
    expect(result).toBe(true);

    const mcpPath = path.join(tmpDir, ".cursor/mcp.json");
    expect(fs.existsSync(mcpPath)).toBe(true);

    const config = JSON.parse(fs.readFileSync(mcpPath, "utf-8"));
    expect(config.mcpServers).toBeDefined();
    expect(config.mcpServers["prototyper-ui"]).toBeDefined();
    expect(config.mcpServers["prototyper-ui"].command).toBe("npx");
  });

  it("configures VS Code (.vscode/settings.json)", () => {
    const result = configureMCPForTool("VS Code", tmpDir);
    expect(result).toBe(true);

    const settingsPath = path.join(tmpDir, ".vscode/settings.json");
    expect(fs.existsSync(settingsPath)).toBe(true);

    const settings = JSON.parse(fs.readFileSync(settingsPath, "utf-8"));
    expect(settings["mcp.servers"]).toBeDefined();
    expect(settings["mcp.servers"]["prototyper-ui"]).toBeDefined();
    expect(settings["mcp.servers"]["prototyper-ui"].command).toBe("npx");
  });

  it("configures Gemini CLI (.gemini/settings.json)", () => {
    const result = configureMCPForTool("Gemini CLI", tmpDir);
    expect(result).toBe(true);

    const settingsPath = path.join(tmpDir, ".gemini/settings.json");
    expect(fs.existsSync(settingsPath)).toBe(true);

    const settings = JSON.parse(fs.readFileSync(settingsPath, "utf-8"));
    expect(settings.mcpServers).toBeDefined();
    expect(settings.mcpServers["prototyper-ui"]).toBeDefined();
    expect(settings.mcpServers["prototyper-ui"].command).toBe("npx");
  });

  it("returns false for unknown tool", () => {
    const result = configureMCPForTool("Unknown Tool", tmpDir);
    expect(result).toBe(false);
  });

  it("preserves existing settings in Claude Code config", () => {
    const settingsDir = path.join(tmpDir, ".claude");
    fs.mkdirSync(settingsDir, { recursive: true });
    fs.writeFileSync(
      path.join(settingsDir, "settings.local.json"),
      JSON.stringify({
        existingKey: "value",
        mcpServers: { other: { command: "test" } },
      }),
    );

    configureMCPForTool("Claude Code", tmpDir);

    const settings = JSON.parse(
      fs.readFileSync(path.join(settingsDir, "settings.local.json"), "utf-8"),
    );
    expect(settings.existingKey).toBe("value");
    expect(settings.mcpServers.other).toBeDefined();
    expect(settings.mcpServers["prototyper-ui"]).toBeDefined();
  });

  it("preserves existing settings in Cursor config", () => {
    const cursorDir = path.join(tmpDir, ".cursor");
    fs.mkdirSync(cursorDir, { recursive: true });
    fs.writeFileSync(
      path.join(cursorDir, "mcp.json"),
      JSON.stringify({ mcpServers: { existing: { command: "other" } } }),
    );

    configureMCPForTool("Cursor", tmpDir);

    const config = JSON.parse(
      fs.readFileSync(path.join(cursorDir, "mcp.json"), "utf-8"),
    );
    expect(config.mcpServers.existing).toBeDefined();
    expect(config.mcpServers["prototyper-ui"]).toBeDefined();
  });

  it("preserves existing settings in VS Code config", () => {
    const vscodeDir = path.join(tmpDir, ".vscode");
    fs.mkdirSync(vscodeDir, { recursive: true });
    fs.writeFileSync(
      path.join(vscodeDir, "settings.json"),
      JSON.stringify({
        "editor.fontSize": 14,
        "mcp.servers": { existing: { command: "other" } },
      }),
    );

    configureMCPForTool("VS Code", tmpDir);

    const settings = JSON.parse(
      fs.readFileSync(path.join(vscodeDir, "settings.json"), "utf-8"),
    );
    expect(settings["editor.fontSize"]).toBe(14);
    expect(settings["mcp.servers"].existing).toBeDefined();
    expect(settings["mcp.servers"]["prototyper-ui"]).toBeDefined();
  });

  it("preserves existing settings in Gemini CLI config", () => {
    const geminiDir = path.join(tmpDir, ".gemini");
    fs.mkdirSync(geminiDir, { recursive: true });
    fs.writeFileSync(
      path.join(geminiDir, "settings.json"),
      JSON.stringify({
        theme: "Dark",
        mcpServers: { existing: { command: "other" } },
      }),
    );

    configureMCPForTool("Gemini CLI", tmpDir);

    const settings = JSON.parse(
      fs.readFileSync(path.join(geminiDir, "settings.json"), "utf-8"),
    );
    expect(settings.theme).toBe("Dark");
    expect(settings.mcpServers.existing).toBeDefined();
    expect(settings.mcpServers["prototyper-ui"]).toBeDefined();
  });

  it("creates directories when they do not exist", () => {
    expect(fs.existsSync(path.join(tmpDir, ".claude"))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, ".cursor"))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, ".vscode"))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, ".gemini"))).toBe(false);

    configureMCPForTool("Claude Code", tmpDir);
    configureMCPForTool("Cursor", tmpDir);
    configureMCPForTool("VS Code", tmpDir);
    configureMCPForTool("Gemini CLI", tmpDir);

    expect(fs.existsSync(path.join(tmpDir, ".claude"))).toBe(true);
    expect(fs.existsSync(path.join(tmpDir, ".cursor"))).toBe(true);
    expect(fs.existsSync(path.join(tmpDir, ".vscode"))).toBe(true);
    expect(fs.existsSync(path.join(tmpDir, ".gemini"))).toBe(true);
  });

  it("MCP config uses correct command and args", () => {
    configureMCPForTool("Claude Code", tmpDir);

    const settings = JSON.parse(
      fs.readFileSync(
        path.join(tmpDir, ".claude/settings.local.json"),
        "utf-8",
      ),
    );
    const mcpConfig = settings.mcpServers["prototyper-ui"];
    expect(mcpConfig.command).toBe("npx");
    expect(mcpConfig.args).toEqual(["-y", "@prototyperco/mcp@latest"]);
  });
});

describe("mcp: detectAITools", () => {
  it("returns an array of tool detection results", () => {
    const tools = detectAITools();
    expect(Array.isArray(tools)).toBe(true);
    expect(tools.length).toBe(4);

    const names = tools.map((t) => t.name);
    expect(names).toContain("Claude Code");
    expect(names).toContain("Cursor");
    expect(names).toContain("VS Code");
    expect(names).toContain("Gemini CLI");

    for (const tool of tools) {
      expect(typeof tool.detected).toBe("boolean");
    }
  });
});
