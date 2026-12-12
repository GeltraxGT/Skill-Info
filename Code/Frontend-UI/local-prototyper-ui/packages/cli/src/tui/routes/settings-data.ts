// ---------------------------------------------------------------------------
// Pure data and helpers for the settings screen — no React / @opentui imports
// so these can be tested in plain Node/vitest without renderer dependencies.
// ---------------------------------------------------------------------------

import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import type { ProjectConfig } from "../../config.js";
import type { LocalManifest } from "../../manifest.js";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface SettingsSection {
  title: string;
  entries: Array<{ label: string; value: string }>;
}

export interface ProjectInfo {
  configFile: string;
  componentsDir: string;
  cssFile: string;
  packageManager: string;
}

export interface ComponentInfo {
  installedCount: number;
  customizedCount: number;
  lastUpdateDate: string;
}

export interface AIInfo {
  mcpStatus: string;
  skillsStatus: string;
  composeStatus: string;
}

// ---------------------------------------------------------------------------
// buildProjectInfo
// ---------------------------------------------------------------------------

/**
 * Extract project settings from config and environment.
 */
export function buildProjectInfo(
  config: ProjectConfig | null,
  cwd: string,
): ProjectInfo {
  if (!config) {
    return {
      configFile: "Not configured",
      componentsDir: "Not configured",
      cssFile: "Not configured",
      packageManager: detectPM(cwd),
    };
  }

  // Find which config file is present
  const configFileNames: Record<string, string> = {
    prototyper: "prototyper.json",
    shadcn: "components.json",
    legacy: ".prototyper-ui.json",
  };
  const configFileName = configFileNames[config.format] ?? "Unknown";
  const configFilePath = path.join(cwd, configFileName);

  return {
    configFile: fs.existsSync(configFilePath) ? configFilePath : configFileName,
    componentsDir: config.protoDir,
    cssFile: config.cssPath,
    packageManager: detectPM(cwd),
  };
}

// ---------------------------------------------------------------------------
// buildComponentInfo
// ---------------------------------------------------------------------------

/**
 * Extract component stats from the local manifest.
 */
export function buildComponentInfo(manifest: LocalManifest): ComponentInfo {
  const entries = Object.values(manifest.installed);
  const installedCount = entries.length;
  const customizedCount = entries.filter((e) => e.customized).length;

  // Derive last update from version strings or just show count
  // Manifest doesn't store timestamps, so we report "N/A" for date
  return {
    installedCount,
    customizedCount,
    lastUpdateDate: installedCount > 0 ? "See manifest" : "N/A",
  };
}

// ---------------------------------------------------------------------------
// buildAIInfo
// ---------------------------------------------------------------------------

/**
 * Check MCP, skills, and compose status by inspecting the filesystem.
 */
export function buildAIInfo(cwd: string): AIInfo {
  // MCP detection
  const mcpTargets: string[] = [];

  const claudeSettingsPath = path.join(cwd, ".claude", "settings.local.json");
  if (fs.existsSync(claudeSettingsPath)) {
    try {
      const settings = JSON.parse(fs.readFileSync(claudeSettingsPath, "utf-8"));
      if (settings.mcpServers?.["prototyper-ui"]) {
        mcpTargets.push("Claude Code");
      }
    } catch {
      /* skip */
    }
  }

  const cursorMcpPath = path.join(cwd, ".cursor", "mcp.json");
  if (fs.existsSync(cursorMcpPath)) {
    try {
      const config = JSON.parse(fs.readFileSync(cursorMcpPath, "utf-8"));
      if (config.mcpServers?.["prototyper-ui"]) {
        mcpTargets.push("Cursor");
      }
    } catch {
      /* skip */
    }
  }

  const mcpStatus =
    mcpTargets.length > 0
      ? `Configured (${mcpTargets.join(", ")})`
      : "Not configured";

  // Skills detection
  const skillTargets = [
    {
      name: "Claude Code",
      dir: path.join(os.homedir(), ".claude", "skills", "prototyper-ui"),
    },
    {
      name: "Cursor",
      dir: path.join(os.homedir(), ".cursor", "skills", "prototyper-ui"),
    },
  ];

  const installedSkills: string[] = [];
  let skillVersion = "unknown";
  for (const target of skillTargets) {
    const skillMd = path.join(target.dir, "SKILL.md");
    if (fs.existsSync(skillMd)) {
      installedSkills.push(target.name);
      // Try to read version
      const versionFile = path.join(target.dir, "version.json");
      if (fs.existsSync(versionFile)) {
        try {
          const info = JSON.parse(fs.readFileSync(versionFile, "utf-8"));
          if (info.version) skillVersion = info.version;
        } catch {
          /* skip */
        }
      }
    }
  }

  const skillsStatus =
    installedSkills.length > 0
      ? `Installed (${installedSkills.join(", ")}) v${skillVersion}`
      : "Not installed";

  // Compose detection — check config for compose section
  let composeStatus = "Not scaffolded";
  try {
    const configPath = path.join(cwd, "prototyper.json");
    if (fs.existsSync(configPath)) {
      const raw = JSON.parse(fs.readFileSync(configPath, "utf-8"));
      if (raw.compose) {
        composeStatus = `Scaffolded (${raw.compose.provider ?? "anthropic"})`;
      }
    }
  } catch {
    /* skip */
  }

  return { mcpStatus, skillsStatus, composeStatus };
}

// ---------------------------------------------------------------------------
// buildSections — assemble all sections for rendering
// ---------------------------------------------------------------------------

/**
 * Build all settings sections for display.
 */
export function buildSections(
  config: ProjectConfig | null,
  manifest: LocalManifest,
  cwd: string,
): SettingsSection[] {
  const project = buildProjectInfo(config, cwd);
  const components = buildComponentInfo(manifest);
  const ai = buildAIInfo(cwd);

  return [
    {
      title: "Project",
      entries: [
        { label: "Config file", value: project.configFile },
        { label: "Components directory", value: project.componentsDir },
        { label: "CSS file", value: project.cssFile },
        { label: "Package manager", value: project.packageManager },
      ],
    },
    {
      title: "Components",
      entries: [
        {
          label: "Installed",
          value: String(components.installedCount),
        },
        {
          label: "Customized",
          value: String(components.customizedCount),
        },
        { label: "Last update", value: components.lastUpdateDate },
      ],
    },
    {
      title: "AI Tooling",
      entries: [
        { label: "MCP", value: ai.mcpStatus },
        { label: "Skills", value: ai.skillsStatus },
        { label: "Compose", value: ai.composeStatus },
      ],
    },
  ];
}

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

function detectPMInDir(dir: string): string | null {
  if (fs.existsSync(path.join(dir, "pnpm-lock.yaml"))) return "pnpm";
  if (
    fs.existsSync(path.join(dir, "bun.lockb")) ||
    fs.existsSync(path.join(dir, "bun.lock"))
  )
    return "bun";
  if (fs.existsSync(path.join(dir, "yarn.lock"))) return "yarn";
  if (fs.existsSync(path.join(dir, "package-lock.json"))) return "npm";
  return null;
}

function detectPM(cwd: string): string {
  const local = detectPMInDir(cwd);
  if (local) return local;

  let dir = path.dirname(cwd);
  const root = path.parse(cwd).root;
  while (dir !== root) {
    const pm = detectPMInDir(dir);
    if (pm) return pm;
    dir = path.dirname(dir);
  }

  return "unknown";
}
