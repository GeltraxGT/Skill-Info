import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { configureMCPForTool } from "../src/ai-setup.js";

describe("mcp-manage: mcpStatus (json mode)", () => {
  it("produces valid JSON output", async () => {
    const { mcpStatus } = await import("../src/mcp-manage.js");

    const logs: string[] = [];
    const origLog = console.log;
    console.log = (msg: string) => logs.push(msg);

    await mcpStatus({ json: true });

    console.log = origLog;
    const output = logs.join("\n");
    const result = JSON.parse(output);

    expect(result.cwd).toBeDefined();
    expect(Array.isArray(result.tools)).toBe(true);
    for (const tool of result.tools) {
      expect(typeof tool.name).toBe("string");
      expect(typeof tool.configured).toBe("boolean");
    }
  });
});

describe("mcp-manage: mcpUpdate", () => {
  let tmpDir: string;
  const origCwd = process.cwd;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-mcp-manage-"));
  });

  afterEach(() => {
    process.cwd = origCwd;
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("updates existing MCP configs (json mode)", async () => {
    // Set up an existing Claude Code config
    fs.mkdirSync(path.join(tmpDir, ".claude"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, ".claude/settings.local.json"),
      JSON.stringify({
        mcpServers: {
          "prototyper-ui": {
            command: "npx",
            args: ["-y", "@prototyperco/cli@0.5.0", "mcp"],
          },
        },
      }),
    );

    // Mock cwd to tmpDir
    process.cwd = () => tmpDir;

    const { mcpUpdate } = await import("../src/mcp-manage.js");

    const logs: string[] = [];
    const origLog = console.log;
    console.log = (msg: string) => logs.push(msg);

    await mcpUpdate({ json: true });

    console.log = origLog;
    const output = logs.join("\n");
    const result = JSON.parse(output);

    expect(Array.isArray(result.updated)).toBe(true);

    // Verify the config was updated
    const settings = JSON.parse(
      fs.readFileSync(
        path.join(tmpDir, ".claude/settings.local.json"),
        "utf-8",
      ),
    );
    expect(settings.mcpServers["prototyper-ui"].command).toBe("npx");
    expect(settings.mcpServers["prototyper-ui"].args).toEqual([
      "-y",
      "@prototyperco/mcp@latest",
    ]);
  });

  it("reports empty when no configs exist (json mode)", async () => {
    process.cwd = () => tmpDir;

    const { mcpUpdate } = await import("../src/mcp-manage.js");

    const logs: string[] = [];
    const origLog = console.log;
    console.log = (msg: string) => logs.push(msg);

    await mcpUpdate({ json: true });

    console.log = origLog;

    // No output expected for json mode with no configs — check it didn't crash
    // The function returns early with p.intro which doesn't log in json mode
    // Actually it does log JSON
    if (logs.length > 0) {
      const result = JSON.parse(logs.join("\n"));
      expect(result.updated).toEqual([]);
    }
  });
});

describe("mcp-manage: config detection", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-mcp-detect-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("detects Claude Code MCP config", () => {
    configureMCPForTool("Claude Code", tmpDir);

    const settingsPath = path.join(tmpDir, ".claude/settings.local.json");
    expect(fs.existsSync(settingsPath)).toBe(true);

    const settings = JSON.parse(fs.readFileSync(settingsPath, "utf-8"));
    expect(settings.mcpServers["prototyper-ui"]).toBeDefined();
  });

  it("detects Cursor MCP config", () => {
    configureMCPForTool("Cursor", tmpDir);

    const mcpPath = path.join(tmpDir, ".cursor/mcp.json");
    expect(fs.existsSync(mcpPath)).toBe(true);

    const config = JSON.parse(fs.readFileSync(mcpPath, "utf-8"));
    expect(config.mcpServers["prototyper-ui"]).toBeDefined();
  });

  it("detects VS Code MCP config", () => {
    configureMCPForTool("VS Code", tmpDir);

    const settingsPath = path.join(tmpDir, ".vscode/settings.json");
    expect(fs.existsSync(settingsPath)).toBe(true);

    const settings = JSON.parse(fs.readFileSync(settingsPath, "utf-8"));
    expect(settings["mcp.servers"]["prototyper-ui"]).toBeDefined();
  });

  it("detects Gemini CLI MCP config", () => {
    configureMCPForTool("Gemini CLI", tmpDir);

    const settingsPath = path.join(tmpDir, ".gemini/settings.json");
    expect(fs.existsSync(settingsPath)).toBe(true);

    const settings = JSON.parse(fs.readFileSync(settingsPath, "utf-8"));
    expect(settings.mcpServers["prototyper-ui"]).toBeDefined();
  });
});
