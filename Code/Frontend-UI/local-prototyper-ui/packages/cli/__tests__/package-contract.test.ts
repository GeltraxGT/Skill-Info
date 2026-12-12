import { execFileSync } from "node:child_process";
import {
  chmodSync,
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

describe("CLI package contract", () => {
  it("declares only the supported public root entrypoint", () => {
    const pkgPath = resolve(import.meta.dirname, "../package.json");
    const pkg = JSON.parse(readFileSync(pkgPath, "utf-8")) as {
      exports: string;
    };

    expect(pkg.exports).toBe("./dist/index.js");
  });

  it("packs versioned runtime dependencies without workspace protocol", () => {
    const packDir = mkdtempSync(join(os.tmpdir(), "cli-pack-manifest-"));

    try {
      const cliTarball = packPackage(PACKAGE_DIR, packDir);
      const packedPkg = JSON.parse(
        execFileSync("tar", ["-xOf", cliTarball, "package/package.json"], {
          encoding: "utf8",
        }),
      ) as {
        dependencies?: Record<string, string>;
        optionalDependencies?: Record<string, string>;
      };

      expect(packedPkg.dependencies?.["@prototyperco/bridge"]).toBe("^0.5.6");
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
  });

  it("declares Bun as the required runtime and ships the bun bin", () => {
    const pkgPath = resolve(import.meta.dirname, "../package.json");
    const pkg = JSON.parse(readFileSync(pkgPath, "utf-8")) as {
      description: string;
      bin: Record<string, string>;
      engines?: { bun?: string; node?: string };
    };

    expect(pkg.description).toContain("Bun-only");
    expect(pkg.engines?.bun).toBeDefined();
    expect(pkg.engines?.node).toBeUndefined();
    expect(pkg.bin["prototyper-ui"]).toBe("./dist/index.js");
  });

  it("documents Bun-only usage in the README", () => {
    const readmePath = resolve(import.meta.dirname, "../README.md");
    const readme = readFileSync(readmePath, "utf-8");

    expect(readme).toContain("Requires Bun 1.1 or newer.");
    expect(readme).toContain("bunx @prototyperco/cli");
  });

  it("runs the packed installed bin from a fresh consumer", () => {
    buildPackage(BRIDGE_PACKAGE_DIR);
    buildPackage(PACKAGE_DIR);

    const packDir = mkdtempSync(join(os.tmpdir(), "cli-pack-"));
    const consumer = mkdtempSync(join(os.tmpdir(), "cli-consumer-"));
    const consumerNodeModules = join(consumer, "node_modules");
    const consumerBinDir = join(consumerNodeModules, ".bin");

    mkdirSync(consumerNodeModules, { recursive: true });
    mkdirSync(consumerBinDir, { recursive: true });

    try {
      const bridgeTarball = packPackage(BRIDGE_PACKAGE_DIR, packDir);
      const cliTarball = packPackage(PACKAGE_DIR, packDir);

      const installMode = installTarballsViaPnpm(consumer, [
        bridgeTarball,
        cliTarball,
      ]);

      let binPath = join(consumerBinDir, "prototyper-ui");

      if (installMode === "materialized") {
        installPackedPackage(
          cliTarball,
          join(consumerNodeModules, "@prototyperco", "cli"),
        );

        for (const name of [
          "@clack/prompts",
          "@opentui/core",
          "@opentui/react",
          "commander",
          "picocolors",
          "react",
          "react-dom",
          "ts-morph",
          "zod",
        ]) {
          linkDependency(name, consumerNodeModules);
        }

        binPath = join(consumerBinDir, "prototyper-ui");
        writeFileSync(
          binPath,
          [
            "#!/usr/bin/env sh",
            'basedir=$(CDPATH= cd -- "$(dirname "$0")" && pwd)',
            'exec bun "$basedir/../@prototyperco/cli/dist/index.js" "$@"',
            "",
          ].join("\n"),
          "utf8",
        );
        chmodSync(binPath, 0o755);
      }

      const helpOutput = execFileSync(binPath, ["--help"], {
        cwd: consumer,
        env: { ...process.env, CI: "1" },
        encoding: "utf8",
      });

      expect(helpOutput).toContain("Usage:");
      expect(helpOutput).toContain("prototyper-ui");
      expect(helpOutput).toContain("setup");
      expect(helpOutput).toContain("create");

      const unsupportedImport = execFileSync(
        "node",
        [
          "-e",
          [
            "import('node:assert/strict').then(async ({default: assert}) => {",
            "  try {",
            "    await import('@prototyperco/cli/internal');",
            "    assert.fail('expected unsupported import to fail');",
            "  } catch (error) {",
            '    assert.match(String(error), /(ERR_PACKAGE_PATH_NOT_EXPORTED|Cannot find module|not defined by "exports")/);',
            "  }",
            "});",
          ].join(""),
        ],
        {
          cwd: consumer,
          env: { ...process.env, CI: "1" },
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

const PACKAGE_DIR = resolve(import.meta.dirname, "..");
const REPO_ROOT = resolve(PACKAGE_DIR, "..", "..");
const BRIDGE_PACKAGE_DIR = join(REPO_ROOT, "packages", "bridge");
const ROOT_NODE_MODULES = join(REPO_ROOT, "node_modules");

function buildPackage(packageDir: string): void {
  execFileSync("pnpm", ["build"], { cwd: packageDir, stdio: "inherit" });
}

function packPackage(packageDir: string, destination: string): string {
  execFileSync("pnpm", ["pack", "--pack-destination", destination], {
    cwd: packageDir,
    stdio: "ignore",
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

type InstallMode = "package-manager" | "materialized";

function installTarballsViaPnpm(
  consumerDir: string,
  tarballs: string[],
): InstallMode {
  writeFileSync(
    join(consumerDir, "package.json"),
    JSON.stringify(
      {
        name: "cli-consumer",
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
    mkdirSync(join(consumerDir, "node_modules", ".bin"), { recursive: true });
    return "materialized";
  }
}
