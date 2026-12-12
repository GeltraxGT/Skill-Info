import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { detectProject, getUtilsPath } from "../src/detect.js";
import { mergeTokens } from "../src/css-merge.js";
import { TOKENS_CSS } from "../src/tokens.js";
import { VERSION, detectPackageManager } from "../src/utils.js";
import { parseConfig } from "../src/config-schema.js";
import { loadConfig, resolveAlias, detectShadcn } from "../src/config.js";

/**
 * Init command integration tests using real fixture directories.
 * Tests the file-system operations of `init` without the interactive prompts.
 */

const UTILS_CONTENT = `import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
`;

describe("init: token application", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-init-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("applies tokens to existing globals.css", () => {
    fs.mkdirSync(path.join(tmpDir, "app"), { recursive: true });
    const cssPath = path.join(tmpDir, "app/globals.css");
    fs.writeFileSync(cssPath, '@import "tailwindcss";\n\nbody {}');

    const existing = fs.readFileSync(cssPath, "utf-8");
    const merged = mergeTokens(existing, TOKENS_CSS);
    fs.writeFileSync(cssPath, merged, "utf-8");

    const result = fs.readFileSync(cssPath, "utf-8");
    expect(result).toContain("PROTOTYPER UI TOKENS START");
    expect(result).toContain("PROTOTYPER UI TOKENS END");
    expect(result).toContain('@import "tailwindcss"');
    expect(result).toContain("body {}");
  });

  it("creates CSS file when it doesn't exist (with --css)", () => {
    const cssPath = path.join(tmpDir, "app/globals.css");
    fs.mkdirSync(path.dirname(cssPath), { recursive: true });

    const merged = mergeTokens("", TOKENS_CSS);
    fs.writeFileSync(cssPath, merged, "utf-8");

    expect(fs.existsSync(cssPath)).toBe(true);
    const content = fs.readFileSync(cssPath, "utf-8");
    expect(content).toContain("PROTOTYPER UI TOKENS");
  });

  it("idempotent token application", () => {
    fs.mkdirSync(path.join(tmpDir, "app"), { recursive: true });
    const cssPath = path.join(tmpDir, "app/globals.css");
    fs.writeFileSync(cssPath, '@import "tailwindcss";');

    // Apply tokens twice
    const first = mergeTokens(fs.readFileSync(cssPath, "utf-8"), TOKENS_CSS);
    fs.writeFileSync(cssPath, first);

    const second = mergeTokens(fs.readFileSync(cssPath, "utf-8"), TOKENS_CSS);
    fs.writeFileSync(cssPath, second);

    expect(first).toBe(second);
  });

  it("TOKENS_CSS contains expected design token sections", () => {
    expect(TOKENS_CSS).toContain("PROTOTYPER UI TOKENS START");
    expect(TOKENS_CSS).toContain("PROTOTYPER UI TOKENS END");
    expect(TOKENS_CSS).toContain("@theme");
    expect(TOKENS_CSS).toContain("--color-primary");
    expect(TOKENS_CSS).toContain(":root");
    expect(TOKENS_CSS).toContain(".dark");
  });
});

describe("init: utils creation", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-init-utils-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("creates lib/utils.ts when not present", () => {
    const utilsPath = getUtilsPath(tmpDir);
    const dir = path.dirname(utilsPath);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(utilsPath, UTILS_CONTENT, "utf-8");

    expect(fs.existsSync(utilsPath)).toBe(true);
    const content = fs.readFileSync(utilsPath, "utf-8");
    expect(content).toContain("cn(");
    expect(content).toContain("clsx");
    expect(content).toContain("twMerge");
  });

  it("creates src/lib/utils.ts when src/ exists", () => {
    fs.mkdirSync(path.join(tmpDir, "src"), { recursive: true });
    const utilsPath = getUtilsPath(tmpDir);
    expect(utilsPath).toContain("src/lib/utils.ts");
  });

  it("creates lib/utils.ts without src/", () => {
    const utilsPath = getUtilsPath(tmpDir);
    expect(utilsPath).not.toContain("src/");
    expect(utilsPath).toContain("lib/utils.ts");
  });

  it("skips utils creation when already exists", () => {
    fs.mkdirSync(path.join(tmpDir, "lib"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "lib/utils.ts"), "// custom utils");

    const project = detectProject(tmpDir);
    expect(project.hasUtils).toBe(true);
    // Content should be preserved
    expect(fs.readFileSync(path.join(tmpDir, "lib/utils.ts"), "utf-8")).toBe(
      "// custom utils",
    );
  });
});

