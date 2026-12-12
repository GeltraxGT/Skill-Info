import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { dryRunAdd, dryRunUpdate, type DryRunResult } from "../src/dry-run.js";
import { formatDryRun, formatDryRunJson } from "../src/dry-run-formatter.js";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Create a minimal prototyper.json so loadConfig succeeds */
function writeConfig(tmpDir: string) {
  fs.writeFileSync(
    path.join(tmpDir, "prototyper.json"),
    JSON.stringify({
      aliases: {
        proto: "@/components/proto",
        utils: "@/lib/utils",
        lib: "@/lib",
        hooks: "@/hooks",
      },
      tailwind: { css: "app/globals.css" },
    }),
  );
  // Ensure the src dir exists so @/ resolves to src/
  fs.mkdirSync(path.join(tmpDir, "src", "components", "proto"), {
    recursive: true,
  });
  fs.mkdirSync(path.join(tmpDir, "src", "lib"), { recursive: true });
}

/** Build a mock registry item */
function mockItem(
  name: string,
  opts: {
    content?: string;
    type?: string;
    deps?: string[];
    devDeps?: string[];
    registryDeps?: string[];
    catalog?: boolean;
  } = {},
) {
  return {
    name,
    type: opts.type ?? "registry:ui",
    description: `The ${name} component`,
    dependencies: opts.deps ?? [],
    devDependencies: opts.devDeps ?? [],
    registryDependencies: opts.registryDeps ?? [],
    files: [
      {
        path: `registry/ui/${name}.tsx`,
        type: opts.type ?? "registry:ui",
        content:
          opts.content ??
          `"use client";\nexport function ${name[0].toUpperCase() + name.slice(1)}() { return null; }\n`,
      },
    ],
    ...(opts.catalog
      ? {
          catalog: {
            props: {},
            events: [],
            slots: [],
            example: {},
          },
        }
      : {}),
  };
}

// ---------------------------------------------------------------------------
// dryRunAdd
// ---------------------------------------------------------------------------

