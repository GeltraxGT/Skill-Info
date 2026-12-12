import { execFileSync } from "node:child_process";
import {
  mkdtempSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

const PACKAGE_DIR = resolve(import.meta.dirname, "..");

describe("@prototyperco/bridge-client package contract", () => {
  it("declares the supported public entrypoint", () => {
    const pkg = JSON.parse(
      readFileSync(resolve(PACKAGE_DIR, "package.json"), "utf-8"),
    ) as {
      exports: Record<string, { import: string; types: string }>;
    };

    expect(Object.keys(pkg.exports)).toEqual(["."]);
    expect(pkg.exports["."].import).toBe("./dist/index.js");
  });

  it("loads the packed root entrypoint from a fresh consumer", () => {
    execFileSync("pnpm", ["build"], { cwd: PACKAGE_DIR, stdio: "inherit" });

    const packDir = mkdtempSync(join(os.tmpdir(), "bridge-client-pack-"));
    const consumerDir = mkdtempSync(
      join(os.tmpdir(), "bridge-client-consumer-"),
    );

    try {
      const packOutput = execFileSync(
        "npm",
        ["pack", "--json", "--pack-destination", packDir],
        {
          cwd: PACKAGE_DIR,
          encoding: "utf8",
          env: {
            ...process.env,
            npm_config_cache: join(os.tmpdir(), "prototyper-npm-cache"),
          },
        },
      );
      const [{ filename }] = JSON.parse(packOutput) as Array<{
        filename: string;
      }>;
      const tarball = resolve(packDir, filename);

      writeFileSync(
        join(consumerDir, "package.json"),
        JSON.stringify(
          {
            name: "bridge-client-consumer",
            private: true,
            type: "module",
          },
          null,
          2,
        ),
      );
      mkdirSync(join(consumerDir, "node_modules"), { recursive: true });

      execFileSync("pnpm", ["add", tarball], {
        cwd: consumerDir,
        stdio: "inherit",
      });

      writeFileSync(
        join(consumerDir, "smoke.mjs"),
        [
          'import assert from "node:assert/strict";',
          'import { createBridgeClient } from "@prototyperco/bridge-client";',
          'const client = createBridgeClient({ baseUrl: "http://localhost:4321" });',
          'assert.equal(typeof createBridgeClient, "function");',
          'assert.equal(typeof client.health, "function");',
        ].join("\n"),
      );

      execFileSync("node", ["smoke.mjs"], {
        cwd: consumerDir,
        stdio: "inherit",
      });

      const unsupportedImport = execFileSync(
        "node",
        [
          "-e",
          [
            "import('node:assert/strict').then(async ({default: assert}) => {",
            "  try {",
            "    await import('@prototyperco/bridge-client/internal');",
            "    assert.fail('expected unsupported import to fail');",
            "  } catch (error) {",
            '    assert.match(String(error), /(ERR_PACKAGE_PATH_NOT_EXPORTED|Cannot find module|not defined by "exports")/);',
            "  }",
            "});",
          ].join(""),
        ],
        {
          cwd: consumerDir,
          encoding: "utf8",
        },
      );

      expect(unsupportedImport).toBe("");
    } finally {
      rmSync(packDir, { recursive: true, force: true });
      rmSync(consumerDir, { recursive: true, force: true });
    }
  });
});
