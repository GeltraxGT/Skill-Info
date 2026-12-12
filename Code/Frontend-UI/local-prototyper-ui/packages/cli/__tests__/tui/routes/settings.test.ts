import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  buildProjectInfo,
  buildComponentInfo,
  buildAIInfo,
  buildSections,
} from "../../../src/tui/routes/settings-data.js";
import type { ProjectConfig } from "../../../src/config.js";
import type { LocalManifest } from "../../../src/manifest.js";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function makeConfig(overrides?: Partial<ProjectConfig>): ProjectConfig {
  return {
    cssPath: "/app/globals.css",
    protoDir: "/app/components/proto",
    libDir: "/app/lib",
    utilsPath: "/app/lib/utils.ts",
    catalogPath: "/app/lib/prototyper-catalog.ts",
    format: "prototyper",
    hasExistingShadcn: false,
    compose: null,
    raw: {} as any,
    ...overrides,
  };
}

function makeManifest(
  installed: Record<
    string,
    { version: string; hash: string; customized: boolean }
  >,
): LocalManifest {
  return { installed };
}

// ---------------------------------------------------------------------------
// buildProjectInfo
// ---------------------------------------------------------------------------

describe("buildProjectInfo", () => {
  it("returns config details when config is present", () => {
    const config = makeConfig({
      protoDir: "/my/project/components/proto",
      cssPath: "/my/project/app/globals.css",
    });

    const result = buildProjectInfo(config, "/my/project");
    expect(result.componentsDir).toBe("/my/project/components/proto");
    expect(result.cssFile).toBe("/my/project/app/globals.css");
    expect(result.configFile).toContain("prototyper.json");
  });

  it("returns 'Not configured' when config is null", () => {
    const result = buildProjectInfo(null, "/some/dir");
    expect(result.configFile).toBe("Not configured");
    expect(result.componentsDir).toBe("Not configured");
    expect(result.cssFile).toBe("Not configured");
  });

  it("detects shadcn config format", () => {
    const config = makeConfig({ format: "shadcn" });
    const result = buildProjectInfo(config, "/my/project");
    expect(result.configFile).toContain("components.json");
  });

  it("detects legacy config format", () => {
    const config = makeConfig({ format: "legacy" });
    const result = buildProjectInfo(config, "/my/project");
    expect(result.configFile).toContain(".prototyper-ui.json");
  });

  it("reports package manager as string", () => {
    const result = buildProjectInfo(null, "/some/dir");
    expect(typeof result.packageManager).toBe("string");
  });
});

// ---------------------------------------------------------------------------
// buildComponentInfo
// ---------------------------------------------------------------------------

describe("buildComponentInfo", () => {
  it("counts installed components", () => {
    const manifest = makeManifest({
      button: { version: "1.0.0", hash: "sha256:abc", customized: false },
      dialog: { version: "1.0.0", hash: "sha256:def", customized: false },
      input: { version: "1.0.0", hash: "sha256:ghi", customized: true },
    });

    const result = buildComponentInfo(manifest);
    expect(result.installedCount).toBe(3);
  });

  it("counts customized components", () => {
    const manifest = makeManifest({
      button: { version: "1.0.0", hash: "sha256:abc", customized: false },
      dialog: { version: "1.0.0", hash: "sha256:def", customized: true },
      input: { version: "1.0.0", hash: "sha256:ghi", customized: true },
    });

    const result = buildComponentInfo(manifest);
    expect(result.customizedCount).toBe(2);
  });

  it("handles empty manifest", () => {
    const manifest = makeManifest({});
    const result = buildComponentInfo(manifest);
    expect(result.installedCount).toBe(0);
    expect(result.customizedCount).toBe(0);
    expect(result.lastUpdateDate).toBe("N/A");
  });

  it("reports 'See manifest' for last update when components exist", () => {
    const manifest = makeManifest({
      button: { version: "1.0.0", hash: "sha256:abc", customized: false },
    });
    const result = buildComponentInfo(manifest);
    expect(result.lastUpdateDate).toBe("See manifest");
  });
});

// ---------------------------------------------------------------------------
// buildAIInfo
// ---------------------------------------------------------------------------