describe("dryRunAdd", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-dry-run-add-"));
    writeConfig(tmpDir);
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("collects files with create action for new components", () => {
    const resolved = new Map([["button", mockItem("button")]]);
    const result = dryRunAdd({ cwd: tmpDir, resolved });

    expect(result.files).toHaveLength(1);
    expect(result.files[0].action).toBe("create");
    expect(result.files[0].path).toContain("button.tsx");
    expect(result.files[0].content).toContain("Button");
  });

  it("detects overwrite when file already exists with different content", () => {
    // Write an existing file
    const protoDir = path.join(tmpDir, "src", "components", "proto");
    fs.writeFileSync(
      path.join(protoDir, "button.tsx"),
      '"use client";\nexport function Button() { return <button />; }\n',
    );

    const resolved = new Map([
      [
        "button",
        mockItem("button", {
          content:
            '"use client";\nexport function Button({ children }) { return <button>{children}</button>; }\n',
        }),
      ],
    ]);
    const result = dryRunAdd({ cwd: tmpDir, resolved });

    expect(result.files).toHaveLength(1);
    expect(result.files[0].action).toBe("overwrite");
    expect(result.files[0].existingContent).toContain("Button");
  });

  it("detects skip when file already exists with identical content", () => {
    const content =
      '"use client";\nexport function Button() { return null; }\n';

    const protoDir = path.join(tmpDir, "src", "components", "proto");
    fs.writeFileSync(path.join(protoDir, "button.tsx"), content);

    const resolved = new Map([["button", mockItem("button", { content })]]);
    const result = dryRunAdd({ cwd: tmpDir, resolved });

    expect(result.files).toHaveLength(1);
    expect(result.files[0].action).toBe("skip");
  });

  it("collects dependencies from all resolved items", () => {
    const resolved = new Map([
      [
        "button",
        mockItem("button", {
          deps: ["@base-ui/react", "class-variance-authority"],
        }),
      ],
      ["input", mockItem("input", { deps: ["@base-ui/react", "clsx"] })],
    ]);
    const result = dryRunAdd({ cwd: tmpDir, resolved });

    expect(result.dependencies).toEqual(
      ["@base-ui/react", "class-variance-authority", "clsx"].sort(),
    );
  });

  it("collects dev dependencies", () => {
    const resolved = new Map([
      ["button", mockItem("button", { devDeps: ["@types/react"] })],
    ]);
    const result = dryRunAdd({ cwd: tmpDir, resolved });

    expect(result.devDependencies).toEqual(["@types/react"]);
  });

  it("collects catalog entries", () => {
    const resolved = new Map([
      ["button", mockItem("button", { catalog: true })],
      ["input", mockItem("input", { catalog: false })],
    ]);
    const result = dryRunAdd({ cwd: tmpDir, resolved });

    expect(result.catalogEntries).toHaveLength(1);
    expect(result.catalogEntries[0].name).toBe("button");
    expect(result.catalogEntries[0].description).toBe("The button component");
  });

  it("computes summary counts correctly", () => {
    const content1 =
      '"use client";\nexport function Button() { return null; }\n';
    const content2 =
      '"use client";\nexport function Input() { return null; }\n';

    // button exists with same content (skip), input exists with different content (overwrite)
    const protoDir = path.join(tmpDir, "src", "components", "proto");
    fs.writeFileSync(path.join(protoDir, "button.tsx"), content1);
    fs.writeFileSync(
      path.join(protoDir, "input.tsx"),
      '"use client";\nexport function Input() { return <input />; }\n',
    );

    const resolved = new Map([
      ["button", mockItem("button", { content: content1 })],
      ["input", mockItem("input", { content: content2, deps: ["clsx"] })],
      ["dialog", mockItem("dialog")], // new (create)
    ]);
    const result = dryRunAdd({ cwd: tmpDir, resolved });

    expect(result.summary.filesCount).toBe(3);
    expect(result.summary.createCount).toBe(1);
    expect(result.summary.overwriteCount).toBe(1);
    expect(result.summary.skipCount).toBe(1);
    expect(result.summary.depsCount).toBe(1);
    expect(result.summary.hasConflicts).toBe(true);
  });

  it("returns hasConflicts false when no overwrites", () => {
    const resolved = new Map([["button", mockItem("button")]]);
    const result = dryRunAdd({ cwd: tmpDir, resolved });

    expect(result.summary.hasConflicts).toBe(false);
  });

  it("handles empty resolved map", () => {
    const resolved = new Map();
    const result = dryRunAdd({ cwd: tmpDir, resolved });

    expect(result.files).toHaveLength(0);
    expect(result.dependencies).toEqual([]);
    expect(result.summary.filesCount).toBe(0);
  });

  it("does not write any files to disk", () => {
    const protoDir = path.join(tmpDir, "src", "components", "proto");
    const filesBefore = fs.readdirSync(protoDir);

    const resolved = new Map([
      ["button", mockItem("button")],
      ["input", mockItem("input")],
    ]);
    dryRunAdd({ cwd: tmpDir, resolved });

    const filesAfter = fs.readdirSync(protoDir);
    expect(filesAfter).toEqual(filesBefore);
  });
});

// ---------------------------------------------------------------------------
// dryRunUpdate
// ---------------------------------------------------------------------------

describe("dryRunUpdate", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-dry-run-update-"));
    writeConfig(tmpDir);
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("shows overwrite for changed components", async () => {
    const protoDir = path.join(tmpDir, "src", "components", "proto");
    fs.writeFileSync(
      path.join(protoDir, "button.tsx"),
      '"use client";\nexport function Button() {}\n',
    );

    const result = await dryRunUpdate({
      cwd: tmpDir,
      fetchComponent: async () => ({
        name: "button",
        type: "registry:ui",
        files: [
          {
            path: "registry/ui/button.tsx",
            type: "registry:ui",
            content: '"use client";\nexport function Button({ children }) {}\n',
          },
        ],
      }),
    });

    expect(result.files).toHaveLength(1);
    expect(result.files[0].action).toBe("overwrite");
    expect(result.files[0].existingContent).toContain("Button()");
    expect(result.files[0].content).toContain("children");
  });

  it("shows skip for identical components", async () => {
    const content = '"use client";\nexport function Button() {}\n';
    const protoDir = path.join(tmpDir, "src", "components", "proto");
    fs.writeFileSync(path.join(protoDir, "button.tsx"), content);

    const result = await dryRunUpdate({
      cwd: tmpDir,
      fetchComponent: async () => ({
        name: "button",
        type: "registry:ui",
        files: [
          {
            path: "registry/ui/button.tsx",
            type: "registry:ui",
            content,
          },
        ],
      }),
    });

    expect(result.files).toHaveLength(1);
    expect(result.files[0].action).toBe("skip");
  });

  it("handles missing components directory", async () => {
    // Delete the proto dir so there are no installed components
    fs.rmSync(path.join(tmpDir, "src", "components", "proto"), {
      recursive: true,
    });

    const result = await dryRunUpdate({
      cwd: tmpDir,
      fetchComponent: async () => {
        throw new Error("should not be called");
      },
    });

    expect(result.files).toHaveLength(0);
    expect(result.summary.filesCount).toBe(0);
  });

  it("skips components that fail to fetch", async () => {
    const protoDir = path.join(tmpDir, "src", "components", "proto");
    fs.writeFileSync(
      path.join(protoDir, "button.tsx"),
      '"use client";\nexport function Button() {}\n',
    );

    const result = await dryRunUpdate({
      cwd: tmpDir,
      fetchComponent: async () => {
        throw new Error("404 Not Found");
      },
    });

    // Component that fails to fetch should be silently skipped
    expect(result.files).toHaveLength(0);
  });

  it("does not write any files to disk", async () => {
    const protoDir = path.join(tmpDir, "src", "components", "proto");
    const localContent = '"use client";\nexport function Button() {}\n';
    fs.writeFileSync(path.join(protoDir, "button.tsx"), localContent);

    await dryRunUpdate({
      cwd: tmpDir,
      fetchComponent: async () => ({
        name: "button",
        type: "registry:ui",
        files: [
          {
            path: "registry/ui/button.tsx",
            type: "registry:ui",
            content: '"use client";\nexport function Button({ children }) {}\n',
          },
        ],
      }),
    });

    // File should still have original content
    const content = fs.readFileSync(path.join(protoDir, "button.tsx"), "utf-8");
    expect(content).toBe(localContent);
  });
});

