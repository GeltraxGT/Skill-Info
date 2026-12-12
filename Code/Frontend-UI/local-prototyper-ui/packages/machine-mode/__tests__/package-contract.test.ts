import { execFileSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import { dirname, join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

type PackageJson = {
  exports: Record<string, string>;
};

const PACKAGE_DIR = resolve(import.meta.dirname, "..");
const REPO_ROOT = resolve(PACKAGE_DIR, "..", "..");
const ROOT_NODE_MODULES = join(REPO_ROOT, "node_modules");

describe("@prototyperco/machine-mode package contract", () => {
  it("declares the supported public entrypoints", () => {
    const pkg = JSON.parse(
      readFileSync(resolve(PACKAGE_DIR, "package.json"), "utf-8"),
    ) as PackageJson;

    expect(pkg.exports).toEqual({
      ".": "./dist/index.js",
      "./client": "./dist/client.js",
      "./server": "./dist/server.js",
      "./styles.css": "./styles.css",
    });
  });

  it("loads the packed supported entrypoints from a fresh consumer", () => {
    execFileSync("pnpm", ["build"], { cwd: PACKAGE_DIR, stdio: "inherit" });

    const packDir = mkdtempSync(join(os.tmpdir(), "machine-mode-pack-"));
    const consumerDir = mkdtempSync(
      join(os.tmpdir(), "machine-mode-consumer-"),
    );
    const consumerNodeModules = join(consumerDir, "node_modules");

    mkdirSync(consumerNodeModules, { recursive: true });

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
            name: "machine-mode-consumer",
            private: true,
            type: "module",
          },
          null,
          2,
        ),
      );

      execFileSync("pnpm", ["add", tarball], {
        cwd: consumerDir,
        stdio: "inherit",
      });

      for (const dependency of [
        "next",
        "react",
        "react-dom",
        "@base-ui/react",
        "class-variance-authority",
        "hast-util-to-jsx-runtime",
        "lucide-react",
        "remark-gfm",
        "remark-parse",
        "remark-rehype",
        "unified",
      ]) {
        linkDependency(dependency, consumerNodeModules);
      }

      writeFileSync(
        join(consumerDir, "smoke.mjs"),
        [
          'import assert from "node:assert/strict";',
          'import { createRequire } from "node:module";',
          'import { createMachineRouteHandler } from "@prototyperco/machine-mode/server";',
          "const require = createRequire(import.meta.url);",
          'const rootPath = require.resolve("@prototyperco/machine-mode");',
          'const clientPath = require.resolve("@prototyperco/machine-mode/client");',
          'const serverPath = require.resolve("@prototyperco/machine-mode/server");',
          'const stylesPath = require.resolve("@prototyperco/machine-mode/styles.css");',
          'assert.equal(typeof createMachineRouteHandler, "function");',
          "assert.match(rootPath, /dist\\/index\\.js$/);",
          "assert.match(clientPath, /dist\\/client\\.js$/);",
          "assert.match(serverPath, /dist\\/server\\.js$/);",
          "assert.match(stylesPath, /styles\\.css$/);",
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
            "    await import('@prototyperco/machine-mode/internal');",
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
  }, 60_000);
});

function linkDependency(name: string, consumerNodeModules: string): void {
  const source = findDependencyPath(name);
  const destination = join(consumerNodeModules, ...name.split("/"));
  mkdirSync(dirname(destination), { recursive: true });
  rmSync(destination, { recursive: true, force: true });
  symlinkSync(source, destination, "dir");
}

function findDependencyPath(name: string): string {
  const relative = join(...name.split("/"));
  for (const candidate of [
    join(PACKAGE_DIR, "node_modules", relative),
    join(ROOT_NODE_MODULES, relative),
  ]) {
    if (exists(candidate)) return candidate;
  }
  throw new Error(`Missing dependency path for ${name}`);
}

function exists(candidate: string): boolean {
  try {
    readFileSync(join(candidate, "package.json"));
    return true;
  } catch {
    return false;
  }
}
