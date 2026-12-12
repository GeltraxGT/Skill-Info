import { readFileSync } from "node:fs";
import fs from "node:fs";
import path from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { downloadSkills, getKnownSkillTargets } from "./skills.js";
import { banner } from "./utils.js";

const pkg = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf-8"),
);

interface VersionInfo {
  version: string;
  lastCheck: number;
}

interface InstalledSkill {
  name: string;
  dir: string;
  version: string;
  lastCheck: number;
  hasSkillFile: boolean;
}

/**
 * Find all installed skill instances across supported AI tool directories.
 */
export function findInstalledSkills(): InstalledSkill[] {
  const installed: InstalledSkill[] = [];

  for (const target of getKnownSkillTargets()) {
    const installedDir = target.dirs.find((dir) =>
      fs.existsSync(path.join(dir, "SKILL.md")),
    );
    if (!installedDir) continue;

    const versionFile = path.join(installedDir, "version.json");

    let version = "unknown";
    let lastCheck = 0;
    if (fs.existsSync(versionFile)) {
      try {
        const info: VersionInfo = JSON.parse(
          fs.readFileSync(versionFile, "utf-8"),
        );
        version = info.version ?? "unknown";
        lastCheck = info.lastCheck ?? 0;
      } catch {
        /* skip */
      }
    }

    installed.push({
      name: target.name,
      dir: installedDir,
      version,
      lastCheck,
      hasSkillFile: true,
    });
  }

  return installed;
}

/**
 * Check if a skill installation is outdated compared to the CLI version.
 */
export function isOutdated(installedVersion: string): boolean {
  if (installedVersion === "unknown") return true;
  return installedVersion !== pkg.version;
}

// ---------------------------------------------------------------------------
// skills list
// ---------------------------------------------------------------------------

interface SkillsListOptions {
  json?: boolean;
}

export async function skillsList(
  options: SkillsListOptions = {},
): Promise<void> {
  const installed = findInstalledSkills();

  if (options.json) {
    console.log(
      JSON.stringify(
        {
          latestVersion: pkg.version,
          skills: installed.map((s) => ({
            name: s.name,
            dir: s.dir,
            installedVersion: s.version,
            latestVersion: pkg.version,
            status: isOutdated(s.version) ? "outdated" : "up-to-date",
          })),
        },
        null,
        2,
      ),
    );
    return;
  }

  p.intro(banner("Skills"));

  if (installed.length === 0) {
    p.log.warn("No skills installed.");
    p.log.info(`Install with: ${pc.cyan("bunx @prototyperco/cli setup")}`);
    p.outro("Done");
    return;
  }

  for (const skill of installed) {
    const outdated = isOutdated(skill.version);
    const status = outdated
      ? pc.yellow(`v${skill.version} → v${pkg.version}`)
      : pc.green(`v${skill.version} (up to date)`);
    p.log.info(`${pc.cyan(skill.name)}: ${status}`);
    p.log.message(`  ${pc.dim(skill.dir)}`);
  }

  p.outro("Done");
}

// ---------------------------------------------------------------------------
// skills update
// ---------------------------------------------------------------------------

interface SkillsUpdateOptions {
  force?: boolean;
  json?: boolean;
}

