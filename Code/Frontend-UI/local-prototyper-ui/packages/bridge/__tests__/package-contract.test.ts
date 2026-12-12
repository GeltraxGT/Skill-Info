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

describe("@prototyperco/bridge package contract", () => {
  it("declares the supported public entrypoints", () => {
    const pkg = JSON.parse(
      readFileSync(resolve(PACKAGE_DIR, "package.json"), "utf-8"),
    ) as {
      exports: Record<string, { import: string; types: string }>;
    };

    expect(Object.keys(pkg.exports)).toEqual([".", "./types"]);
    expect(pkg.exports["."].import).toBe("./dist/index.js");
    expect(pkg.exports["./types"].import).toBe("./dist/types.js");
  });

  it("loads the packed root and types entrypoints from a fresh consumer", () => {
    execFileSync("pnpm", ["build"], { cwd: PACKAGE_DIR, stdio: "inherit" });

    const packDir = mkdtempSync(join(os.tmpdir(), "bridge-pack-"));
    const consumerDir = mkdtempSync(join(os.tmpdir(), "bridge-consumer-"));

    try {
      // Use pnpm pack to correctly rewrite workspace: protocol deps
      const packOutput = execFileSync(
        "pnpm",
        ["pack", "--pack-destination", packDir],
        {
          cwd: PACKAGE_DIR,
          encoding: "utf8",
        },
      );
      // pnpm pack outputs the tarball path on the last non-empty line
      const tarballName = packOutput.trim().split("\n").pop()!.trim();
      const tarball = tarballName.startsWith("/")
        ? tarballName
        : resolve(packDir, tarballName);

      writeFileSync(
        join(consumerDir, "package.json"),
        JSON.stringify(
          {
            name: "bridge-consumer",
            private: true,
            type: "module",
          },
          null,
          2,
        ),
      );
      mkdirSync(join(consumerDir, "node_modules"), { recursive: true });

      execFileSync("npm", ["install", tarball], {
        cwd: consumerDir,
        stdio: "inherit",
      });

      writeFileSync(
        join(consumerDir, "smoke.mjs"),
        [
          'import assert from "node:assert/strict";',
          'import { BridgeServer } from "@prototyperco/bridge";',
          'import { DEFAULT_SPEC, DEFAULT_THEME } from "@prototyperco/bridge/types";',
          'assert.equal(typeof BridgeServer, "function");',
          'assert.equal(DEFAULT_SPEC.root, "container");',
          'assert.equal(typeof DEFAULT_THEME.hue, "number");',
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
            "    await import('@prototyperco/bridge/server');",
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
