import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { detectProject, getUtilsPath } from "../src/detect.js";

describe("detectProject", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-detect-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("returns null cssPath when no globals.css found", () => {
    const info = detectProject(tmpDir);
    expect(info.cssPath).toBeNull();
    expect(info.hasTailwindV4).toBe(false);
    expect(info.hasTokens).toBe(false);
    expect(info.hasUtils).toBe(false);
  });

  it("detects app/globals.css", () => {
    fs.mkdirSync(path.join(tmpDir, "app"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "app/globals.css"), "body {}");
    const info = detectProject(tmpDir);
    expect(info.cssPath).toBe(path.join(tmpDir, "app/globals.css"));
  });

  it("detects src/app/globals.css", () => {
    fs.mkdirSync(path.join(tmpDir, "src/app"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "src/app/globals.css"), "body {}");
    const info = detectProject(tmpDir);
    expect(info.cssPath).toBe(path.join(tmpDir, "src/app/globals.css"));
  });

  it("detects styles/globals.css", () => {
    fs.mkdirSync(path.join(tmpDir, "styles"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "styles/globals.css"), "body {}");
    const info = detectProject(tmpDir);
    expect(info.cssPath).toBe(path.join(tmpDir, "styles/globals.css"));
  });

  it("detects src/styles/globals.css", () => {
    fs.mkdirSync(path.join(tmpDir, "src/styles"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "src/styles/globals.css"), "body {}");
    const info = detectProject(tmpDir);
    expect(info.cssPath).toBe(path.join(tmpDir, "src/styles/globals.css"));
  });

  it("respects CSS override", () => {
    fs.mkdirSync(path.join(tmpDir, "custom"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "custom/my.css"), "body {}");
    const info = detectProject(tmpDir, "custom/my.css");
    expect(info.cssPath).toBe(path.join(tmpDir, "custom/my.css"));
  });

  it("returns null for CSS override that doesn't exist", () => {
    const info = detectProject(tmpDir, "nonexistent.css");
    expect(info.cssPath).toBeNull();
  });

  it("detects Tailwind v4 import", () => {
    fs.mkdirSync(path.join(tmpDir, "app"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "app/globals.css"),
      '@import "tailwindcss";\nbody {}',
    );
    const info = detectProject(tmpDir);
    expect(info.hasTailwindV4).toBe(true);
  });

  it("detects token sentinels", () => {
    fs.mkdirSync(path.join(tmpDir, "app"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "app/globals.css"),
      "/* PROTOTYPER UI TOKENS START */\n/* tokens */\n/* PROTOTYPER UI TOKENS END */",
    );
    const info = detectProject(tmpDir);
    expect(info.hasTokens).toBe(true);
  });

  it("detects lib/utils.ts", () => {
    fs.mkdirSync(path.join(tmpDir, "lib"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "lib/utils.ts"), "export {}");
    const info = detectProject(tmpDir);
    expect(info.hasUtils).toBe(true);
  });

  it("detects src/lib/utils.ts", () => {
    fs.mkdirSync(path.join(tmpDir, "src/lib"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "src/lib/utils.ts"), "export {}");
    const info = detectProject(tmpDir);
    expect(info.hasUtils).toBe(true);
  });

  it("prefers first matching CSS candidate", () => {
    // Create both app/globals.css and src/app/globals.css
    fs.mkdirSync(path.join(tmpDir, "app"), { recursive: true });
    fs.mkdirSync(path.join(tmpDir, "src/app"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "app/globals.css"), "/* first */");
    fs.writeFileSync(path.join(tmpDir, "src/app/globals.css"), "/* second */");
    const info = detectProject(tmpDir);
    expect(info.cssPath).toBe(path.join(tmpDir, "app/globals.css"));
  });
});

describe("getUtilsPath", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-utils-path-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("returns src/lib/utils.ts when src/ exists", () => {
    fs.mkdirSync(path.join(tmpDir, "src"), { recursive: true });
    expect(getUtilsPath(tmpDir)).toBe(path.join(tmpDir, "src/lib/utils.ts"));
  });

  it("returns lib/utils.ts when src/ does not exist", () => {
    expect(getUtilsPath(tmpDir)).toBe(path.join(tmpDir, "lib/utils.ts"));
  });
});
