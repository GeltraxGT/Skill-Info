import fs from "node:fs";
import path from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { configureAITooling, updateConfigWithAI } from "./ai-setup.js";
import { banner } from "./utils.js";

interface SetupOptions {
  json?: boolean;
  skipSkills?: boolean;
}

export async function setupPlatform(options: SetupOptions = {}): Promise<void> {
  const cwd = process.cwd();
  const result = await configureAITooling(cwd, {
    skipSkills: options.skipSkills,
  });

  const configuredMcp = result.mcp.filter((tool) => tool.configured);
  const syncedSkills = result.skills.filter((skill) => skill.downloaded > 0);

  const configPath = path.join(cwd, "prototyper.json");
  if (fs.existsSync(configPath)) {
    updateConfigWithAI(configPath, {
      mcp: configuredMcp.length > 0,
      skills: syncedSkills.length > 0,
    });
  }

  if (options.json) {
    console.log(
      JSON.stringify(
        {
          mcp: result.mcp,
          skills: result.skills,
          summary: {
            configuredMcp: configuredMcp.map((tool) => tool.name),
            syncedSkills: syncedSkills.map((skill) => skill.name),
          },
        },
        null,
        2,
      ),
    );
    return;
  }

  p.intro(banner("Platform Setup"));

  if (configuredMcp.length > 0) {
    p.log.success(
      `Configured MCP for: ${configuredMcp.map((tool) => tool.name).join(", ")}`,
    );
  } else {
    p.log.warn("No supported AI tools detected for MCP auto-configuration.");
  }

  if (options.skipSkills) {
    p.log.info("Skipped skill sync.");
  } else if (syncedSkills.length > 0) {
    p.log.success(
      `Synced skills for: ${syncedSkills.map((skill) => skill.name).join(", ")}`,
    );
  } else {
    p.log.warn("No skill targets detected.");
  }

  p.note(
    [
      `Recommended command: ${pc.cyan("bunx @prototyperco/cli setup")}`,
      "",
      "What this does:",
      "  configures MCP in detected editors",
      "  syncs Prototyper skills where supported",
      "",
      "What to do next:",
      "  ask your agent to use design_create for a live design session",
      "  the Live Canvas auto-starts on first use when available",
      `  optional fallback: ${pc.cyan("bunx @prototyperco/cli bridge start")}`,
    ].join("\n"),
    "AI Tooling",
  );

  p.outro("Done!");
}