describe("buildAIInfo", () => {
  let existsSyncSpy: ReturnType<typeof vi.spyOn>;
  let readFileSyncSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    existsSyncSpy = vi.spyOn(fs, "existsSync");
    readFileSyncSpy = vi.spyOn(fs, "readFileSync");
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("detects MCP configured for Claude Code", () => {
    const cwd = "/my/project";
    const claudeSettings = path.join(cwd, ".claude", "settings.local.json");

    existsSyncSpy.mockImplementation((p: any) => {
      if (String(p) === claudeSettings) return true;
      return false;
    });

    readFileSyncSpy.mockImplementation((p: any) => {
      if (String(p) === claudeSettings) {
        return JSON.stringify({
          mcpServers: { "prototyper-ui": { command: "bunx", args: [] } },
        });
      }
      return "";
    });

    const result = buildAIInfo(cwd);
    expect(result.mcpStatus).toContain("Configured");
    expect(result.mcpStatus).toContain("Claude Code");
  });

  it("reports 'Not configured' when no MCP is set up", () => {
    existsSyncSpy.mockReturnValue(false);
    const result = buildAIInfo("/empty/project");
    expect(result.mcpStatus).toBe("Not configured");
  });

  it("reports skills not installed when dirs don't exist", () => {
    existsSyncSpy.mockReturnValue(false);
    const result = buildAIInfo("/empty/project");
    expect(result.skillsStatus).toBe("Not installed");
  });

  it("reports compose not scaffolded when no config exists", () => {
    existsSyncSpy.mockReturnValue(false);
    const result = buildAIInfo("/empty/project");
    expect(result.composeStatus).toBe("Not scaffolded");
  });

  it("detects compose when prototyper.json has compose section", () => {
    const cwd = "/my/project";
    const configPath = path.join(cwd, "prototyper.json");

    existsSyncSpy.mockImplementation((p: any) => {
      if (String(p) === configPath) return true;
      return false;
    });

    readFileSyncSpy.mockImplementation((p: any) => {
      if (String(p) === configPath) {
        return JSON.stringify({
          compose: {
            provider: "openai",
            endpoint: "/api/compose",
            catalog: "auto",
          },
        });
      }
      return "";
    });

    const result = buildAIInfo(cwd);
    expect(result.composeStatus).toContain("Scaffolded");
    expect(result.composeStatus).toContain("openai");
  });
});

// ---------------------------------------------------------------------------
// buildSections
// ---------------------------------------------------------------------------

describe("buildSections", () => {
  let existsSyncSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    existsSyncSpy = vi.spyOn(fs, "existsSync");
    existsSyncSpy.mockReturnValue(false);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns 3 sections", () => {
    const sections = buildSections(null, makeManifest({}), "/tmp");
    expect(sections).toHaveLength(3);
    expect(sections.map((s) => s.title)).toEqual([
      "Project",
      "Components",
      "AI Tooling",
    ]);
  });

  it("project section has 4 entries", () => {
    const sections = buildSections(null, makeManifest({}), "/tmp");
    const project = sections.find((s) => s.title === "Project")!;
    expect(project.entries).toHaveLength(4);
    expect(project.entries.map((e) => e.label)).toEqual([
      "Config file",
      "Components directory",
      "CSS file",
      "Package manager",
    ]);
  });

  it("components section reflects manifest", () => {
    const manifest = makeManifest({
      button: { version: "1.0.0", hash: "sha256:abc", customized: false },
      dialog: { version: "1.0.0", hash: "sha256:def", customized: true },
    });

    const sections = buildSections(null, manifest, "/tmp");
    const components = sections.find((s) => s.title === "Components")!;
    expect(components.entries.find((e) => e.label === "Installed")!.value).toBe(
      "2",
    );
    expect(
      components.entries.find((e) => e.label === "Customized")!.value,
    ).toBe("1");
  });

  it("AI tooling section has 3 entries", () => {
    const sections = buildSections(null, makeManifest({}), "/tmp");
    const ai = sections.find((s) => s.title === "AI Tooling")!;
    expect(ai.entries).toHaveLength(3);
    expect(ai.entries.map((e) => e.label)).toEqual([
      "MCP",
      "Skills",
      "Compose",
    ]);
  });
});