// ---------------------------------------------------------------------------
// formatDryRun
// ---------------------------------------------------------------------------

describe("formatDryRun", () => {
  function makeResult(overrides: Partial<DryRunResult> = {}): DryRunResult {
    return {
      files: [],
      dependencies: [],
      devDependencies: [],
      css: null,
      envVars: null,
      catalogEntries: [],
      summary: {
        filesCount: 0,
        createCount: 0,
        overwriteCount: 0,
        skipCount: 0,
        depsCount: 0,
        devDepsCount: 0,
        hasConflicts: false,
      },
      ...overrides,
    };
  }

  it("produces output with summary header", () => {
    const result = makeResult();
    const lines = formatDryRun(result);
    const text = lines.join("\n");

    expect(text).toContain("Dry-run summary");
    expect(text).toContain("No files were written");
  });

  it("shows file list with glyphs", () => {
    const result = makeResult({
      files: [
        {
          path: "src/components/proto/button.tsx",
          action: "create",
          content: "...",
          type: "registry:ui",
        },
        {
          path: "src/components/proto/input.tsx",
          action: "overwrite",
          content: "...",
          existingContent: "old",
          type: "registry:ui",
        },
        {
          path: "src/components/proto/label.tsx",
          action: "skip",
          content: "...",
          existingContent: "...",
          type: "registry:ui",
        },
      ],
      summary: {
        filesCount: 3,
        createCount: 1,
        overwriteCount: 1,
        skipCount: 1,
        depsCount: 0,
        devDepsCount: 0,
        hasConflicts: true,
      },
    });

    const lines = formatDryRun(result);
    const text = lines.join("\n");

    expect(text).toContain("button.tsx");
    expect(text).toContain("input.tsx");
    expect(text).toContain("label.tsx");
    expect(text).toContain("create");
    expect(text).toContain("overwrite");
    expect(text).toContain("skip");
  });

  it("shows dependencies section", () => {
    const result = makeResult({
      dependencies: ["@base-ui/react", "clsx"],
      summary: {
        filesCount: 0,
        createCount: 0,
        overwriteCount: 0,
        skipCount: 0,
        depsCount: 2,
        devDepsCount: 0,
        hasConflicts: false,
      },
    });

    const lines = formatDryRun(result);
    const text = lines.join("\n");

    expect(text).toContain("Dependencies");
    expect(text).toContain("@base-ui/react");
    expect(text).toContain("clsx");
  });

  it("shows conflict warning when hasConflicts is true", () => {
    const result = makeResult({
      files: [
        {
          path: "button.tsx",
          action: "overwrite",
          content: "new",
          existingContent: "old",
          type: "registry:ui",
        },
      ],
      summary: {
        filesCount: 1,
        createCount: 0,
        overwriteCount: 1,
        skipCount: 0,
        depsCount: 0,
        devDepsCount: 0,
        hasConflicts: true,
      },
    });

    const lines = formatDryRun(result);
    const text = lines.join("\n");

    expect(text).toContain("would be overwritten");
  });

  it("does not show conflict warning when no conflicts", () => {
    const result = makeResult();
    const lines = formatDryRun(result);
    const text = lines.join("\n");

    expect(text).not.toContain("would be overwritten");
  });
});

