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

type PackageJson = {
  exports: {
    ".": {
      types: string;
      import: string;
      require: string;
    };
    "./tokens.css": string;
    "./components/*": {
      types: string;
      import: string;
      require: string;
    };
    "./lib/*": {
      types: string;
      import: string;
      require: string;
    };
  };
  files: string[];
};

const PACKAGE_DIR = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const REPO_ROOT = resolve(PACKAGE_DIR, "..", "..");
const ROOT_NODE_MODULES = join(REPO_ROOT, "node_modules");

function readPackageJson(): PackageJson {
  const pkgPath = resolve(PACKAGE_DIR, "package.json");
  return JSON.parse(readFileSync(pkgPath, "utf8")) as PackageJson;
}

function readRootSource(): string {
  const srcPath = resolve(PACKAGE_DIR, "src/index.ts");
  return readFileSync(srcPath, "utf8");
}

function buildPackage(): void {
  if (existsSync(join(PACKAGE_DIR, "dist", "index.js"))) {
    return;
  }
  execFileSync("pnpm", ["build"], { cwd: PACKAGE_DIR, stdio: "inherit" });
}

function packPackage(): { tarball: string; packDir: string } {
  const packDir = mkdtempSync(join(os.tmpdir(), "ui-pack-"));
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
    return { tarball: resolve(packDir, filename), packDir };
  } catch (error) {
    rmSync(packDir, { recursive: true, force: true });
    throw error;
  }
}

function createConsumer(): { dir: string; nodeModules: string } {
  const dir = mkdtempSync(join(os.tmpdir(), "ui-consumer-"));
  const nodeModules = join(dir, "node_modules");
  mkdirSync(nodeModules, { recursive: true });
  return { dir, nodeModules };
}

