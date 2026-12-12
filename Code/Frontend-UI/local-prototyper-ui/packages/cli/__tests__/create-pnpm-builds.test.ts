import { describe, it, expect, afterEach } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { randomUUID } from "node:crypto";

import { ensurePnpmBuildApprovals } from "../src/create.js";

const tmpDirs: string[] = [];

function createTempProject(): string {
  const dir = path.join(
    os.tmpdir(),
    `prototyper-pnpm-builds-${randomUUID().slice(0, 8)}`,
  );

  fs.mkdirSync(dir, { recursive: true });
  tmpDirs.push(dir);

  return dir;
}

afterEach(() => {
  for (const dir of tmpDirs.splice(0)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

describe("ensurePnpmBuildApprovals", () => {
  it("writes pnpm build approvals for pnpm projects", () => {
    const dir = createTempProject();

    expect(ensurePnpmBuildApprovals(dir, "pnpm")).toBe(true);

    expect(fs.readFileSync(path.join(dir, "pnpm-workspace.yaml"), "utf-8"))
      .toMatchInlineSnapshot(`
        "allowBuilds:
          sharp: true
          unrs-resolver: true
        "
      `);
  });

  it("updates existing pnpm workspace settings", () => {
    const dir = createTempProject();
    fs.writeFileSync(
      path.join(dir, "pnpm-workspace.yaml"),
      [
        "packages:",
        "  - .",
        "",
        "allowBuilds:",
        "  sharp: false",
        "  esbuild: true",
        "",
      ].join("\n"),
      "utf-8",
    );

    expect(ensurePnpmBuildApprovals(dir, "pnpm")).toBe(true);

    expect(fs.readFileSync(path.join(dir, "pnpm-workspace.yaml"), "utf-8"))
      .toMatchInlineSnapshot(`
        "packages:
          - .

        allowBuilds:
          sharp: true
          esbuild: true
          unrs-resolver: true
        "
      `);
  });

  it("adds approvals alongside create-next-app ignored build metadata", () => {
    const dir = createTempProject();
    fs.writeFileSync(
      path.join(dir, "pnpm-workspace.yaml"),
      ["ignoredBuiltDependencies:", "  - sharp", "  - unrs-resolver", ""].join(
        "\n",
      ),
      "utf-8",
    );

    expect(ensurePnpmBuildApprovals(dir, "pnpm")).toBe(true);

    expect(fs.readFileSync(path.join(dir, "pnpm-workspace.yaml"), "utf-8"))
      .toMatchInlineSnapshot(`
        "ignoredBuiltDependencies:
          - sharp
          - unrs-resolver

        allowBuilds:
          sharp: true
          unrs-resolver: true
        "
      `);
  });

  it("does not write pnpm settings for other package managers", () => {
    const dir = createTempProject();

    expect(ensurePnpmBuildApprovals(dir, "npm")).toBe(false);
    expect(fs.existsSync(path.join(dir, "pnpm-workspace.yaml"))).toBe(false);
  });
});
