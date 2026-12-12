// @vitest-environment node
import { execFileSync } from "node:child_process";
import {
  existsSync,
  readFileSync,
  rmSync,
  mkdtempSync,
  mkdirSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { dirname, resolve, join } from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const PACKAGE_DIR = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const REPO_ROOT = resolve(PACKAGE_DIR, "..", "..");
const ROOT_NODE_MODULES = join(REPO_ROOT, "node_modules");
const UI_PACKAGE_DIR = join(REPO_ROOT, "packages", "ui");

describe("@prototyperco/compose package contract", () => {
  it("packs versioned runtime dependencies for publish", () => {
    buildPackage(PACKAGE_DIR);

    const packDir = mkdtempSync(join(os.tmpdir(), "compose-pack-manifest-"));

    try {
      const composeTarball = packPackage(PACKAGE_DIR, packDir);
      const packedPkg = JSON.parse(
        execFileSync("tar", ["-xOf", composeTarball, "package/package.json"], {
          encoding: "utf8",
        }),
      ) as {
        dependencies?: Record<string, string>;
        optionalDependencies?: Record<string, string>;
      };

      expect(packedPkg.dependencies?.["@prototyperco/ui"]).toBe("^0.5.6");

      for (const version of Object.values(packedPkg.dependencies ?? {})) {
        expect(version.startsWith("workspace:")).toBe(false);
      }
      for (const version of Object.values(
        packedPkg.optionalDependencies ?? {},
      )) {
        expect(version.startsWith("workspace:")).toBe(false);
      }
    } finally {
      rmSync(packDir, { recursive: true, force: true });
    }
  }, 60_000);

  it("loads from a packed fresh consumer in both ESM and CJS", () => {
    buildPackage(UI_PACKAGE_DIR);
    buildPackage(PACKAGE_DIR);

    const packDir = mkdtempSync(join(os.tmpdir(), "compose-pack-"));
    const consumer = mkdtempSync(join(os.tmpdir(), "compose-consumer-"));
    const consumerNodeModules = join(consumer, "node_modules");
    mkdirSync(consumerNodeModules, { recursive: true });

    try {
      const composeTarball = packPackage(PACKAGE_DIR, packDir);
      const uiTarball = packPackage(UI_PACKAGE_DIR, packDir);

      const installMode = installTarballsViaPnpm(consumer, [
        uiTarball,
        composeTarball,
      ]);

      if (installMode === "materialized") {
        installPackedPackage(
          uiTarball,
          join(consumerNodeModules, "@prototyperco", "ui"),
        );
        installPackedPackage(
          composeTarball,
          join(consumerNodeModules, "@prototyperco", "compose"),
        );

        for (const name of [
          "react",
          "react-dom",
          "class-variance-authority",
          "clsx",
          "lucide-react",
          "tailwind-merge",
          "zod",
          "ai",
          "@base-ui/react",
          "react-resizable-panels",
        ]) {
          linkDependency(name, consumerNodeModules);
        }
      }

      writeFile(
        join(consumer, "smoke.mjs"),
        `
          import assert from "node:assert/strict";
          import * as compose from "@prototyperco/compose";
          import { applyPatches } from "@prototyperco/compose/core";
          import { buildSystemPrompt } from "@prototyperco/compose/catalog";
          import { ComposeProvider } from "@prototyperco/compose/react";
          import { prototyperComponents } from "@prototyperco/compose/components";
          import { specToJSX } from "@prototyperco/compose/codegen";
          import { createComposeHandler } from "@prototyperco/compose/server";
          import { createComposeDataTransform } from "@prototyperco/compose/ai-sdk";

          assert.equal(typeof compose.specToJSX, "function");
          assert.equal(typeof specToJSX, "function");
          assert.equal(typeof applyPatches, "function");
          assert.equal(typeof buildSystemPrompt, "function");
          assert.equal(typeof ComposeProvider, "function");
          assert.ok(prototyperComponents.Button);
          assert.equal(typeof createComposeHandler, "function");
          assert.equal(typeof createComposeDataTransform, "function");
        `,
      );

      writeFile(
        join(consumer, "smoke.cjs"),
        `
          const assert = require("node:assert/strict");
          const compose = require("@prototyperco/compose");
          const core = require("@prototyperco/compose/core");
          const catalog = require("@prototyperco/compose/catalog");
          const react = require("@prototyperco/compose/react");
          const components = require("@prototyperco/compose/components");
          const codegen = require("@prototyperco/compose/codegen");
          const server = require("@prototyperco/compose/server");
          const aiSdk = require("@prototyperco/compose/ai-sdk");
          const catalogJson = require("@prototyperco/compose/catalog.json");

          assert.equal(typeof compose.specToJSX, "function");
          assert.equal(typeof core.applyPatches, "function");
          assert.equal(typeof catalog.buildSystemPrompt, "function");
          assert.equal(typeof react.ComposeProvider, "function");
          assert.ok(components.prototyperComponents.Button);
          assert.equal(typeof codegen.specToJSX, "function");
          assert.equal(typeof server.createComposeHandler, "function");
          assert.equal(typeof aiSdk.createComposeDataTransform, "function");
          assert.ok(catalogJson.components);
        `,
      );

      execFileSync(process.execPath, [join(consumer, "smoke.mjs")], {
        cwd: consumer,
        env: { ...process.env, NODE_ENV: "production" },
        stdio: "inherit",
      });

      execFileSync(process.execPath, [join(consumer, "smoke.cjs")], {
        cwd: consumer,
        env: { ...process.env, NODE_ENV: "production" },
        stdio: "inherit",
      });

      const unsupportedImport = execFileSync(
        process.execPath,
        [
          "-e",
          [
            "import('node:assert/strict').then(async ({default: assert}) => {",
            "  try {",
            "    await import('@prototyperco/compose/dist/index.js');",
            "    assert.fail('expected unsupported import to fail');",
            "  } catch (error) {",
            '    assert.match(String(error), /(ERR_PACKAGE_PATH_NOT_EXPORTED|Cannot find module|not defined by "exports")/);',
            "  }",
            "});",
          ].join(""),
        ],
        {
          cwd: consumer,
          env: { ...process.env, NODE_ENV: "production" },
          encoding: "utf8",
        },
      );

      expect(unsupportedImport).toBe("");
    } finally {
      rmSync(packDir, { recursive: true, force: true });
      rmSync(consumer, { recursive: true, force: true });
    }
  }, 60_000);
});

function buildPackage(packageDir: string): void {
  const requiredOutputs = [
    join(packageDir, "dist", "index.js"),
    join(packageDir, "dist", "index.cjs"),
    join(packageDir, "dist", "core", "index.js"),
    join(packageDir, "dist", "core", "index.cjs"),
    join(packageDir, "dist", "react", "index.js"),
    join(packageDir, "dist", "react", "index.cjs"),
    join(packageDir, "dist", "catalog", "index.js"),
    join(packageDir, "dist", "catalog", "index.cjs"),
    join(packageDir, "dist", "components", "index.js"),
    join(packageDir, "dist", "components", "index.cjs"),
    join(packageDir, "dist", "codegen", "index.js"),
    join(packageDir, "dist", "codegen", "index.cjs"),
    join(packageDir, "dist", "server", "index.js"),
    join(packageDir, "dist", "server", "index.cjs"),
    join(packageDir, "dist", "ai-sdk", "index.js"),
    join(packageDir, "dist", "ai-sdk", "index.cjs"),
  ];

  if (requiredOutputs.every(existsSync)) {
    return;
  }
  execFileSync("pnpm", ["build"], { cwd: packageDir, stdio: "inherit" });
}

function packPackage(packageDir: string, destination: string): string {
  const packEnv = { ...process.env };
  delete packEnv.npm_config_recursive;
  delete packEnv.npm_config_filter;
  delete packEnv.npm_config_filter_prod;
  delete packEnv.npm_config_workspace_root;

  execFileSync("pnpm", ["pack", "--pack-destination", destination], {
    cwd: packageDir,
    stdio: "ignore",
    env: packEnv,
  });
  const tarball = execFileSync(
    "find",
    [destination, "-maxdepth", "1", "-name", "*.tgz"],
    { encoding: "utf8" },
  )
    .trim()
    .split("\n")
    .filter(Boolean)
    .sort()
    .at(-1);

  if (!tarball) {
    throw new Error(`No tarball found in ${destination}`);
  }

  return resolve(tarball);
}

function installPackedPackage(source: string, destination: string): void {
  mkdirSync(destination, { recursive: true });
  execFileSync("tar", [
    "-xzf",
    source,
    "-C",
    destination,
    "--strip-components=1",
  ]);
}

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
    join(UI_PACKAGE_DIR, "node_modules", relative),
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

function writeFile(filePath: string, content: string): void {
  writeFileSync(filePath, content.trimStart(), "utf8");
}

type InstallMode = "package-manager" | "materialized";

function installTarballsViaPnpm(
  consumerDir: string,
  tarballs: string[],
): InstallMode {
  writeFileSync(
    join(consumerDir, "package.json"),
    JSON.stringify(
      {
        name: "compose-consumer",
        private: true,
      },
      null,
      2,
    ),
    "utf8",
  );

  const installArgs = [
    "add",
    ...tarballs,
    "--config.node-linker=hoisted",
    "--config.fetch-retries=0",
    "--config.fetch-timeout=5000",
    "--color=never",
  ];
  const installEnv = {
    ...process.env,
    CI: "1",
  };

  try {
    execFileSync("pnpm", [...installArgs, "--offline"], {
      cwd: consumerDir,
      stdio: "inherit",
      env: installEnv,
    });
    return "package-manager";
  } catch {
    // Continue to a single networked attempt before falling back.
  }

  try {
    execFileSync("pnpm", installArgs, {
      cwd: consumerDir,
      stdio: "inherit",
      env: installEnv,
    });
    return "package-manager";
  } catch (error) {
    if (process.env.PROTOTYPER_RC_STRICT_INSTALL === "1") {
      throw new Error(
        "Package-manager tarball install failed with PROTOTYPER_RC_STRICT_INSTALL=1.",
        { cause: error },
      );
    }

    rmSync(join(consumerDir, "node_modules"), { recursive: true, force: true });
    mkdirSync(join(consumerDir, "node_modules"), { recursive: true });
    return "materialized";
  }
}
