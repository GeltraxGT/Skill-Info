import { describe, it, expect, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { createFixtureTestDirectory, cleanupFixture } from "./fixtures.js";

describe("createFixtureTestDirectory", () => {
  const dirs: string[] = [];

  afterEach(async () => {
    await Promise.all(dirs.map((d) => cleanupFixture(d)));
    dirs.length = 0;
  });

  it("copies fixture files correctly", async () => {
    const dir = await createFixtureTestDirectory("frameworks/next-app");
    dirs.push(dir);

    expect(fs.existsSync(path.join(dir, "package.json"))).toBe(true);
    expect(fs.existsSync(path.join(dir, "tsconfig.json"))).toBe(true);
    expect(fs.existsSync(path.join(dir, "app/globals.css"))).toBe(true);
    expect(fs.existsSync(path.join(dir, "app/layout.tsx"))).toBe(true);
    expect(fs.existsSync(path.join(dir, "app/page.tsx"))).toBe(true);

    const pkg = JSON.parse(
      fs.readFileSync(path.join(dir, "package.json"), "utf8"),
    );
    expect(pkg.name).toBe("test-next-app");
  });

  it("copies next-app-src fixture with src directory", async () => {
    const dir = await createFixtureTestDirectory("frameworks/next-app-src");
    dirs.push(dir);

    expect(fs.existsSync(path.join(dir, "src/app/globals.css"))).toBe(true);
    expect(fs.existsSync(path.join(dir, "src/app/layout.tsx"))).toBe(true);
  });

  it("copies vite fixture", async () => {
    const dir = await createFixtureTestDirectory("frameworks/vite");
    dirs.push(dir);

    expect(fs.existsSync(path.join(dir, "vite.config.ts"))).toBe(true);
    expect(fs.existsSync(path.join(dir, "src/index.css"))).toBe(true);
    expect(fs.existsSync(path.join(dir, "index.html"))).toBe(true);
  });

  it("creates unique paths per call", async () => {
    const dir1 = await createFixtureTestDirectory("frameworks/next-app");
    const dir2 = await createFixtureTestDirectory("frameworks/next-app");
    dirs.push(dir1, dir2);

    expect(dir1).not.toBe(dir2);
    // Both should have the files
    expect(fs.existsSync(path.join(dir1, "package.json"))).toBe(true);
    expect(fs.existsSync(path.join(dir2, "package.json"))).toBe(true);
  });

  it("throws for non-existent fixture template", async () => {
    await expect(
      createFixtureTestDirectory("nonexistent/fixture"),
    ).rejects.toThrow("Fixture template not found");
  });
});

describe("cleanupFixture", () => {
  it("removes directory", async () => {
    const dir = await createFixtureTestDirectory("configs/config-none");
    expect(fs.existsSync(dir)).toBe(true);

    await cleanupFixture(dir);
    expect(fs.existsSync(dir)).toBe(false);
  });

  it("does not throw for non-existent directory", async () => {
    await expect(
      cleanupFixture("/tmp/nonexistent-fixture-dir-12345"),
    ).resolves.not.toThrow();
  });
});

describe("fixture templates", () => {
  const dirs: string[] = [];

  afterEach(async () => {
    await Promise.all(dirs.map((d) => cleanupFixture(d)));
    dirs.length = 0;
  });

  it("config-none has no prototyper.json", async () => {
    const dir = await createFixtureTestDirectory("configs/config-none");
    dirs.push(dir);

    expect(fs.existsSync(path.join(dir, "package.json"))).toBe(true);
    expect(fs.existsSync(path.join(dir, "prototyper.json"))).toBe(false);
  });

  it("config-full has complete prototyper.json", async () => {
    const dir = await createFixtureTestDirectory("configs/config-full");
    dirs.push(dir);

    const config = JSON.parse(
      fs.readFileSync(path.join(dir, "prototyper.json"), "utf8"),
    );
    expect(config.$version).toBe("1.0");
    expect(config.aliases).toBeDefined();
    expect(config.tailwind).toBeDefined();
    expect(config.compose).toBeDefined();
    expect(config.ai).toBeDefined();
    expect(config.shadcn).toBeDefined();
    expect(config.theme).toBeDefined();
  });

  it("config-invalid has malformed prototyper.json", async () => {
    const dir = await createFixtureTestDirectory("configs/config-invalid");
    dirs.push(dir);

    const raw = fs.readFileSync(path.join(dir, "prototyper.json"), "utf8");
    expect(() => JSON.parse(raw)).toThrow();
  });

  it("package-managers/pnpm has pnpm-lock.yaml", async () => {
    const dir = await createFixtureTestDirectory("package-managers/pnpm");
    dirs.push(dir);

    expect(fs.existsSync(path.join(dir, "pnpm-lock.yaml"))).toBe(true);
    expect(fs.existsSync(path.join(dir, "package-lock.json"))).toBe(false);
    expect(fs.existsSync(path.join(dir, "yarn.lock"))).toBe(false);
  });

  it("package-managers/npm has package-lock.json", async () => {
    const dir = await createFixtureTestDirectory("package-managers/npm");
    dirs.push(dir);

    expect(fs.existsSync(path.join(dir, "package-lock.json"))).toBe(true);
    expect(fs.existsSync(path.join(dir, "pnpm-lock.yaml"))).toBe(false);
    expect(fs.existsSync(path.join(dir, "yarn.lock"))).toBe(false);
  });

  it("package-managers/yarn has yarn.lock", async () => {
    const dir = await createFixtureTestDirectory("package-managers/yarn");
    dirs.push(dir);

    expect(fs.existsSync(path.join(dir, "yarn.lock"))).toBe(true);
    expect(fs.existsSync(path.join(dir, "pnpm-lock.yaml"))).toBe(false);
    expect(fs.existsSync(path.join(dir, "package-lock.json"))).toBe(false);
  });
});
