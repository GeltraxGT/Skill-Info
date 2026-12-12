import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import {
  configureMCPForTool,
  detectAITools,
  configureAITooling,
  updateConfigWithAI,
} from "../src/ai-setup.js";

describe("ai-setup: configureAITooling", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-ai-setup-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("returns mcp and skills arrays", async () => {
    const result = await configureAITooling(tmpDir, { skipSkills: true });
    expect(Array.isArray(result.mcp)).toBe(true);
    expect(Array.isArray(result.skills)).toBe(true);
    expect(result.mcp.length).toBe(4); // Claude Code, Cursor, VS Code, Gemini CLI
  });

  it("each MCP result has expected shape", async () => {
    const result = await configureAITooling(tmpDir, { skipSkills: true });
    for (const tool of result.mcp) {
      expect(typeof tool.name).toBe("string");
      expect(typeof tool.detected).toBe("boolean");
      expect(typeof tool.configured).toBe("boolean");
    }
  });

  it("configures detected tools", async () => {
    const result = await configureAITooling(tmpDir, { skipSkills: true });
    const configured = result.mcp.filter((t) => t.configured);

    // For each configured tool, the config file should exist
    for (const tool of configured) {
      switch (tool.name) {
        case "Claude Code":
          expect(
            fs.existsSync(path.join(tmpDir, ".claude/settings.local.json")),
          ).toBe(true);
          break;
        case "Cursor":
          expect(fs.existsSync(path.join(tmpDir, ".cursor/mcp.json"))).toBe(
            true,
          );
          break;
        case "VS Code":
          expect(
            fs.existsSync(path.join(tmpDir, ".vscode/settings.json")),
          ).toBe(true);
          break;
        case "Gemini CLI":
          expect(
            fs.existsSync(path.join(tmpDir, ".gemini/settings.json")),
          ).toBe(true);
          break;
      }
    }
  });
});

describe("ai-setup: updateConfigWithAI", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-ai-config-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("updates prototyper.json with ai section", () => {
    const configPath = path.join(tmpDir, "prototyper.json");
    fs.writeFileSync(
      configPath,
      JSON.stringify({
        $version: "1.0",
        aliases: { proto: "@/components/proto" },
      }),
    );

    updateConfigWithAI(configPath, { mcp: true, skills: true });

    const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
    expect(config.ai).toBeDefined();
    expect(config.ai.mcp).toBe(true);
    expect(config.ai.skills).toBe(true);
  });

  it("preserves existing config when updating ai section", () => {
    const configPath = path.join(tmpDir, "prototyper.json");
    fs.writeFileSync(
      configPath,
      JSON.stringify({
        $version: "1.0",
        aliases: { proto: "@/components/proto" },
        tailwind: { css: "app/globals.css" },
      }),
    );

    updateConfigWithAI(configPath, { mcp: true, skills: false });

    const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
    expect(config.$version).toBe("1.0");
    expect(config.aliases.proto).toBe("@/components/proto");
    expect(config.tailwind.css).toBe("app/globals.css");
    expect(config.ai.mcp).toBe(true);
    expect(config.ai.skills).toBe(false);
  });

  it("merges with existing ai section", () => {
    const configPath = path.join(tmpDir, "prototyper.json");
    fs.writeFileSync(
      configPath,
      JSON.stringify({
        $version: "1.0",
        ai: { endpoints: { docs: "https://example.com" } },
      }),
    );

    updateConfigWithAI(configPath, { mcp: true, skills: true });

    const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
    expect(config.ai.mcp).toBe(true);
    expect(config.ai.skills).toBe(true);
    expect(config.ai.endpoints.docs).toBe("https://example.com");
  });

  it("does nothing when config file does not exist", () => {
    const configPath = path.join(tmpDir, "nonexistent.json");
    // Should not throw
    updateConfigWithAI(configPath, { mcp: true, skills: true });
    expect(fs.existsSync(configPath)).toBe(false);
  });

  it("silently handles malformed JSON", () => {
    const configPath = path.join(tmpDir, "prototyper.json");
    fs.writeFileSync(configPath, "{ invalid json }");

    // Should not throw
    updateConfigWithAI(configPath, { mcp: true, skills: true });
  });
});
