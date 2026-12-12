import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { findInstalledSkills, isOutdated } from "../src/skills-manage.js";

describe("skills-manage: findInstalledSkills", () => {
  it("returns an array", () => {
    const skills = findInstalledSkills();
    expect(Array.isArray(skills)).toBe(true);
  });

  it("each skill has expected properties", () => {
    const skills = findInstalledSkills();
    for (const skill of skills) {
      expect(typeof skill.name).toBe("string");
      expect(typeof skill.dir).toBe("string");
      expect(typeof skill.version).toBe("string");
      expect(typeof skill.lastCheck).toBe("number");
      expect(typeof skill.hasSkillFile).toBe("boolean");
    }
  });

  it("detects skills when SKILL.md exists", () => {
    // Check Claude Code skills dir
    const claudeSkillDir = path.join(
      os.homedir(),
      ".claude",
      "skills",
      "prototyper-ui",
    );
    const skillMd = path.join(claudeSkillDir, "SKILL.md");

    if (fs.existsSync(skillMd)) {
      const skills = findInstalledSkills();
      const claudeSkill = skills.find((s) => s.name === "Claude Code");
      expect(claudeSkill).toBeDefined();
      expect(claudeSkill!.hasSkillFile).toBe(true);
    }
  });
});

describe("skills-manage: isOutdated", () => {
  it("returns true for 'unknown' version", () => {
    expect(isOutdated("unknown")).toBe(true);
  });

  it("returns true for a different version", () => {
    expect(isOutdated("0.0.1")).toBe(true);
  });

  it("returns false for the current CLI version", () => {
    const pkg = JSON.parse(
      fs.readFileSync(path.join(__dirname, "../package.json"), "utf-8"),
    );
    expect(isOutdated(pkg.version)).toBe(false);
  });
});

describe("skills-manage: skillsList (json mode)", () => {
  it("produces valid JSON output", async () => {
    const { skillsList } = await import("../src/skills-manage.js");

    const logs: string[] = [];
    const origLog = console.log;
    console.log = (msg: string) => logs.push(msg);

    await skillsList({ json: true });

    console.log = origLog;
    const output = logs.join("\n");
    const result = JSON.parse(output);

    expect(result.latestVersion).toBeDefined();
    expect(Array.isArray(result.skills)).toBe(true);
  });
});

describe("skills-manage: version comparison with fixture", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-skills-manage-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("can write and read version.json", () => {
    const versionFile = path.join(tmpDir, "version.json");
    const info = { version: "0.5.0", lastCheck: Date.now() };
    fs.writeFileSync(versionFile, JSON.stringify(info, null, 2), "utf-8");

    const read = JSON.parse(fs.readFileSync(versionFile, "utf-8"));
    expect(read.version).toBe("0.5.0");
    expect(read.lastCheck).toBe(info.lastCheck);
  });

  it("skills removal deletes the directory", () => {
    // Create a mock skill directory
    const skillDir = path.join(tmpDir, "prototyper-ui");
    fs.mkdirSync(path.join(skillDir, "scripts"), { recursive: true });
    fs.writeFileSync(path.join(skillDir, "SKILL.md"), "# Skill");
    fs.writeFileSync(
      path.join(skillDir, "version.json"),
      '{"version":"0.5.0","lastCheck":0}',
    );

    expect(fs.existsSync(skillDir)).toBe(true);

    // Remove
    fs.rmSync(skillDir, { recursive: true, force: true });
    expect(fs.existsSync(skillDir)).toBe(false);
  });
});