// ---------------------------------------------------------------------------
// formatDryRunJson
// ---------------------------------------------------------------------------

describe("formatDryRunJson", () => {
  it("outputs valid JSON", () => {
    const result: DryRunResult = {
      files: [
        {
          path: "src/components/proto/button.tsx",
          action: "create",
          content: "export function Button() {}",
          type: "registry:ui",
        },
      ],
      dependencies: ["@base-ui/react"],
      devDependencies: [],
      css: null,
      envVars: null,
      catalogEntries: [{ name: "button", description: "A button" }],
      summary: {
        filesCount: 1,
        createCount: 1,
        overwriteCount: 0,
        skipCount: 0,
        depsCount: 1,
        devDepsCount: 0,
        hasConflicts: false,
      },
    };

    const json = formatDryRunJson(result);
    const parsed = JSON.parse(json);

    expect(parsed.files).toHaveLength(1);
    expect(parsed.files[0].action).toBe("create");
    expect(parsed.dependencies).toEqual(["@base-ui/react"]);
    expect(parsed.summary.filesCount).toBe(1);
    expect(parsed.summary.hasConflicts).toBe(false);
    expect(parsed.catalogEntries[0].name).toBe("button");
  });

  it("includes existingContent for overwrites", () => {
    const result: DryRunResult = {
      files: [
        {
          path: "button.tsx",
          action: "overwrite",
          content: "new content",
          existingContent: "old content",
          type: "registry:ui",
        },
      ],
      dependencies: [],
      devDependencies: [],
      css: null,
      envVars: null,
      catalogEntries: [],
      summary: {
        filesCount: 1,
        createCount: 0,
        overwriteCount: 1,
        skipCount: 0,
        depsCount: 0,
        devDepsCount: 0,
        hasConflicts: true,
      },
    };

    const parsed = JSON.parse(formatDryRunJson(result));
    expect(parsed.files[0].existingContent).toBe("old content");
    expect(parsed.summary.hasConflicts).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// --dry-run flag prevents file writes (integration-style)
// ---------------------------------------------------------------------------

describe("--dry-run prevents file writes", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-dry-run-integration-"));
    writeConfig(tmpDir);
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("dryRunAdd does not create files on disk", () => {
    const protoDir = path.join(tmpDir, "src", "components", "proto");
    const existingFiles = new Set(fs.readdirSync(protoDir));

    const resolved = new Map([
      [
        "button",
        mockItem("button", {
          deps: ["@base-ui/react"],
          devDeps: ["@types/react"],
        }),
      ],
      ["input", mockItem("input")],
      ["dialog", mockItem("dialog", { catalog: true })],
    ]);

    const result = dryRunAdd({ cwd: tmpDir, resolved });

    // Verify result is populated
    expect(result.files.length).toBeGreaterThan(0);
    expect(result.dependencies.length).toBeGreaterThan(0);

    // Verify no files were written
    const afterFiles = new Set(fs.readdirSync(protoDir));
    expect(afterFiles).toEqual(existingFiles);

    // Verify no package.json changes or manifest changes
    expect(fs.existsSync(path.join(tmpDir, "prototyper-manifest.json"))).toBe(
      false,
    );
  });

  it("dryRunUpdate does not modify existing files", async () => {
    const protoDir = path.join(tmpDir, "src", "components", "proto");
    const originalContent = '"use client";\nexport function Button() {}\n';
    fs.writeFileSync(path.join(protoDir, "button.tsx"), originalContent);

    const result = await dryRunUpdate({
      cwd: tmpDir,
      fetchComponent: async () => ({
        name: "button",
        type: "registry:ui",
        files: [
          {
            path: "registry/ui/button.tsx",
            type: "registry:ui",
            content: '"use client";\nexport function Button({ variant }) {}\n',
          },
        ],
      }),
    });

    // Result says overwrite
    expect(result.files[0].action).toBe("overwrite");

    // But file is unchanged on disk
    const afterContent = fs.readFileSync(
      path.join(protoDir, "button.tsx"),
      "utf-8",
    );
    expect(afterContent).toBe(originalContent);
  });
});
