import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { detectAITools, configureMCPForTool } from "./ai-setup.js";
import { banner } from "./utils.js";

/**
 * Start the MCP server on stdio transport.
 * This imports and runs the MCP server from @prototyperco/mcp.
 */
export async function mcpServe(): Promise<void> {
  try {
    // Dynamic import — the mcp-server package handles the stdio transport setup
    await import("@prototyperco/mcp");
  } catch (err) {
    console.error(
      "Failed to start MCP server. Make sure @prototyperco/mcp is installed.",
    );
    console.error(err instanceof Error ? err.message : String(err));
    process.exitCode = 1;
  }
}

interface MCPInitOptions {
  json?: boolean;
}

/**
 * Auto-configure MCP in Claude Code, Cursor, and VS Code.
 * Writes configuration files for each detected tool.
 */
export async function mcpInit(options: MCPInitOptions): Promise<void> {
  const cwd = process.cwd();

  if (options.json) {
    return mcpInitJson(cwd);
  }

  p.intro(banner("MCP Setup"));
  p.log.info(
    `For the full AI tooling bootstrap, use ${pc.cyan("bunx @prototyperco/cli setup")}.`,
  );

  const tools = detectAITools();
  const detected = tools.filter((t) => t.detected);

  if (detected.length === 0) {
    p.log.warn(
      "No supported AI tools detected (Claude Code, Cursor, VS Code).",
    );
    p.log.info(
      `You can manually configure MCP by pointing your tool to: ${pc.cyan("bunx @prototyperco/mcp@latest")}`,
    );
    p.outro("Done");
    return;
  }

  p.log.info(`Detected: ${detected.map((t) => pc.cyan(t.name)).join(", ")}`);

  const configured: string[] = [];
  const failed: string[] = [];

  for (const tool of detected) {
    const success = configureMCPForTool(tool.name, cwd);
    if (success) {
      configured.push(tool.name);
    } else {
      failed.push(tool.name);
    }
  }

  if (configured.length > 0) {
    const files = configured.map((name) => {
      switch (name) {
        case "Claude Code":
          return ".claude/settings.local.json";
        case "Cursor":
          return ".cursor/mcp.json";
        case "VS Code":
          return ".vscode/settings.json";
        default:
          return "";
      }
    });

    p.log.success(`Configured MCP server for: ${configured.join(", ")}`);
    for (const file of files) {
      if (file) p.log.info(`  ${pc.dim(file)}`);
    }
  }

  if (failed.length > 0) {
    p.log.warn(`Failed to configure: ${failed.join(", ")}`);
  }

  p.note(
    [
      `MCP server command: ${pc.cyan("bunx @prototyperco/mcp@latest")}`,
      "",
      "Live preview behavior:",
      "  design_create auto-starts the Live Canvas on first use when available",
      "  manual bridge start is only needed for debugging or direct API access",
      "",
      "Tools available:",
      "  list_components — Browse all components",
      "  get_component   — Get docs + source for a component",
      "  get_theme       — Get current design tokens",
      "  design_create   — Create a live design session with preview URL",
      "  search_docs     — Search documentation",
      "  ...and more",
    ].join("\n"),
    "MCP Server",
  );

  p.outro("Done!");
}

/**
 * JSON mode for MCP init — structured output, no interactive prompts.
 */
function mcpInitJson(cwd: string): void {
  const tools = detectAITools();
  const results: Array<{
    name: string;
    detected: boolean;
    configured: boolean;
    file: string | null;
  }> = [];

  for (const tool of tools) {
    if (!tool.detected) {
      results.push({
        name: tool.name,
        detected: false,
        configured: false,
        file: null,
      });
      continue;
    }

    const success = configureMCPForTool(tool.name, cwd);
    const file = success ? getConfigFile(tool.name) : null;
    results.push({
      name: tool.name,
      detected: true,
      configured: success,
      file,
    });
  }

  console.log(JSON.stringify({ tools: results }, null, 2));
}

function getConfigFile(toolName: string): string | null {
  switch (toolName) {
    case "Claude Code":
      return ".claude/settings.local.json";
    case "Cursor":
      return ".cursor/mcp.json";
    case "VS Code":
      return ".vscode/settings.json";
    default:
      return null;
  }
}