function installPackedPackage(tarball: string, destination: string): void {
  mkdirSync(destination, { recursive: true });
  execFileSync("tar", [
    "-xzf",
    tarball,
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

function findDependencyPath(
  name: string,
  extraCandidates: string[] = [],
): string {
  const relative = join(...name.split("/"));
  for (const candidate of [
    ...extraCandidates,
    join(PACKAGE_DIR, "node_modules", relative),
    join(ROOT_NODE_MODULES, relative),
  ]) {
    if (readable(candidate)) return candidate;
  }

  const resolved = execFileSync(
    "pnpm",
    [
      "--filter",
      "@prototyperco/docs",
      "exec",
      "node",
      "-e",
      `console.log(require.resolve(${JSON.stringify(`${name}/package.json`)}))`,
    ],
    {
      cwd: REPO_ROOT,
      encoding: "utf8",
    },
  ).trim();

  return dirname(resolved);
}

function readable(candidate: string): boolean {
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
        name: "ui-consumer",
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

function resolveNextPackageDir(): string {
  const resolved = execFileSync(
    "pnpm",
    [
      "--filter",
      "@prototyperco/docs",
      "exec",
      "node",
      "-e",
      "console.log(require.resolve('next/package.json'))",
    ],
    {
      cwd: REPO_ROOT,
      encoding: "utf8",
    },
  ).trim();

  return dirname(resolved);
}

function linkNextDependencies(
  nextPackageDir: string,
  consumerNodeModules: string,
): void {
  const pkg = JSON.parse(
    readFileSync(join(nextPackageDir, "package.json"), "utf8"),
  ) as {
    dependencies?: Record<string, string>;
    optionalDependencies?: Record<string, string>;
  };

  for (const name of [
    ...Object.keys(pkg.dependencies ?? {}),
    ...Object.keys(pkg.optionalDependencies ?? {}).filter(
      (dependency) => dependency === currentNextSwcPackage(),
    ),
  ]) {
    if (name === "react" || name === "react-dom") continue;
    const source = findDependencyPath(name, [
      join(dirname(nextPackageDir), ...name.split("/")),
    ]);
    const destination = join(consumerNodeModules, ...name.split("/"));
    mkdirSync(dirname(destination), { recursive: true });
    rmSync(destination, { recursive: true, force: true });
    symlinkSync(source, destination, "dir");
  }
}

function currentNextSwcPackage(): string | null {
  if (process.platform === "darwin") {
    return process.arch === "arm64"
      ? "@next/swc-darwin-arm64"
      : "@next/swc-darwin-x64";
  }

  if (process.platform === "linux") {
    return process.arch === "arm64"
      ? "@next/swc-linux-arm64-gnu"
      : "@next/swc-linux-x64-gnu";
  }

  if (process.platform === "win32") {
    return process.arch === "arm64"
      ? "@next/swc-win32-arm64-msvc"
      : "@next/swc-win32-x64-msvc";
  }

  return null;
}

describe("@prototyperco/ui package contract", () => {
  it("publishes built artifacts for root and public subpaths", () => {
    const pkg = readPackageJson();

    expect(pkg.exports["."].types).toBe("./dist/index.d.ts");
    expect(pkg.exports["."].import).toBe("./dist/index.js");
    expect(pkg.exports["."].require).toBe("./dist/index.cjs");

    expect(pkg.exports["./components/*"].types).toBe(
      "./dist/components/*.d.ts",
    );
    expect(pkg.exports["./components/*"].import).toBe("./dist/components/*.js");
    expect(pkg.exports["./components/*"].require).toBe(
      "./dist/components/*.cjs",
    );

    expect(pkg.exports["./lib/*"].types).toBe("./dist/lib/*.d.ts");
    expect(pkg.exports["./lib/*"].import).toBe("./dist/lib/*.js");
    expect(pkg.exports["./lib/*"].require).toBe("./dist/lib/*.cjs");
  });

  it("does not ship raw component or lib source files", () => {
    const pkg = readPackageJson();

    expect(pkg.files).toContain("dist");
    expect(pkg.files).toContain("src/prototyper-tokens.css");
    expect(pkg.files).toContain("README.md");
    expect(pkg.files).not.toContain("src/components");
    expect(pkg.files).not.toContain("src/lib");
  });

  it("keeps the root barrel as a client boundary", () => {
    const source = readRootSource();
    expect(source.startsWith('"use client";')).toBe(true);
  });

  it("loads from a packed fresh consumer in both ESM and CJS", () => {
    buildPackage();
    const consumer = createConsumer();
    let tarball = "";
    let packDir = "";
    try {
      const packed = packPackage();
      tarball = packed.tarball;
      packDir = packed.packDir;

      const installMode = installTarballsViaPnpm(consumer.dir, [tarball]);

      if (installMode === "materialized") {
        installPackedPackage(
          tarball,
          join(consumer.nodeModules, "@prototyperco", "ui"),
        );

        for (const name of [
          "react",
          "react-dom",
          "@base-ui/react",
          "class-variance-authority",
          "clsx",
          "lucide-react",
          "react-resizable-panels",
          "tailwind-merge",
        ]) {
          linkDependency(name, consumer.nodeModules);
        }
      }

      writeFile(
        join(consumer.dir, "smoke.mjs"),
        `
          import assert from "node:assert/strict";
          import * as ui from "@prototyperco/ui";
          import { Button } from "@prototyperco/ui/components/button";
          import { cn } from "@prototyperco/ui/lib/utils";

          assert.equal(typeof ui.Button, "function");
          assert.equal(typeof Button, "function");
          assert.equal(cn("a", false && "b", "c"), "a c");
        `,
      );

      writeFile(
        join(consumer.dir, "smoke.cjs"),
        `
          const assert = require("node:assert/strict");
          const ui = require("@prototyperco/ui");
          const button = require("@prototyperco/ui/components/button");
          const utils = require("@prototyperco/ui/lib/utils");

          assert.equal(typeof ui.Button, "function");
          assert.equal(typeof button.Button, "function");
          assert.equal(utils.cn("a", "b"), "a b");
          assert.match(
            require.resolve("@prototyperco/ui/tokens.css"),
            /prototyper-tokens\\.css$/,
          );
        `,
      );

      execFileSync(process.execPath, [join(consumer.dir, "smoke.mjs")], {
        cwd: consumer.dir,
        env: { ...process.env, NODE_ENV: "production" },
        stdio: "inherit",
      });

      execFileSync(process.execPath, [join(consumer.dir, "smoke.cjs")], {
        cwd: consumer.dir,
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
            "    await import('@prototyperco/ui/dist/index.js');",
            "    assert.fail('expected unsupported import to fail');",
            "  } catch (error) {",
            '    assert.match(String(error), /(ERR_PACKAGE_PATH_NOT_EXPORTED|Cannot find module|not defined by "exports")/);',
            "  }",
            "});",
          ].join(""),
        ],
        {
          cwd: consumer.dir,
          env: { ...process.env, NODE_ENV: "production" },
          encoding: "utf8",
        },
      );

      expect(unsupportedImport).toBe("");
    } finally {
      if (packDir) {
        rmSync(packDir, { recursive: true, force: true });
      }
      rmSync(consumer.dir, { recursive: true, force: true });
    }
  }, 20_000);

  it("builds in a fresh Next.js App Router consumer", () => {
    buildPackage();
    const consumer = createConsumer();
    const isolatedHome = join(consumer.dir, "home");
    mkdirSync(isolatedHome, { recursive: true });
    let packDir = "";

    try {
      const packed = packPackage();
      packDir = packed.packDir;
      const installMode = installTarballsViaPnpm(consumer.dir, [
        packed.tarball,
      ]);

      if (installMode === "materialized") {
        installPackedPackage(
          packed.tarball,
          join(consumer.nodeModules, "@prototyperco", "ui"),
        );
      }

      const nextPackageDir = resolveNextPackageDir();
      symlinkSync(nextPackageDir, join(consumer.nodeModules, "next"), "dir");

      if (installMode === "materialized") {
        for (const name of [
          "react",
          "react-dom",
          "@base-ui/react",
          "class-variance-authority",
          "clsx",
          "lucide-react",
          "react-resizable-panels",
          "tailwind-merge",
        ]) {
          linkDependency(name, consumer.nodeModules);
        }
      }

      linkNextDependencies(nextPackageDir, consumer.nodeModules);

      mkdirSync(join(consumer.dir, "app"), { recursive: true });
      writeFile(
        join(consumer.dir, "package.json"),
        `
          {
            "name": "ui-next-consumer",
            "private": true,
            "type": "module"
          }
        `,
      );
      writeFile(
        join(consumer.dir, "next.config.mjs"),
        `
          export default {
            turbopack: {
              root: process.cwd(),
            },
          };
        `,
      );
      writeFile(
        join(consumer.dir, "app", "layout.js"),
        `
          export default function RootLayout({ children }) {
            return (
              <html lang="en">
                <body>{children}</body>
              </html>
            );
          }
        `,
      );
      writeFile(
        join(consumer.dir, "app", "page.js"),
        `
          import { Button } from "@prototyperco/ui";

          export default function Page() {
            return <Button variant="outline">Next App Router</Button>;
          }
        `,
      );

      execFileSync(
        process.execPath,
        [join(nextPackageDir, "dist", "bin", "next"), "build", "--webpack"],
        {
          cwd: consumer.dir,
          env: {
            ...process.env,
            CI: "1",
            HOME: isolatedHome,
            NODE_ENV: "production",
            NEXT_TELEMETRY_DISABLED: "1",
          },
          stdio: "inherit",
        },
      );

      expect(existsSync(join(consumer.dir, ".next", "server", "app"))).toBe(
        true,
      );
    } finally {
      if (packDir) {
        rmSync(packDir, { recursive: true, force: true });
      }
      rmSync(consumer.dir, { recursive: true, force: true });
    }
  }, 60_000);
});
