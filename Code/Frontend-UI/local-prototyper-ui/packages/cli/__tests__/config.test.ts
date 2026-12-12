import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { loadConfig, resolveAlias, detectShadcn } from "../src/config.js";

describe("config: loadConfig", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-config-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("returns null when no config file exists", () => {
    const config = loadConfig(tmpDir);
    expect(config).toBeNull();
  });

  it("loads prototyper.json", () => {
    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      JSON.stringify({
        $version: "1.0",
        aliases: {
          proto: "@/components/proto",
          utils: "@/lib/utils",
          lib: "@/lib",
          hooks: "@/hooks",
        },
        tailwind: { css: "app/globals.css" },
      }),
    );

    const config = loadConfig(tmpDir);
    expect(config).not.toBeNull();
    expect(config!.format).toBe("prototyper");
    expect(config!.cssPath).toBe(path.join(tmpDir, "app/globals.css"));
    expect(config!.protoDir).toContain("components/proto");
    expect(config!.raw.$version).toBe("1.0");
  });

  it("loads components.json (shadcn compat)", () => {
    fs.writeFileSync(
      path.join(tmpDir, "components.json"),
      JSON.stringify({
        aliases: {
          ui: "@/components/ui",
          utils: "@/lib/utils",
          lib: "@/lib",
          hooks: "@/hooks",
        },
        tailwind: { css: "app/globals.css" },
      }),
    );

    const config = loadConfig(tmpDir);
    expect(config).not.toBeNull();
    expect(config!.format).toBe("shadcn");
    expect(config!.hasExistingShadcn).toBe(true);
    // Proto dir should be derived from ui alias
    expect(config!.protoDir).toContain("components/proto");
    expect(config!.raw.shadcn.extends).toBe(true);
  });

  it("loads legacy .prototyper-ui.json", () => {
    fs.writeFileSync(
      path.join(tmpDir, ".prototyper-ui.json"),
      JSON.stringify({
        css: "app/globals.css",
        componentsDir: "components",
      }),
    );

    const config = loadConfig(tmpDir);
    expect(config).not.toBeNull();
    expect(config!.format).toBe("legacy");
    expect(config!.cssPath).toBe(path.join(tmpDir, "app/globals.css"));
  });

  it("prefers prototyper.json over components.json", () => {
    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      JSON.stringify({
        $version: "1.0",
        tailwind: { css: "prototyper.css" },
      }),
    );
    fs.writeFileSync(
      path.join(tmpDir, "components.json"),
      JSON.stringify({
        tailwind: { css: "shadcn.css" },
      }),
    );

    const config = loadConfig(tmpDir);
    expect(config!.format).toBe("prototyper");
    expect(config!.cssPath).toBe(path.join(tmpDir, "prototyper.css"));
  });

  it("prefers components.json over .prototyper-ui.json", () => {
    fs.writeFileSync(
      path.join(tmpDir, "components.json"),
      JSON.stringify({
        aliases: { ui: "@/components/ui", utils: "@/lib/utils" },
        tailwind: { css: "shadcn.css" },
      }),
    );
    fs.writeFileSync(
      path.join(tmpDir, ".prototyper-ui.json"),
      JSON.stringify({ css: "legacy.css" }),
    );

    const config = loadConfig(tmpDir);
    expect(config!.format).toBe("shadcn");
  });

  it("skips malformed JSON files", () => {
    fs.writeFileSync(path.join(tmpDir, "prototyper.json"), "{ invalid json");
    fs.writeFileSync(
      path.join(tmpDir, ".prototyper-ui.json"),
      JSON.stringify({ css: "app/globals.css" }),
    );

    const config = loadConfig(tmpDir);
    expect(config).not.toBeNull();
    expect(config!.format).toBe("legacy");
  });

  it("resolves cssPath to absolute path", () => {
    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      JSON.stringify({ tailwind: { css: "styles/global.css" } }),
    );

    const config = loadConfig(tmpDir);
    expect(path.isAbsolute(config!.cssPath)).toBe(true);
    expect(config!.cssPath).toBe(path.join(tmpDir, "styles/global.css"));
  });

  it("resolves protoDir with src/ detection", () => {
    fs.mkdirSync(path.join(tmpDir, "src"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "prototyper.json"), JSON.stringify({}));

    const config = loadConfig(tmpDir);
    expect(config!.protoDir).toBe(path.join(tmpDir, "src/components/proto"));
  });

  it("resolves protoDir without src/", () => {
    fs.writeFileSync(path.join(tmpDir, "prototyper.json"), JSON.stringify({}));

    const config = loadConfig(tmpDir);
    expect(config!.protoDir).toBe(path.join(tmpDir, "components/proto"));
  });

  it("includes compose config when present", () => {
    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      JSON.stringify({
        compose: {
          provider: "openai",
          endpoint: "/api/chat",
          catalog: "manual",
        },
      }),
    );

    const config = loadConfig(tmpDir);
    expect(config!.compose).not.toBeNull();
    expect(config!.compose!.provider).toBe("openai");
    expect(config!.compose!.endpoint).toBe("/api/chat");
    expect(config!.compose!.catalog).toBe("manual");
  });

  it("maps deprecated streamUI config to compose", () => {
    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      JSON.stringify({
        streamUI: {
          provider: "openai",
          endpoint: "/api/chat",
          catalog: "manual",
        },
      }),
    );

    const config = loadConfig(tmpDir);
    expect(config!.compose).not.toBeNull();
    expect(config!.compose!.provider).toBe("openai");
  });

  it("compose is null when not in config", () => {
    fs.writeFileSync(path.join(tmpDir, "prototyper.json"), JSON.stringify({}));

    const config = loadConfig(tmpDir);
    expect(config!.compose).toBeNull();
  });
});

describe("config: resolveAlias", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-config-alias-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("resolves @/ alias to cwd when no src/", () => {
    const result = resolveAlias("@/components/proto", tmpDir);
    expect(result).toBe(path.join(tmpDir, "components/proto"));
  });

  it("resolves @/ alias to src/ when src/ exists", () => {
    fs.mkdirSync(path.join(tmpDir, "src"), { recursive: true });
    const result = resolveAlias("@/components/proto", tmpDir);
    expect(result).toBe(path.join(tmpDir, "src/components/proto"));
  });

  it("resolves relative paths", () => {
    const result = resolveAlias("./custom/path", tmpDir);
    expect(result).toBe(path.join(tmpDir, "custom/path"));
  });

  it("resolves absolute paths as-is", () => {
    const result = resolveAlias("/absolute/path", tmpDir);
    expect(result).toBe("/absolute/path");
  });
});

describe("config: detectShadcn", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-config-shadcn-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("returns false when components/ui does not exist", () => {
    expect(detectShadcn(tmpDir)).toBe(false);
  });

  it("returns false when components/ui is empty", () => {
    fs.mkdirSync(path.join(tmpDir, "components/ui"), { recursive: true });
    expect(detectShadcn(tmpDir)).toBe(false);
  });

  it("returns true when components/ui has .tsx files", () => {
    fs.mkdirSync(path.join(tmpDir, "components/ui"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "components/ui/button.tsx"), "");
    expect(detectShadcn(tmpDir)).toBe(true);
  });

  it("returns false when components/ui has only non-tsx files", () => {
    fs.mkdirSync(path.join(tmpDir, "components/ui"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "components/ui/utils.ts"), "");
    expect(detectShadcn(tmpDir)).toBe(false);
  });
});
