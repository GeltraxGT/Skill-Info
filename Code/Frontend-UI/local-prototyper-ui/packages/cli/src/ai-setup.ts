import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import * as p from "@clack/prompts";
import { installAllSkills } from "./skills.js";

/**
 * MCP config entry for the Prototyper UI server.
 */
function mcpServerConfig() {
  return {
    command: "npx",
    args: ["-y", "@prototyperco/mcp@latest"],
  };
}

/**
 * Write MCP config for Claude Code (project-level .claude/settings.local.json).
 */
function configureClaudeCode(cwd: string): boolean {
  const settingsDir = path.join(cwd, ".claude");
  const settingsPath = path.join(settingsDir, "settings.local.json");

  try {
    fs.mkdirSync(settingsDir, { recursive: true });

    let settings: Record<string, unknown> = {};
    if (fs.existsSync(settingsPath)) {
      settings = JSON.parse(fs.readFileSync(settingsPath, "utf-8"));
    }

    const mcpServers = (settings.mcpServers ?? {}) as Record<string, unknown>;
    mcpServers["prototyper-ui"] = mcpServerConfig();
    settings.mcpServers = mcpServers;

    fs.writeFileSync(
      settingsPath,
      JSON.stringify(settings, null, 2) + "\n",
      "utf-8",
    );
    return true;
  } catch {
    return false;
  }
}

/**
 * Write MCP config for Cursor (.cursor/mcp.json in project root).
 */
function configureCursor(cwd: string): boolean {
  const cursorDir = path.join(cwd, ".cursor");
  const mcpPath = path.join(cursorDir, "mcp.json");

  try {
    fs.mkdirSync(cursorDir, { recursive: true });

    let config: Record<string, unknown> = {};
    if (fs.existsSync(mcpPath)) {
      config = JSON.parse(fs.readFileSync(mcpPath, "utf-8"));
    }

    const mcpServers = (config.mcpServers ?? {}) as Record<string, unknown>;
    mcpServers["prototyper-ui"] = mcpServerConfig();
    config.mcpServers = mcpServers;

    fs.writeFileSync(mcpPath, JSON.stringify(config, null, 2) + "\n", "utf-8");
    return true;
  } catch {
    return false;
  }
}

/**
 * Write MCP config for VS Code (.vscode/settings.json).
 */
function configureVSCode(cwd: string): boolean {
  const vscodeDir = path.join(cwd, ".vscode");
  const settingsPath = path.join(vscodeDir, "settings.json");

  try {
    fs.mkdirSync(vscodeDir, { recursive: true });

    let settings: Record<string, unknown> = {};
    if (fs.existsSync(settingsPath)) {
      settings = JSON.parse(fs.readFileSync(settingsPath, "utf-8"));
    }

    const mcpServers = (settings["mcp.servers"] ?? {}) as Record<
      string,
      unknown
    >;
    mcpServers["prototyper-ui"] = mcpServerConfig();
    settings["mcp.servers"] = mcpServers;

    fs.writeFileSync(
      settingsPath,
      JSON.stringify(settings, null, 2) + "\n",
      "utf-8",
    );
    return true;
  } catch {
    return false;
  }
}

/**
 * Write MCP config for Gemini CLI (.gemini/settings.json in project root).
 */
function configureGeminiCLI(cwd: string): boolean {
  const geminiDir = path.join(cwd, ".gemini");
  const settingsPath = path.join(geminiDir, "settings.json");

  try {
    fs.mkdirSync(geminiDir, { recursive: true });

    let settings: Record<string, unknown> = {};
    if (fs.existsSync(settingsPath)) {
      settings = JSON.parse(fs.readFileSync(settingsPath, "utf-8"));
    }

    const mcpServers = (settings.mcpServers ?? {}) as Record<string, unknown>;
    mcpServers["prototyper-ui"] = mcpServerConfig();
    settings.mcpServers = mcpServers;

    fs.writeFileSync(
      settingsPath,
      JSON.stringify(settings, null, 2) + "\n",
      "utf-8",
    );
    return true;
  } catch {
    return false;
  }
}

