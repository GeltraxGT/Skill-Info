import { readFileSync } from "node:fs";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { BASE_URL } from "./utils.js";

const pkg = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf-8"),
);

const SKILL_DIR_NAME = "prototyper-ui";

const SKILL_FILES = [
  "SKILL.md",
  "scripts/list.mjs",
  "scripts/docs.mjs",
  "scripts/source.mjs",
  "scripts/theme.mjs",
];

interface VersionInfo {
  version: string;
  lastCheck: number;
}

interface SkillTarget {
  name: string;
  detect: () => boolean;
  dirs: () => string[];
}

/** Skill target directories for different AI tools */
const SKILL_TARGETS: SkillTarget[] = [
  {
    name: "Claude Code",
    detect: () => fs.existsSync(path.join(os.homedir(), ".claude")),
    dirs: () => [path.join(os.homedir(), ".claude", "skills", SKILL_DIR_NAME)],
  },
  {
    name: "Cursor",
    detect: () => fs.existsSync(path.join(os.homedir(), ".cursor")),
    dirs: () => [path.join(os.homedir(), ".cursor", "skills", SKILL_DIR_NAME)],
  },
  {
    name: "OpenCode",
    detect: () => fs.existsSync(path.join(os.homedir(), ".config", "opencode")),
    dirs: () => [
      path.join(os.homedir(), ".config", "opencode", "skill", SKILL_DIR_NAME),
    ],
  },
  {
    name: "Codex CLI",
    detect: () =>
      fs.existsSync(
        process.env.CODEX_HOME ?? path.join(os.homedir(), ".codex"),
      ),
    dirs: () => [
      path.join(
        process.env.CODEX_HOME ?? path.join(os.homedir(), ".codex"),
        "skills",
        SKILL_DIR_NAME,
      ),
    ],
  },
  {
    name: "Gemini CLI",
    detect: () => fs.existsSync(path.join(os.homedir(), ".gemini")),
    dirs: () => [path.join(os.homedir(), ".gemini", "skills", SKILL_DIR_NAME)],
  },
  {
    name: "Google Antigravity",
    detect: () =>
      fs.existsSync(path.join(os.homedir(), ".gemini", "antigravity")),
    dirs: () => [
      path.join(
        os.homedir(),
        ".gemini",
        "antigravity",
        "global_skills",
        SKILL_DIR_NAME,
      ),
      path.join(
        os.homedir(),
        ".gemini",
        "antigravity",
        "skills",
        SKILL_DIR_NAME,
      ),
    ],
  },
];

export function getKnownSkillTargets(): Array<{
  name: string;
  dirs: string[];
}> {
  return SKILL_TARGETS.map((target) => ({
    name: target.name,
    dirs: target.dirs(),
  }));
}

/**
 * Download and install skill files to a target directory.
 * Returns the number of files successfully downloaded.
 */
export async function downloadSkills(skillDir: string): Promise<number> {
  fs.mkdirSync(path.join(skillDir, "scripts"), { recursive: true });

  let downloaded = 0;
  for (const file of SKILL_FILES) {
    try {
      const url = `${BASE_URL}/skill/${file}`;
      const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
      if (!res.ok) continue;
      const content = await res.text();
      fs.writeFileSync(path.join(skillDir, file), content, "utf-8");
      if (file.endsWith(".mjs")) {
        fs.chmodSync(path.join(skillDir, file), 0o755);
      }
      downloaded++;
    } catch {
      // Skip failed downloads silently
    }
  }

  return downloaded;
}

/**
 * Write a version.json to track when skills were last updated.
 */
function writeVersionFile(skillDir: string): void {
  const versionFile = path.join(skillDir, "version.json");
  const info: VersionInfo = {
    version: pkg.version,
    lastCheck: Date.now(),
  };
  fs.writeFileSync(versionFile, JSON.stringify(info, null, 2), "utf-8");
}

/**
 * Get all detected AI tool skill directories.
 */
export function getDetectedSkillTargets(): Array<{
  name: string;
  dir: string;
}> {
  return SKILL_TARGETS.filter((t) => t.detect()).map((t) => ({
    name: t.name,
    dir: t.dirs()[0],
  }));
}

/**
 * Install skills to all detected AI tool directories.
 * Returns a summary of what was installed.
 */
export async function installAllSkills(): Promise<
  Array<{ name: string; dir: string; downloaded: number; total: number }>
> {
  const targets = SKILL_TARGETS.filter((target) => target.detect());
  const results: Array<{
    name: string;
    dir: string;
    downloaded: number;
    total: number;
  }> = [];

  for (const target of targets) {
    let downloaded = 0;
    const dirs = target.dirs();

    for (const dir of dirs) {
      downloaded += await downloadSkills(dir);
      writeVersionFile(dir);
    }

    results.push({
      name: target.name,
      dir: dirs[0],
      downloaded,
      total: SKILL_FILES.length * dirs.length,
    });
  }

  return results;
}

/**
 * Silently check and update skills if needed.
 * Called on `add` and `update` commands.
 * - Checks version.json lastCheck timestamp
 * - Skips if checked within the last 24 hours
 * - Non-blocking, silent, fail-safe
 */
export async function maybeUpdateSkills(): Promise<void> {
  try {
    const targets = SKILL_TARGETS.filter((target) => target.detect());

    for (const target of targets) {
      for (const dir of target.dirs()) {
        const versionFile = path.join(dir, "version.json");
        if (!fs.existsSync(versionFile)) continue;

        const info: VersionInfo = JSON.parse(
          fs.readFileSync(versionFile, "utf-8"),
        );
        const hoursSinceCheck = (Date.now() - info.lastCheck) / 3_600_000;

        if (hoursSinceCheck < 24) continue;

        await downloadSkills(dir);
        writeVersionFile(dir);
      }
    }
  } catch {
    // Fail silently — don't block the main command
  }
}
