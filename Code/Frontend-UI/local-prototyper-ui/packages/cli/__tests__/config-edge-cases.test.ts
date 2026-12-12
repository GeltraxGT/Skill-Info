import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { loadConfig, resolveAlias, detectShadcn } from "../src/config.js";
import { detectProject } from "../src/detect.js";
import { parseConfig, safeParseConfig } from "../src/config-schema.js";
import { isSafeTarget } from "../src/safe-path.js";

/**
 * Config loading edge cases — tests for unusual but valid configurations,
 * error paths, and boundary conditions not covered by config.test.ts.
 */

describe("config: edge cases", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-config-edge-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  // -----------------------------------------------------------------------
  // Empty and minimal configs
  // -----------------------------------------------------------------------

  it("loads empty prototyper.json (all defaults)", () => {
    fs.writeFileSync(path.join(tmpDir, "prototyper.json"), "{}");
    const config = loadConfig(tmpDir);
    expect(config).not.toBeNull();
    expect(config!.format).toBe("prototyper");
    // Should use defaults for CSS path
    expect(config!.cssPath).toBe(path.join(tmpDir, "app/globals.css"));
  });

  it("loads empty components.json (shadcn defaults)", () => {
    fs.writeFileSync(path.join(tmpDir, "components.json"), "{}");
    const config = loadConfig(tmpDir);
    expect(config).not.toBeNull();
    expect(config!.format).toBe("shadcn");
  });

  it("handles prototyper.json with only $schema field", () => {
    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      JSON.stringify({ $schema: "https://prototyper-ui.com/schema.json" }),
    );
    const config = loadConfig(tmpDir);
    expect(config).not.toBeNull();
    expect(config!.format).toBe("prototyper");
  });

  // -----------------------------------------------------------------------
  // Malformed JSON in various config files
  // -----------------------------------------------------------------------

  it("handles truncated JSON in prototyper.json", () => {
    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      '{"tailwind": {"css":',
    );
    // Should fall through to next config file
    const config = loadConfig(tmpDir);
    expect(config).toBeNull();
  });

  it("handles completely empty file as prototyper.json", () => {
    fs.writeFileSync(path.join(tmpDir, "prototyper.json"), "");
    const config = loadConfig(tmpDir);
    // Empty file is not valid JSON, falls through
    expect(config).toBeNull();
  });

  it("handles components.json with invalid JSON, falls to legacy", () => {
    fs.writeFileSync(path.join(tmpDir, "components.json"), "not json at all");
    fs.writeFileSync(
      path.join(tmpDir, ".prototyper-ui.json"),
      JSON.stringify({ css: "app/globals.css" }),
    );
    const config = loadConfig(tmpDir);
    expect(config!.format).toBe("legacy");
  });

  it("handles all three config files with invalid JSON syntax", () => {
    fs.writeFileSync(path.join(tmpDir, "prototyper.json"), "{{");
    fs.writeFileSync(path.join(tmpDir, "components.json"), "}}");
    fs.writeFileSync(path.join(tmpDir, ".prototyper-ui.json"), "{invalid");
    const config = loadConfig(tmpDir);
    expect(config).toBeNull();
  });

  // -----------------------------------------------------------------------
  // Path resolution edge cases
  // -----------------------------------------------------------------------

  it("resolves deeply nested CSS path", () => {
    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      JSON.stringify({
        tailwind: { css: "src/styles/deep/nested/globals.css" },
      }),
    );
    const config = loadConfig(tmpDir);
    expect(config!.cssPath).toBe(
      path.join(tmpDir, "src/styles/deep/nested/globals.css"),
    );
  });

  it("resolves aliased proto path with custom alias", () => {
    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      JSON.stringify({
        aliases: {
          proto: "@/ui/custom-proto",
          utils: "@/lib/utils",
          lib: "@/lib",
          hooks: "@/hooks",
        },
      }),
    );
    const config = loadConfig(tmpDir);
    expect(config!.protoDir).toContain("ui/custom-proto");
  });

  // -----------------------------------------------------------------------
  // shadcn detection edge cases
  // -----------------------------------------------------------------------

  it("detectShadcn handles src/components/ui path", () => {
    fs.mkdirSync(path.join(tmpDir, "src/components/ui"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "src/components/ui/button.tsx"), "");
    // detectShadcn looks at components/ui, not src/components/ui
    expect(detectShadcn(tmpDir)).toBe(false);
  });

  it("detectShadcn ignores directories inside components/ui", () => {
    fs.mkdirSync(path.join(tmpDir, "components/ui/subdir"), {
      recursive: true,
    });
    // Directory exists but no .tsx files directly in ui/
    expect(detectShadcn(tmpDir)).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// parseConfig schema validation edge cases
// ---------------------------------------------------------------------------

describe("config-schema: edge cases", () => {
  it("rejects non-object at top level", () => {
    expect(safeParseConfig(42)).toBeNull();
    expect(safeParseConfig(null)).toBeNull();
    expect(safeParseConfig(true)).toBeNull();
    expect(safeParseConfig([])).toBeNull();
  });

  it("rejects config with unknown fields (strict mode)", () => {
    const config = safeParseConfig({
      futureField: "whatever",
      nestedFuture: { a: 1 },
    });
    // .strict() rejects unknown keys to catch typos early
    expect(config).toBeNull();
  });

  it("compose provider must be 'anthropic' or 'openai'", () => {
    expect(() => parseConfig({ compose: { provider: "gemini" } })).toThrow();
  });

  it("compose catalog must be 'auto' or 'manual'", () => {
    expect(() => parseConfig({ compose: { catalog: "semi-auto" } })).toThrow();
  });

  it("accepts minimal compose section", () => {
    const config = parseConfig({ compose: {} });
    expect(config.compose).toBeDefined();
    expect(config.compose!.provider).toBe("anthropic");
    expect(config.compose!.endpoint).toBe("/api/compose");
    expect(config.compose!.catalog).toBe("auto");
  });

  it("maps deprecated streamUI input to compose output", () => {
    const config = parseConfig({ streamUI: {} });
    expect(config.compose).toBeDefined();
    expect(config.compose!.endpoint).toBe("/api/compose");
    expect(config.streamUI).toBeUndefined();
  });

  it("aliases can be partially overridden", () => {
    const config = parseConfig({
      aliases: { proto: "@/my-ui" },
    });
    expect(config.aliases.proto).toBe("@/my-ui");
    // Other aliases should still have defaults
    expect(config.aliases.utils).toBe("@/lib/utils");
  });

  it("ai.endpoints can be customized", () => {
    const config = parseConfig({
      ai: {
        endpoints: {
          docs: "https://custom.com/docs",
          llms: "https://custom.com/llms.txt",
        },
      },
    });
    expect(config.ai.endpoints.docs).toBe("https://custom.com/docs");
    expect(config.ai.endpoints.llms).toBe("https://custom.com/llms.txt");
  });
});

// ---------------------------------------------------------------------------
// resolveAlias edge cases
// ---------------------------------------------------------------------------

describe("resolveAlias: edge cases", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-alias-edge-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("handles @/ with trailing slash", () => {
    const result = resolveAlias("@/", tmpDir);
    expect(result).toBe(path.join(tmpDir, ""));
  });

  it("handles deeply nested @/ paths", () => {
    const result = resolveAlias("@/a/b/c/d/e", tmpDir);
    expect(result).toBe(path.join(tmpDir, "a/b/c/d/e"));
  });

  it("handles path without @/ prefix", () => {
    const result = resolveAlias("components/proto", tmpDir);
    expect(result).toBe(path.join(tmpDir, "components/proto"));
  });
});

// ---------------------------------------------------------------------------
// detectProject edge cases
// ---------------------------------------------------------------------------

describe("detectProject: edge cases", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-detect-edge-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("does NOT detect Tailwind v4 with single quotes (only double quotes supported)", () => {
    fs.mkdirSync(path.join(tmpDir, "app"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "app/globals.css"),
      "@import 'tailwindcss';\nbody {}",
    );
    const info = detectProject(tmpDir);
    // detectProject only checks for @import "tailwindcss" (double quotes)
    expect(info.hasTailwindV4).toBe(false);
  });

  it("returns false for Tailwind v3 style config", () => {
    fs.mkdirSync(path.join(tmpDir, "app"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "app/globals.css"),
      "@tailwind base;\n@tailwind components;\n@tailwind utilities;",
    );
    const info = detectProject(tmpDir);
    expect(info.hasTailwindV4).toBe(false);
  });

  it("handles globals.css with only whitespace", () => {
    fs.mkdirSync(path.join(tmpDir, "app"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "app/globals.css"), "   \n   \n");
    const info = detectProject(tmpDir);
    expect(info.cssPath).not.toBeNull();
    expect(info.hasTailwindV4).toBe(false);
    expect(info.hasTokens).toBe(false);
  });

  it("detects utils at src/lib/utils.ts but not lib/utils.ts when both exist", () => {
    // Create both
    fs.mkdirSync(path.join(tmpDir, "src/lib"), { recursive: true });
    fs.mkdirSync(path.join(tmpDir, "lib"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "src/lib/utils.ts"), "export {}");
    fs.writeFileSync(path.join(tmpDir, "lib/utils.ts"), "export {}");
    const info = detectProject(tmpDir);
    expect(info.hasUtils).toBe(true);
  });

  it("handles completely empty directory", () => {
    const info = detectProject(tmpDir);
    expect(info.cssPath).toBeNull();
    expect(info.hasTailwindV4).toBe(false);
    expect(info.hasTokens).toBe(false);
    expect(info.hasUtils).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// Safe path — component name validation
// ---------------------------------------------------------------------------

describe("safe-path: component name patterns", () => {
  const PROJECT = "/tmp/test-project";

  it("rejects absolute paths disguised as components", () => {
    expect(isSafeTarget("/etc/passwd", PROJECT)).toBe(false);
    expect(isSafeTarget("/tmp/evil.tsx", PROJECT)).toBe(false);
  });

  it("rejects null bytes in component paths", () => {
    expect(isSafeTarget("button\0.tsx", PROJECT)).toBe(false);
  });

  it("rejects directory traversal in component paths", () => {
    expect(isSafeTarget("../../../etc/passwd", PROJECT)).toBe(false);
    expect(isSafeTarget("ui/../../etc/shadow", PROJECT)).toBe(false);
  });

  it("accepts hyphenated component names", () => {
    expect(isSafeTarget("ui/alert-dialog.tsx", PROJECT)).toBe(true);
    expect(isSafeTarget("ui/checkbox-group.tsx", PROJECT)).toBe(true);
    expect(isSafeTarget("ui/number-field.tsx", PROJECT)).toBe(true);
  });

  it("accepts nested component paths", () => {
    expect(isSafeTarget("components/proto/button.tsx", PROJECT)).toBe(true);
    expect(isSafeTarget("src/components/proto/dialog.tsx", PROJECT)).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// Config loading with proto/ path resolution
// ---------------------------------------------------------------------------

describe("config: proto/ path resolution", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-proto-path-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("prototyper.json resolves proto dir to components/proto by default", () => {
    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      JSON.stringify({
        aliases: { proto: "@/components/proto" },
      }),
    );
    const config = loadConfig(tmpDir);
    expect(config!.protoDir).toBe(path.join(tmpDir, "components/proto"));
  });

  it("prototyper.json with src/ resolves proto to src/components/proto", () => {
    fs.mkdirSync(path.join(tmpDir, "src"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      JSON.stringify({
        aliases: { proto: "@/components/proto" },
      }),
    );
    const config = loadConfig(tmpDir);
    expect(config!.protoDir).toBe(path.join(tmpDir, "src/components/proto"));
  });

  it("components.json derives proto dir from ui alias", () => {
    fs.writeFileSync(
      path.join(tmpDir, "components.json"),
      JSON.stringify({
        aliases: {
          ui: "@/components/ui",
          utils: "@/lib/utils",
        },
      }),
    );
    const config = loadConfig(tmpDir);
    // Proto dir is sibling of ui dir
    expect(config!.protoDir).toContain("components/proto");
  });

  it("legacy config resolves proto dir from componentsDir", () => {
    fs.writeFileSync(
      path.join(tmpDir, ".prototyper-ui.json"),
      JSON.stringify({
        css: "app/globals.css",
        componentsDir: "my-components",
      }),
    );
    const config = loadConfig(tmpDir);
    expect(config!.protoDir).toBeDefined();
  });
});