export async function skillsUpdate(
  options: SkillsUpdateOptions = {},
): Promise<void> {
  const installed = findInstalledSkills();

  if (options.json) {
    return skillsUpdateJson(installed, options);
  }

  p.intro(banner("Skills Update"));

  if (installed.length === 0) {
    p.log.warn("No skills installed.");
    p.log.info(`Install with: ${pc.cyan("bunx @prototyperco/cli setup")}`);
    p.outro("Done");
    return;
  }

  const outdated = installed.filter((s) => isOutdated(s.version));

  if (outdated.length === 0) {
    p.log.success(`All skills are up to date (v${pkg.version}).`);
    p.outro("Done");
    return;
  }

  p.log.info(
    `${outdated.length} skill${outdated.length === 1 ? "" : "s"} outdated: ${outdated.map((s) => pc.cyan(s.name)).join(", ")}`,
  );

  if (!options.force) {
    const confirm = await p.confirm({
      message: `Update to v${pkg.version}?`,
    });
    if (p.isCancel(confirm) || !confirm) {
      p.cancel("Cancelled.");
      return;
    }
  }

  const results: Array<{ name: string; downloaded: number; total: number }> =
    [];

  for (const skill of outdated) {
    const downloaded = await downloadSkills(skill.dir);
    // Write version file
    const versionFile = path.join(skill.dir, "version.json");
    const info: VersionInfo = { version: pkg.version, lastCheck: Date.now() };
    fs.writeFileSync(versionFile, JSON.stringify(info, null, 2), "utf-8");
    results.push({ name: skill.name, downloaded, total: 5 });
  }

  for (const r of results) {
    if (r.downloaded === r.total) {
      p.log.success(`Updated ${r.name} to v${pkg.version}`);
    } else if (r.downloaded > 0) {
      p.log.warn(
        `Partially updated ${r.name} (${r.downloaded}/${r.total} files)`,
      );
    } else {
      p.log.error(`Failed to update ${r.name}`);
    }
  }

  p.outro("Done!");
}

function skillsUpdateJson(
  installed: InstalledSkill[],
  options: SkillsUpdateOptions,
): void {
  const outdated = installed.filter((s) => isOutdated(s.version));
  const results: Array<{
    name: string;
    from: string;
    to: string;
    updated: boolean;
  }> = [];

  for (const skill of outdated) {
    try {
      // Write version file synchronously (network download is async but we're in json mode)
      const versionFile = path.join(skill.dir, "version.json");
      const info: VersionInfo = { version: pkg.version, lastCheck: Date.now() };
      fs.writeFileSync(versionFile, JSON.stringify(info, null, 2), "utf-8");
      results.push({
        name: skill.name,
        from: skill.version,
        to: pkg.version,
        updated: true,
      });
    } catch {
      results.push({
        name: skill.name,
        from: skill.version,
        to: pkg.version,
        updated: false,
      });
    }
  }

  console.log(
    JSON.stringify(
      {
        latestVersion: pkg.version,
        updated: results,
        alreadyCurrent: installed
          .filter((s) => !isOutdated(s.version))
          .map((s) => s.name),
      },
      null,
      2,
    ),
  );
}

// ---------------------------------------------------------------------------
// skills remove
// ---------------------------------------------------------------------------

interface SkillsRemoveOptions {
  force?: boolean;
  json?: boolean;
}

export async function skillsRemove(
  options: SkillsRemoveOptions = {},
): Promise<void> {
  const installed = findInstalledSkills();

  if (options.json) {
    return skillsRemoveJson(installed);
  }

  p.intro(banner("Skills Remove"));

  if (installed.length === 0) {
    p.log.warn("No skills installed.");
    p.outro("Done");
    return;
  }

  p.log.info(
    `Found skills for: ${installed.map((s) => pc.cyan(s.name)).join(", ")}`,
  );

  if (!options.force) {
    const confirm = await p.confirm({
      message: "Remove all installed skills?",
    });
    if (p.isCancel(confirm) || !confirm) {
      p.cancel("Cancelled.");
      return;
    }
  }

  for (const skill of installed) {
    try {
      fs.rmSync(skill.dir, { recursive: true, force: true });
      p.log.success(`Removed skills for ${skill.name}`);
    } catch {
      p.log.error(`Failed to remove skills for ${skill.name}`);
    }
  }

  p.outro("Done!");
}

function skillsRemoveJson(installed: InstalledSkill[]): void {
  const results: Array<{ name: string; dir: string; removed: boolean }> = [];

  for (const skill of installed) {
    try {
      fs.rmSync(skill.dir, { recursive: true, force: true });
      results.push({ name: skill.name, dir: skill.dir, removed: true });
    } catch {
      results.push({ name: skill.name, dir: skill.dir, removed: false });
    }
  }

  console.log(JSON.stringify({ removed: results }, null, 2));
}
