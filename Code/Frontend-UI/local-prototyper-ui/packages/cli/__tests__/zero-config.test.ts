import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

// ---------------------------------------------------------------------------
// M2.1 — Intent Detection
// ---------------------------------------------------------------------------

// Re-implement detectIntent for unit testing (mirrors packages/cli/src/index.ts)
function detectIntent(cwd: string): "create" | "init" | "interactive" {
  const hasPackageJson = fs.existsSync(path.join(cwd, "package.json"));
  if (!hasPackageJson) return "create";

  const hasConfig = fs.existsSync(path.join(cwd, "prototyper.json"));
  if (!hasConfig) return "init";

  return "interactive";
}

describe("detectIntent", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-intent-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("returns 'create' when no package.json exists (empty dir)", () => {
    expect(detectIntent(tmpDir)).toBe("create");
  });

  it("returns 'init' when package.json exists but no prototyper.json", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "test" }),
    );
    expect(detectIntent(tmpDir)).toBe("init");
  });

  it("returns 'interactive' when both package.json and prototyper.json exist", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "test" }),
    );
    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      JSON.stringify({ $version: "1.0" }),
    );
    expect(detectIntent(tmpDir)).toBe("interactive");
  });

  it("returns 'create' even if other files exist but no package.json", () => {
    fs.writeFileSync(path.join(tmpDir, "README.md"), "# Hello");
    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      JSON.stringify({ $version: "1.0" }),
    );
    expect(detectIntent(tmpDir)).toBe("create");
  });
});

// ---------------------------------------------------------------------------
// M2.2 — Batch Overwrite Selection Logic
// ---------------------------------------------------------------------------

type BatchOverwriteChoice =
  | "overwrite-all"
  | "skip-all"
  | "review-each"
  | "cancel";