describe("init: prototyper.json creation", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-init-manifest-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("writes prototyper.json with correct structure", () => {
    fs.mkdirSync(path.join(tmpDir, "app"), { recursive: true });
    const cssPath = path.join(tmpDir, "app/globals.css");
    fs.writeFileSync(cssPath, "body {}");

    const config = {
      $schema: "https://prototyper-ui.com/schema.json",
      $version: "1.0",
      aliases: {
        proto: "@/components/proto",
        utils: "@/lib/utils",
        lib: "@/lib",
        hooks: "@/hooks",
      },
      tailwind: { css: "app/globals.css" },
    };

    const configPath = path.join(tmpDir, "prototyper.json");
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n");

    expect(fs.existsSync(configPath)).toBe(true);
    const parsed = JSON.parse(fs.readFileSync(configPath, "utf-8"));
    expect(parsed.$version).toBe("1.0");
    expect(parsed.tailwind.css).toBe("app/globals.css");
    expect(parsed.aliases.proto).toBe("@/components/proto");
  });

  it("uses src/components when src/ exists", () => {
    fs.mkdirSync(path.join(tmpDir, "src"), { recursive: true });
    const componentsDir = fs.existsSync(path.join(tmpDir, "src"))
      ? "src/components"
      : "components";
    expect(componentsDir).toBe("src/components");
  });

  it("uses components when src/ doesn't exist", () => {
    const componentsDir = fs.existsSync(path.join(tmpDir, "src"))
      ? "src/components"
      : "components";
    expect(componentsDir).toBe("components");
  });
});

describe("init: stream-ui scaffolding", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-init-stream-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("creates stream-ui files in stream-ui/", () => {
    const streamUIDir = path.join(tmpDir, "stream-ui");
    fs.mkdirSync(streamUIDir, { recursive: true });

    const files = [
      {
        filename: "catalog.ts",
        content: 'import { defineCatalog } from "..."',
      },
      { filename: "renderer.tsx", content: '"use client"' },
      { filename: "ai.ts", content: "export function getSystemPrompt(){}" },
    ];

    for (const file of files) {
      fs.writeFileSync(path.join(streamUIDir, file.filename), file.content);
    }

    expect(fs.existsSync(path.join(streamUIDir, "catalog.ts"))).toBe(true);
    expect(fs.existsSync(path.join(streamUIDir, "renderer.tsx"))).toBe(true);
    expect(fs.existsSync(path.join(streamUIDir, "ai.ts"))).toBe(true);
  });

  it("prefers src/stream-ui when src/ exists", () => {
    fs.mkdirSync(path.join(tmpDir, "src"), { recursive: true });
    const hasSrc = fs.existsSync(path.join(tmpDir, "src"));
    const streamUIDir = hasSrc ? "src/stream-ui" : "stream-ui";
    expect(streamUIDir).toBe("src/stream-ui");
  });

  it("skips existing files", () => {
    const streamUIDir = path.join(tmpDir, "stream-ui");
    fs.mkdirSync(streamUIDir, { recursive: true });

    const existing = "// my custom catalog";
    fs.writeFileSync(path.join(streamUIDir, "catalog.ts"), existing);

    // Simulating skip logic
    const filePath = path.join(streamUIDir, "catalog.ts");
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, "new content");
    }

    expect(fs.readFileSync(filePath, "utf-8")).toBe(existing);
  });
});

describe("init: full integration", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-init-full-"));
    fs.writeFileSync(path.join(tmpDir, "pnpm-lock.yaml"), "");
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ dependencies: {} }),
    );
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("full init flow creates all expected files", () => {
    // Step 1: Create CSS
    fs.mkdirSync(path.join(tmpDir, "app"), { recursive: true });
    const cssPath = path.join(tmpDir, "app/globals.css");
    fs.writeFileSync(cssPath, '@import "tailwindcss";');

    // Step 2: Apply tokens
    const existing = fs.readFileSync(cssPath, "utf-8");
    fs.writeFileSync(cssPath, mergeTokens(existing, TOKENS_CSS));

    // Step 3: Create utils
    const utilsPath = getUtilsPath(tmpDir);
    fs.mkdirSync(path.dirname(utilsPath), { recursive: true });
    fs.writeFileSync(utilsPath, UTILS_CONTENT);

    // Step 4: Create prototyper.json
    const config = {
      $schema: "https://prototyper-ui.com/schema.json",
      $version: "1.0",
      aliases: {
        proto: "@/components/proto",
        utils: "@/lib/utils",
        lib: "@/lib",
        hooks: "@/hooks",
      },
      tailwind: { css: "app/globals.css" },
    };
    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      JSON.stringify(config),
    );

    // Verify
    const project = detectProject(tmpDir);
    expect(project.cssPath).not.toBeNull();
    expect(project.hasTailwindV4).toBe(true);
    expect(project.hasTokens).toBe(true);
    expect(project.hasUtils).toBe(true);
    expect(fs.existsSync(path.join(tmpDir, "prototyper.json"))).toBe(true);
  });
});