/** AI tool detection result */
export interface DetectedTool {
  name: string;
  detected: boolean;
  configured: boolean;
}

/**
 * Detect which AI tools are present in the environment.
 */
export function detectAITools(): Array<{ name: string; detected: boolean }> {
  return [
    {
      name: "Claude Code",
      detected: fs.existsSync(path.join(os.homedir(), ".claude")),
    },
    {
      name: "Cursor",
      detected: fs.existsSync(path.join(os.homedir(), ".cursor")),
    },
    {
      name: "VS Code",
      detected:
        fs.existsSync(path.join(os.homedir(), ".vscode")) ||
        // Check for common VS Code locations
        process.env.TERM_PROGRAM === "vscode",
    },
    {
      name: "Gemini CLI",
      detected: fs.existsSync(path.join(os.homedir(), ".gemini")),
    },
  ];
}

/**
 * Configure MCP server for a specific tool in the project directory.
 */
export function configureMCPForTool(tool: string, cwd: string): boolean {
  switch (tool) {
    case "Claude Code":
      return configureClaudeCode(cwd);
    case "Cursor":
      return configureCursor(cwd);
    case "VS Code":
      return configureVSCode(cwd);
    case "Gemini CLI":
      return configureGeminiCLI(cwd);
    default:
      return false;
  }
}

/**
 * Full AI tooling auto-configuration.
 * Called by `init` command at the end of setup.
 *
 * - Detects supported local MCP clients, including Gemini CLI
 * - Auto-registers MCP server (project-level config files)
 * - Auto-installs skills
 * - Returns summary of what was configured
 */
export async function configureAITooling(
  cwd: string,
  options?: { silent?: boolean; skipSkills?: boolean },
): Promise<{
  mcp: DetectedTool[];
  skills: Array<{ name: string; downloaded: number; total: number }>;
}> {
  const tools = detectAITools();
  const mcpResults: DetectedTool[] = [];

  // Configure MCP for each detected tool
  for (const tool of tools) {
    if (!tool.detected) {
      mcpResults.push({ name: tool.name, detected: false, configured: false });
      continue;
    }

    const configured = configureMCPForTool(tool.name, cwd);
    mcpResults.push({
      name: tool.name,
      detected: true,
      configured,
    });
  }

  // Install skills
  let skillResults: Array<{
    name: string;
    downloaded: number;
    total: number;
  }> = [];
  if (!options?.skipSkills) {
    const results = await installAllSkills();
    skillResults = results.map((r) => ({
      name: r.name,
      downloaded: r.downloaded,
      total: r.total,
    }));
  }

  return { mcp: mcpResults, skills: skillResults };
}

/**
 * Interactive AI tooling configuration with CLI output.
 * Used by `init` command.
 */
export async function configureAIToolingInteractive(
  cwd: string,
  options?: { skipSkills?: boolean },
): Promise<void> {
  const result = await configureAITooling(cwd, options);

  const configuredMCP = result.mcp.filter((t) => t.configured);
  if (configuredMCP.length > 0) {
    for (const tool of configuredMCP) {
      p.log.success(`Configured MCP server for ${tool.name}`);
    }
  }

  for (const skill of result.skills) {
    if (skill.downloaded === skill.total) {
      p.log.success(`Installed skills for ${skill.name}`);
    } else if (skill.downloaded > 0) {
      p.log.warn(
        `Partially installed skills for ${skill.name} (${skill.downloaded}/${skill.total} files)`,
      );
    }
  }
}

/**
 * Update prototyper.json with AI configuration state.
 */
export function updateConfigWithAI(
  configPath: string,
  state: { mcp: boolean; skills: boolean },
): void {
  try {
    if (!fs.existsSync(configPath)) return;

    const raw = JSON.parse(fs.readFileSync(configPath, "utf-8"));
    raw.ai = { ...raw.ai, ...state };
    fs.writeFileSync(configPath, JSON.stringify(raw, null, 2) + "\n", "utf-8");
  } catch {
    // Skip silently
  }
}