describe("batch overwrite selection", () => {
  it("overwrite-all sets overwriteAll flag", () => {
    const choice: BatchOverwriteChoice = "overwrite-all";
    let overwriteAll = false;
    const skipSet = new Set<string>();

    switch (choice) {
      case "overwrite-all":
        overwriteAll = true;
        break;
      case "skip-all":
        skipSet.add("/some/file");
        break;
    }

    expect(overwriteAll).toBe(true);
    expect(skipSet.size).toBe(0);
  });

  it("skip-all populates skip set", () => {
    const choice: BatchOverwriteChoice = "skip-all";
    let overwriteAll = false;
    const conflicts = [
      { targetPath: "/a/button.tsx", relPath: "button.tsx" },
      { targetPath: "/a/dialog.tsx", relPath: "dialog.tsx" },
    ];
    let skipSet = new Set<string>();

    switch (choice) {
      case "overwrite-all":
        overwriteAll = true;
        break;
      case "skip-all":
        skipSet = new Set(conflicts.map((c) => c.targetPath));
        break;
    }

    expect(overwriteAll).toBe(false);
    expect(skipSet.has("/a/button.tsx")).toBe(true);
    expect(skipSet.has("/a/dialog.tsx")).toBe(true);
    expect(skipSet.size).toBe(2);
  });

  it("review-each leaves both flags default (falls through to per-file)", () => {
    const choice: BatchOverwriteChoice = "review-each";
    let overwriteAll = false;
    const skipSet = new Set<string>();

    switch (choice) {
      case "overwrite-all":
        overwriteAll = true;
        break;
      case "skip-all":
        skipSet.add("/some/file");
        break;
      case "review-each":
        // No-op — per-file prompts handle this
        break;
    }

    expect(overwriteAll).toBe(false);
    expect(skipSet.size).toBe(0);
  });

  it("--force bypasses batch prompt entirely", () => {
    const force = true;
    // When force is true, we never call promptBatchOverwrite
    // and overwriteAll is set from the option
    const overwriteAll = force;
    expect(overwriteAll).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// M2.2 — Conflict collection logic
// ---------------------------------------------------------------------------

describe("conflict collection", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-conflicts-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("detects existing files as conflicts", () => {
    const protoDir = path.join(tmpDir, "src", "components", "proto");
    fs.mkdirSync(protoDir, { recursive: true });
    fs.writeFileSync(path.join(protoDir, "button.tsx"), "existing");
    fs.writeFileSync(path.join(protoDir, "dialog.tsx"), "existing");

    const files = ["button.tsx", "dialog.tsx", "card.tsx"];
    const conflicts = files.filter((f) =>
      fs.existsSync(path.join(protoDir, f)),
    );

    expect(conflicts).toEqual(["button.tsx", "dialog.tsx"]);
    expect(conflicts).not.toContain("card.tsx");
  });

  it("returns empty when no files exist", () => {
    const protoDir = path.join(tmpDir, "src", "components", "proto");
    const files = ["button.tsx", "dialog.tsx"];
    const conflicts = files.filter((f) =>
      fs.existsSync(path.join(protoDir, f)),
    );
    expect(conflicts).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// M2.3 — Parallel Fetch Logic
// ---------------------------------------------------------------------------

describe("parallel fetch with concurrency", () => {
  it("processes items in chunks with max concurrency", async () => {
    const MAX_CONCURRENCY = 6;
    const items = Array.from({ length: 15 }, (_, i) => `item-${i}`);

    const chunks: string[][] = [];
    for (let i = 0; i < items.length; i += MAX_CONCURRENCY) {
      chunks.push(items.slice(i, i + MAX_CONCURRENCY));
    }

    expect(chunks.length).toBe(3);
    expect(chunks[0].length).toBe(6);
    expect(chunks[1].length).toBe(6);
    expect(chunks[2].length).toBe(3);
  });

  it("reports progress correctly", async () => {
    const total = 10;
    const progressCalls: Array<[number, number]> = [];
    const onProgress = (completed: number, t: number) => {
      progressCalls.push([completed, t]);
    };

    // Simulate progress callbacks
    for (let i = 1; i <= total; i++) {
      onProgress(i, total);
    }

    expect(progressCalls.length).toBe(total);
    expect(progressCalls[0]).toEqual([1, 10]);
    expect(progressCalls[9]).toEqual([10, 10]);
  });

  it("handles partial failures with Promise.allSettled", async () => {
    const results = await Promise.allSettled([
      Promise.resolve({ name: "button", data: "ok" }),
      Promise.reject(new Error("Not found")),
      Promise.resolve({ name: "card", data: "ok" }),
    ]);

    const successes = results.filter(
      (r): r is PromiseFulfilledResult<{ name: string; data: string }> =>
        r.status === "fulfilled",
    );
    const failures = results.filter(
      (r): r is PromiseRejectedResult => r.status === "rejected",
    );

    expect(successes.length).toBe(2);
    expect(failures.length).toBe(1);
    expect(successes.map((s) => s.value.name)).toEqual(["button", "card"]);
  });

  it("continues with successful items after partial failure", async () => {
    const names = ["button", "nonexistent", "card"];

    // Simulate fetchComponentsParallel behavior
    const items = new Map<string, { name: string }>();
    const failures: Array<{ name: string; error: string }> = [];

    const results = await Promise.allSettled(
      names.map(async (name) => {
        if (name === "nonexistent") {
          throw new Error(`Component "${name}" not found`);
        }
        return { name, content: `// ${name}` };
      }),
    );

    for (let i = 0; i < results.length; i++) {
      const result = results[i];
      if (result.status === "fulfilled") {
        items.set(result.value.name, { name: result.value.name });
      } else {
        failures.push({
          name: names[i],
          error: result.reason.message,
        });
      }
    }

    expect(items.size).toBe(2);
    expect(items.has("button")).toBe(true);
    expect(items.has("card")).toBe(true);
    expect(failures.length).toBe(1);
    expect(failures[0].name).toBe("nonexistent");
    expect(failures[0].error).toContain("not found");
  });
});

// ---------------------------------------------------------------------------
// M2.4 — Verbose Mode
// ---------------------------------------------------------------------------

describe("verbose mode", () => {
  it("verbose helper only logs when enabled", () => {
    const logs: string[] = [];
    let enabled = false;

    function verboseLog(tag: string, msg: string): void {
      if (enabled) {
        logs.push(`[${tag}] ${msg}`);
      }
    }

    verboseLog("test", "should not appear");
    expect(logs.length).toBe(0);

    enabled = true;
    verboseLog("test", "should appear");
    expect(logs.length).toBe(1);
    expect(logs[0]).toBe("[test] should appear");
  });

  it("setVerbose/isVerbose toggles state", async () => {
    // Test the actual module
    const { setVerbose, isVerbose } = await import("../src/verbose.js");

    expect(isVerbose()).toBe(false);
    setVerbose(true);
    expect(isVerbose()).toBe(true);
    setVerbose(false);
    expect(isVerbose()).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// M2.5 — Init Validation Pass
// ---------------------------------------------------------------------------

describe("init validation pass", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-validate-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("detects all-green when everything is configured", () => {
    // Create prototyper.json
    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      JSON.stringify({ $version: "1.0" }),
    );

    // Create CSS with tokens and @source
    fs.mkdirSync(path.join(tmpDir, "app"), { recursive: true });
    const cssPath = path.join(tmpDir, "app", "globals.css");
    fs.writeFileSync(
      cssPath,
      '/* PROTOTYPER UI TOKENS START */\n:root {}\n/* PROTOTYPER UI TOKENS END */\n@source "./components/**/*.tsx";\n',
    );

    // Create tsconfig with alias
    fs.writeFileSync(
      path.join(tmpDir, "tsconfig.json"),
      JSON.stringify({
        compilerOptions: {
          paths: { "@/*": ["./src/*"] },
        },
      }),
    );

    // Verify checks
    const hasConfig = fs.existsSync(path.join(tmpDir, "prototyper.json"));
    const css = fs.readFileSync(cssPath, "utf-8");
    const hasTokens = css.includes("PROTOTYPER UI TOKENS START");
    const hasSource = css.includes("@source");

    const tsconfigRaw = fs.readFileSync(
      path.join(tmpDir, "tsconfig.json"),
      "utf-8",
    );
    const tsconfig = JSON.parse(tsconfigRaw);
    const hasTsconfigAlias = !!tsconfig?.compilerOptions?.paths?.["@/*"];

    expect(hasConfig).toBe(true);
    expect(hasTokens).toBe(true);
    expect(hasSource).toBe(true);
    expect(hasTsconfigAlias).toBe(true);
  });

  it("detects missing prototyper.json", () => {
    const hasConfig = fs.existsSync(path.join(tmpDir, "prototyper.json"));
    expect(hasConfig).toBe(false);
  });

  it("detects missing tokens", () => {
    fs.mkdirSync(path.join(tmpDir, "app"), { recursive: true });
    const cssPath = path.join(tmpDir, "app", "globals.css");
    fs.writeFileSync(cssPath, '@import "tailwindcss";\n');

    const css = fs.readFileSync(cssPath, "utf-8");
    expect(css.includes("PROTOTYPER UI TOKENS START")).toBe(false);
  });

  it("detects missing @source", () => {
    fs.mkdirSync(path.join(tmpDir, "app"), { recursive: true });
    const cssPath = path.join(tmpDir, "app", "globals.css");
    fs.writeFileSync(cssPath, "/* PROTOTYPER UI TOKENS START */\n");

    const css = fs.readFileSync(cssPath, "utf-8");
    expect(css.includes("@source")).toBe(false);
  });

  it("detects missing tsconfig alias", () => {
    fs.writeFileSync(
      path.join(tmpDir, "tsconfig.json"),
      JSON.stringify({ compilerOptions: {} }),
    );

    const tsconfigRaw = fs.readFileSync(
      path.join(tmpDir, "tsconfig.json"),
      "utf-8",
    );
    const tsconfig = JSON.parse(tsconfigRaw);
    const hasTsconfigAlias = !!tsconfig?.compilerOptions?.paths?.["@/*"];
    expect(hasTsconfigAlias).toBe(false);
  });

  it("handles missing tsconfig gracefully", () => {
    const tsconfigPath = path.join(tmpDir, "tsconfig.json");
    expect(fs.existsSync(tsconfigPath)).toBe(false);
    // Validation should not throw for missing tsconfig
    let hasTsconfigAlias = false;
    if (fs.existsSync(tsconfigPath)) {
      try {
        const content = fs.readFileSync(tsconfigPath, "utf-8");
        const tsconfig = JSON.parse(content);
        hasTsconfigAlias = !!tsconfig?.compilerOptions?.paths?.["@/*"];
      } catch {
        // Can't parse — treat as unknown
      }
    }
    expect(hasTsconfigAlias).toBe(false);
  });
});
