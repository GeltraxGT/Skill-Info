import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import {
  downloadSkills,
  maybeUpdateSkills,
  getDetectedSkillTargets,
} from "../src/skills.js";
import pkg from "../package.json" with { type: "json" };

describe("skills: downloadSkills", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-skills-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("creates scripts directory", async () => {
    // downloadSkills will attempt to fetch from network — files may fail
    // but directory creation should always work
    await downloadSkills(tmpDir);
    expect(fs.existsSync(path.join(tmpDir, "scripts"))).toBe(true);
  });

  it("returns a number (count of downloaded files)", async () => {
    const count = await downloadSkills(tmpDir);
    expect(typeof count).toBe("number");
    expect(count).toBeGreaterThanOrEqual(0);
  });
});

describe("skills: maybeUpdateSkills", () => {
  it("does not throw when no version.json exists", async () => {
    // Should silently skip when no skills are installed
    await expect(maybeUpdateSkills()).resolves.not.toThrow();
  });

  it("skips update when lastCheck is recent", async () => {
    // Create a temporary skill directory with a recent version.json
    const targets = getDetectedSkillTargets();
    if (targets.length === 0) return; // Skip if no AI tools detected

    const target = targets[0];
    const versionFile = path.join(target.dir, "version.json");

    // Only run this test if the directory exists (from a prior install)
    if (!fs.existsSync(target.dir)) return;

    // Write a version.json with current timestamp
    const recentVersion = {
      version: pkg.version,
      lastCheck: Date.now(),
    };
    fs.writeFileSync(versionFile, JSON.stringify(recentVersion), "utf-8");

    // Should not throw and should return quickly
    await expect(maybeUpdateSkills()).resolves.not.toThrow();

    // lastCheck should be unchanged (not updated since < 24h)
    const after = JSON.parse(fs.readFileSync(versionFile, "utf-8"));
    expect(after.lastCheck).toBe(recentVersion.lastCheck);
  });
});

describe("skills: getDetectedSkillTargets", () => {
  it("returns an array", () => {
    const targets = getDetectedSkillTargets();
    expect(Array.isArray(targets)).toBe(true);
  });

  it("each target has name and dir", () => {
    const targets = getDetectedSkillTargets();
    for (const target of targets) {
      expect(typeof target.name).toBe("string");
      expect(typeof target.dir).toBe("string");
      expect(target.dir).toContain("prototyper-ui");
    }
  });
});
