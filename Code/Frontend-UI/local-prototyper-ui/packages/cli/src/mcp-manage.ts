import { readFileSync } from "node:fs";
import fs from "node:fs";
import path from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { detectAITools, configureMCPForTool } from "./ai-setup.js";
import { banner } from "./utils.js";

const pkg = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf-8"),
);

interface MCPConfigInfo {
  name: string;
  configFile: string;
  configured: boolean;
  command?: string;
  args?: string[];
}

/**
 * Get the config file path for each tool (project-local).
 */
function getConfigPath(toolName: string, cwd: string): string | null {
  switch (toolName) {
    case "Claude Code":
      return path.join(cwd, ".claude", "settings.local.json");
    case "Cursor":
      return path.join(cwd, ".cursor", "mcp.json");
    case "VS Code":
      return path.join(cwd, ".vscode", "settings.json");
    case "Gemini CLI":
      return path.join(cwd, ".gemini", "settings.json");
    default:
      return null;
  }
}

/**
 * Read MCP configuration from a tool's config file.
 */
function readMCPConfig(toolName: string, cwd: string): MCPConfigInfo {
  const configFile = getConfigPath(toolName, cwd);
  const info: MCPConfigInfo = {
    name: toolName,
    configFile: configFile ?? "",
    configured: false,
  };

  if (!configFile || !fs.existsSync(configFile)) return info;

  try {
    const raw = JSON.parse(fs.readFileSync(configFile, "utf-8"));
    const serversKey = toolName === "VS Code" ? "mcp.servers" : "mcpServers";
    const servers = raw[serversKey] as Record<string, unknown> | undefined;
    const mcpConfig = servers?.["prototyper-ui"] as
      | Record<string, unknown>
      | undefined;

    if (mcpConfig) {
      info.configured = true;
      info.command = mcpConfig.command as string | undefined;
      info.args = mcpConfig.args as string[] | undefined;
    }
  } catch {
    /* skip */
  }

  return info;
}

// ---------------------------------------------------------------------------
// mcp status
// ---------------------------------------------------------------------------

interface MCPStatusOptions {
  json?: boolean;
}

export async function mcpStatus(options: MCPStatusOptions = {}): Promise<void> {
  const cwd = process.cwd();
  const tools = detectAITools();
  const configs = tools.map((t) => readMCPConfig(t.name, cwd));

  if (options.json) {
    console.log(
      JSON.stringify(
        {
          cwd,
          tools: configs.map((c) => ({
            name: c.name,
            configured: c.configured,
            configFile: c.configFile ? path.relative(cwd, c.configFile) : null,
            command: c.command ?? null,
            args: c.args ?? null,
          })),
        },
        null,
        2,
      ),
    );
    return;
  }

  p.intro(banner("MCP Status"));

  for (const config of configs) {
    if (config.configured) {
      const version =
        config.args
          ?.find((a) => a.includes("@prototyperco/mcp"))
          ?.match(/@([^@]+)$/)?.[1] ?? "latest";
      p.log.success(`${pc.cyan(config.name)}: configured (${version})`);
      p.log.message(`  ${pc.dim(path.relative(cwd, config.configFile))}`);
    } else {
      p.log.warn(`${pc.cyan(config.name)}: not configured`);
    }
  }

  const anyConfigured = configs.some((c) => c.configured);
  if (!anyConfigured) {
    p.log.info(`Run ${pc.cyan("bunx @prototyperco/cli setup")} to configure.`);
  }

  p.outro("Done");
}

// ---------------------------------------------------------------------------
// mcp update
// ---------------------------------------------------------------------------

interface MCPUpdateOptions {
  json?: boolean;
}

export async function mcpUpdate(options: MCPUpdateOptions = {}): Promise<void> {
  const cwd = process.cwd();
  const tools = detectAITools();
  const configs = tools.map((t) => readMCPConfig(t.name, cwd));
  const configured = configs.filter((c) => c.configured);

  if (options.json) {
    return mcpUpdateJson(configured, cwd);
  }

  p.intro(banner("MCP Update"));

  if (configured.length === 0) {
    p.log.warn("No MCP configurations found.");
    p.log.info(`Run ${pc.cyan("bunx @prototyperco/cli setup")} to configure.`);
    p.outro("Done");
    return;
  }

  for (const config of configured) {
    const success = configureMCPForTool(config.name, cwd);
    if (success) {
      p.log.success(`Updated MCP for ${config.name}`);
    } else {
      p.log.error(`Failed to update MCP for ${config.name}`);
    }
  }

  p.outro("Done!");
}

function mcpUpdateJson(configured: MCPConfigInfo[], cwd: string): void {
  const results: Array<{ name: string; updated: boolean }> = [];

  for (const config of configured) {
    const success = configureMCPForTool(config.name, cwd);
    results.push({ name: config.name, updated: success });
  }

  console.log(JSON.stringify({ updated: results }, null, 2));
}
