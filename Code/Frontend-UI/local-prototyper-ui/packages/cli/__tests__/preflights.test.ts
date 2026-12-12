import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { preFlightInit } from "../src/preflights/preflight-init.js";
import { preFlightAdd } from "../src/preflights/preflight-add.js";

function makeTempDir(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), "preflight-test-"));
}

function copyFixture(fixture: string): string {
  const src = path.resolve(import.meta.dirname, `fixtures/${fixture}`);
  const dest = makeTempDir();
  fs.cpSync(src, dest, { recursive: true });
  return dest;
}

// ---------------------------------------------------------------------------
// preFlightInit
// ---------------------------------------------------------------------------

describe("preFlightInit", () => {
  let tmpDir: string;

  afterEach(() => {
    if (tmpDir && fs.existsSync(tmpDir)) {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it("passes with valid Next.js fixture", async () => {
    tmpDir = copyFixture("frameworks/next-app");
    const result = await preFlightInit(tmpDir, {});

    expect(result.errors.MISSING_DIR).toBeUndefined();
    expect(result.errors.CSS_NOT_FOUND).toBeUndefined();
    expect(result.errors.TAILWIND_NOT_CONFIGURED).toBeUndefined();
    expect(result.errors.EXISTING_CONFIG).toBeUndefined();
    expect(result.projectInfo).not.toBeNull();
    expect(result.projectInfo!.cssPath).toContain("globals.css");
    expect(result.projectInfo!.hasTailwindV4).toBe(true);
  });

  it("fails with missing dir (nonexistent path)", async () => {
    tmpDir = path.join(os.tmpdir(), "does-not-exist-" + Date.now());
    const result = await preFlightInit(tmpDir, {});

    expect(result.errors.MISSING_DIR).toBe(true);
    expect(result.projectInfo).toBeNull();
  });

  it("fails with missing dir (no package.json)", async () => {
    tmpDir = makeTempDir();
    // Empty directory — no package.json
    const result = await preFlightInit(tmpDir, {});

    expect(result.errors.MISSING_DIR).toBe(true);
    expect(result.projectInfo).toBeNull();
  });

  it("fails with missing CSS", async () => {
    tmpDir = copyFixture("configs/config-none");
    // config-none has package.json but no CSS file and no tailwind
    const result = await preFlightInit(tmpDir, {});

    expect(result.errors.CSS_NOT_FOUND).toBe(true);
  });

  it("fails with existing config (no --force)", async () => {
    tmpDir = copyFixture("frameworks/next-app");
    // Create a prototyper.json
    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      JSON.stringify({ $version: "1.0" }),
      "utf-8",
    );

    const result = await preFlightInit(tmpDir, {});

    expect(result.errors.EXISTING_CONFIG).toBe(true);
  });

  it("passes with --force when config exists", async () => {
    tmpDir = copyFixture("frameworks/next-app");
    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      JSON.stringify({ $version: "1.0" }),
      "utf-8",
    );

    const result = await preFlightInit(tmpDir, { force: true });

    expect(result.errors.EXISTING_CONFIG).toBeUndefined();
  });

  it("detects Tailwind v4 from postcss.config.js", async () => {
    tmpDir = makeTempDir();
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "test" }),
    );
    fs.mkdirSync(path.join(tmpDir, "app"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "app/globals.css"),
      "body { color: red; }",
    );
    fs.writeFileSync(
      path.join(tmpDir, "postcss.config.js"),
      'module.exports = { plugins: { "@tailwindcss/postcss": {} } }',
    );

    const result = await preFlightInit(tmpDir, {});

    expect(result.errors.TAILWIND_NOT_CONFIGURED).toBeUndefined();
  });

  it("detects Tailwind v4 from package.json dependency", async () => {
    tmpDir = makeTempDir();
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({
        name: "test",
        dependencies: { "@tailwindcss/postcss": "^4.0.0" },
      }),
    );
    fs.mkdirSync(path.join(tmpDir, "app"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "app/globals.css"),
      "body { color: red; }",
    );

    const result = await preFlightInit(tmpDir, {});

    expect(result.errors.TAILWIND_NOT_CONFIGURED).toBeUndefined();
  });

  it("accepts --css override for non-standard paths", async () => {
    tmpDir = makeTempDir();
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({
        name: "test",
        dependencies: { "@tailwindcss/postcss": "^4.0.0" },
      }),
    );
    fs.mkdirSync(path.join(tmpDir, "styles"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "styles/main.css"),
      '@import "tailwindcss";',
    );

    const result = await preFlightInit(tmpDir, { css: "styles/main.css" });

    expect(result.errors.CSS_NOT_FOUND).toBeUndefined();
    expect(result.projectInfo?.cssPath).toContain("styles/main.css");
  });
});

// ---------------------------------------------------------------------------
// preFlightAdd
// ---------------------------------------------------------------------------

describe("preFlightAdd", () => {
  let tmpDir: string;

  afterEach(() => {
    if (tmpDir && fs.existsSync(tmpDir)) {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it("passes with valid config fixture", async () => {
    tmpDir = copyFixture("configs/config-full");
    const result = await preFlightAdd(tmpDir);

    expect(Object.keys(result.errors).length).toBe(0);
    expect(result.config).not.toBeNull();
    expect(result.config!.format).toBe("prototyper");
  });

  it("fails with missing config", async () => {
    tmpDir = copyFixture("configs/config-none");
    const result = await preFlightAdd(tmpDir);

    expect(result.errors.MISSING_CONFIG).toBe(true);
    expect(result.config).toBeNull();
  });

  it("fails with invalid config", async () => {
    tmpDir = copyFixture("configs/config-invalid");
    const result = await preFlightAdd(tmpDir);

    expect(result.errors.INVALID_CONFIG).toBe(true);
    expect(result.config).toBeNull();
  });

  it("fails with missing dir", async () => {
    tmpDir = path.join(os.tmpdir(), "does-not-exist-add-" + Date.now());
    const result = await preFlightAdd(tmpDir);

    expect(result.errors.MISSING_DIR).toBe(true);
    expect(result.config).toBeNull();
  });

  it("fails with missing package.json", async () => {
    tmpDir = makeTempDir();
    const result = await preFlightAdd(tmpDir);

    expect(result.errors.MISSING_DIR).toBe(true);
    expect(result.config).toBeNull();
  });
});
