import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import {
  isMonorepoRoot,
  getWorkspacePatterns,
  getMonorepoTargets,
} from "../src/monorepo.js";

const FIXTURES_DIR = path.resolve(import.meta.dirname, "fixtures/monorepo");

describe("isMonorepoRoot", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-monorepo-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("detects pnpm-workspace.yaml", () => {
    fs.writeFileSync(
      path.join(tmpDir, "pnpm-workspace.yaml"),
      "packages:\n  - 'packages/*'\n",
    );
    expect(isMonorepoRoot(tmpDir)).toBe(true);
  });

  it("detects package.json workspaces (array form)", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ workspaces: ["packages/*"] }),
    );
    expect(isMonorepoRoot(tmpDir)).toBe(true);
  });

  it("detects package.json workspaces (object form)", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ workspaces: { packages: ["packages/*"] } }),
    );
    expect(isMonorepoRoot(tmpDir)).toBe(true);
  });

  it("detects lerna.json", () => {
    fs.writeFileSync(
      path.join(tmpDir, "lerna.json"),
      JSON.stringify({ version: "0.0.0" }),
    );
    expect(isMonorepoRoot(tmpDir)).toBe(true);
  });

  it("detects nx.json", () => {
    fs.writeFileSync(
      path.join(tmpDir, "nx.json"),
      JSON.stringify({ targetDefaults: {} }),
    );
    expect(isMonorepoRoot(tmpDir)).toBe(true);
  });

  it("returns false for non-monorepo", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "single-project" }),
    );
    expect(isMonorepoRoot(tmpDir)).toBe(false);
  });

  it("returns false for empty directory", () => {
    expect(isMonorepoRoot(tmpDir)).toBe(false);
  });
});

describe("getWorkspacePatterns", () => {
  it("extracts from pnpm-workspace.yaml", () => {
    const patterns = getWorkspacePatterns(path.join(FIXTURES_DIR, "pnpm"));
    expect(patterns).toEqual(["apps/*", "packages/*"]);
  });

  it("extracts from package.json workspaces (array)", () => {
    const patterns = getWorkspacePatterns(path.join(FIXTURES_DIR, "npm"));
    expect(patterns).toEqual(["apps/*", "packages/*"]);
  });

  it("extracts from package.json workspaces (object form)", () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-ws-"));
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({
        workspaces: { packages: ["libs/*", "services/*"] },
      }),
    );
    const patterns = getWorkspacePatterns(tmpDir);
    expect(patterns).toEqual(["libs/*", "services/*"]);
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("returns empty array for non-monorepo", () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-ws-"));
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "solo" }),
    );
    const patterns = getWorkspacePatterns(tmpDir);
    expect(patterns).toEqual([]);
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });
});

describe("getMonorepoTargets", () => {
  it("finds directories with framework configs (pnpm fixture)", async () => {
    const targets = await getMonorepoTargets(path.join(FIXTURES_DIR, "pnpm"));
    const names = targets.map((t) => t.name).sort();
    // apps/web and apps/docs both have next.config.mjs
    expect(names).toEqual(["apps/docs", "apps/web"]);
    // All should have framework configs
    for (const t of targets) {
      expect(t.hasFrameworkConfig).toBe(true);
    }
  });

  it("finds directories with framework configs (npm fixture)", async () => {
    const targets = await getMonorepoTargets(path.join(FIXTURES_DIR, "npm"));
    const names = targets.map((t) => t.name).sort();
    // apps/web has vite.config.ts, apps/docs has next.config.mjs
    expect(names).toEqual(["apps/docs", "apps/web"]);
  });

  it("excludes dirs without package.json", async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-targets-"));
    fs.writeFileSync(
      path.join(tmpDir, "pnpm-workspace.yaml"),
      "packages:\n  - 'apps/*'\n",
    );
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "root", private: true }),
    );

    // Create an app dir with a framework config but NO package.json
    const appDir = path.join(tmpDir, "apps", "orphan");
    fs.mkdirSync(appDir, { recursive: true });
    fs.writeFileSync(
      path.join(appDir, "next.config.mjs"),
      "export default {};",
    );

    const targets = await getMonorepoTargets(tmpDir);
    expect(targets).toEqual([]);

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("excludes dirs without framework config or prototyper.json", async () => {
    // packages/ui in pnpm fixture has package.json but no framework config
    const targets = await getMonorepoTargets(path.join(FIXTURES_DIR, "pnpm"));
    const names = targets.map((t) => t.name);
    expect(names).not.toContain("packages/ui");
  });

  it("includes dirs with prototyper.json even without framework config", async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-targets-"));
    fs.writeFileSync(
      path.join(tmpDir, "pnpm-workspace.yaml"),
      "packages:\n  - 'apps/*'\n",
    );
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "root", private: true }),
    );

    const appDir = path.join(tmpDir, "apps", "lib-app");
    fs.mkdirSync(appDir, { recursive: true });
    fs.writeFileSync(
      path.join(appDir, "package.json"),
      JSON.stringify({ name: "lib-app" }),
    );
    fs.writeFileSync(
      path.join(appDir, "prototyper.json"),
      JSON.stringify({ $version: "1.0" }),
    );

    const targets = await getMonorepoTargets(tmpDir);
    expect(targets).toHaveLength(1);
    expect(targets[0].name).toBe("apps/lib-app");
    expect(targets[0].hasConfig).toBe(true);
    expect(targets[0].hasFrameworkConfig).toBe(false);

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });
});
