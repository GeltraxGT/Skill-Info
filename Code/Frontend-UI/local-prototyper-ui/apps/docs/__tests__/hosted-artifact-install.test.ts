import { afterAll, beforeAll, describe, expect, it } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execSync } from "node:child_process";

interface RegistryFile {
  path: string;
  target?: string;
  content: string;
}

interface RegistryArtifact {
  name: string;
  files: RegistryFile[];
  dependencies?: string[];
  registryDependencies?: string[];
}

const ROOT = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const HOSTED_BASE = "https://prototyper-ui.com";

let installRoot = "";

beforeAll(async () => {
  execSync("node --import tsx ./scripts/build-registry-unified.ts", {
    cwd: ROOT,
    stdio: "pipe",
    timeout: 60_000,
  });

  installRoot = fs.mkdtempSync(path.join(os.tmpdir(), "docs-hosted-install-"));
}, 90_000);

afterAll(async () => {
  if (installRoot) {
    fs.rmSync(installRoot, { recursive: true, force: true });
  }
});

function resolveHostedArtifactPath(hostedUrl: string): string {
  const hosted = new URL(hostedUrl);
  expect(hosted.origin).toBe(HOSTED_BASE);
  expect(hosted.pathname).toMatch(/^\/r\/[a-z0-9-]+\.json$/);

  const relativePath = hosted.pathname.replace(/^\/+/, "");
  const absolutePath = path.resolve(PUBLIC_DIR, relativePath);
  expect(absolutePath.startsWith(PUBLIC_DIR)).toBe(true);
  expect(fs.existsSync(absolutePath)).toBe(true);
  return absolutePath;
}

function resolveAliasImport(importPath: string): boolean {
  if (!importPath.startsWith("@/")) return true;
  if (
    !importPath.startsWith("@/components/proto/") &&
    !importPath.startsWith("@/lib/")
  ) {
    return true;
  }

  const relative = importPath.slice(2);
  const basePath = path.join(installRoot, relative);
  const candidates = [
    basePath,
    `${basePath}.ts`,
    `${basePath}.tsx`,
    path.join(basePath, "index.ts"),
    path.join(basePath, "index.tsx"),
  ];
  return candidates.some((candidate) => fs.existsSync(candidate));
}

async function installFromHostedArtifacts(rootUrls: string[]) {
  const installed = new Set<string>();
  const installOrder: string[] = [];
  const installedFiles = new Set<string>();
  const npmDeps = new Set<string>();

  const installByUrl = async (url: string): Promise<void> => {
    const artifactPath = resolveHostedArtifactPath(url);
    const artifact = JSON.parse(
      fs.readFileSync(artifactPath, "utf8"),
    ) as RegistryArtifact;

    if (installed.has(artifact.name)) return;
    installed.add(artifact.name);
    installOrder.push(artifact.name);

    for (const dependencyUrl of artifact.registryDependencies ?? []) {
      await installByUrl(dependencyUrl);
    }
    for (const dependency of artifact.dependencies ?? []) {
      npmDeps.add(dependency);
    }

    for (const file of artifact.files ?? []) {
      const target = file.target ?? file.path;
      const absoluteTarget = path.join(installRoot, target);
      fs.mkdirSync(path.dirname(absoluteTarget), { recursive: true });
      fs.writeFileSync(absoluteTarget, file.content, "utf8");
      installedFiles.add(target);
    }
  };

  for (const url of rootUrls) {
    await installByUrl(url);
  }

  return { installed, installOrder, installedFiles, npmDeps };
}

describe("hosted artifact install validation", () => {
  it("installs transitive hosted artifacts into a temp consumer project with resolvable local imports", async () => {
    const result = await installFromHostedArtifacts([
      "https://prototyper-ui.com/r/form-field.json",
    ]);

    expect([...result.installed]).toEqual(
      expect.arrayContaining([
        "form-field",
        "field",
        "label",
        "separator",
        "utils",
      ]),
    );
    expect(result.installedFiles.has("components/proto/form-field.tsx")).toBe(
      true,
    );
    expect(result.installedFiles.has("components/proto/field.tsx")).toBe(true);
    expect(result.installedFiles.has("components/proto/label.tsx")).toBe(true);
    expect(result.installedFiles.has("components/proto/separator.tsx")).toBe(
      true,
    );
    expect(result.installedFiles.has("lib/utils.ts")).toBe(true);

    const rootFile = fs.readFileSync(
      path.join(installRoot, "components/proto/form-field.tsx"),
      "utf8",
    );
    expect(rootFile).toContain('from "@/lib/utils"');
    expect(rootFile).toContain('from "@/components/proto/field"');

    for (const installedFile of result.installedFiles) {
      if (!installedFile.endsWith(".ts") && !installedFile.endsWith(".tsx")) {
        continue;
      }
      const source = fs.readFileSync(
        path.join(installRoot, installedFile),
        "utf8",
      );
      const imports = source.matchAll(/from\s+["'](@\/[^"']+)["']/g);
      for (const entry of imports) {
        expect(resolveAliasImport(entry[1])).toBe(true);
      }
    }

    expect([...result.npmDeps]).toEqual(
      expect.arrayContaining([
        "react-hook-form",
        "@base-ui/react",
        "class-variance-authority",
        "clsx",
        "tailwind-merge",
      ]),
    );
  });

  it("supports multi-component install flows used by docs examples", async () => {
    const result = await installFromHostedArtifacts([
      "https://prototyper-ui.com/r/button.json",
      "https://prototyper-ui.com/r/dialog.json",
      "https://prototyper-ui.com/r/select.json",
    ]);

    expect(result.installedFiles.has("components/proto/button.tsx")).toBe(true);
    expect(result.installedFiles.has("components/proto/dialog.tsx")).toBe(true);
    expect(result.installedFiles.has("components/proto/select.tsx")).toBe(true);
    expect(result.installedFiles.has("lib/utils.ts")).toBe(true);

    const utilsInstallCount = result.installOrder.filter(
      (name) => name === "utils",
    ).length;
    expect(utilsInstallCount).toBe(1);
  });
});
