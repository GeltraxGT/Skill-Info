import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  TEMPLATES,
  DEFAULT_TEMPLATE,
  type FrameworkTemplate,
} from "../src/templates/index.js";
import {
  resolveTemplate,
  buildScaffoldCommand,
  runPostSetup,
  createProject,
} from "../src/create.js";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { randomUUID } from "node:crypto";

// Mock execFileSync so post-setup run-command steps don't actually execute
vi.mock("node:child_process", () => ({
  execFileSync: vi.fn(),
  execSync: vi.fn(),
}));

// Mock @clack/prompts to avoid TTY issues in tests
vi.mock("@clack/prompts", () => ({
  intro: vi.fn(),
  outro: vi.fn(),
  log: { info: vi.fn(), error: vi.fn(), success: vi.fn(), warn: vi.fn() },
  spinner: vi.fn(() => ({ start: vi.fn(), stop: vi.fn() })),
  select: vi.fn(),
  isCancel: vi.fn(() => false),
  cancel: vi.fn(),
  note: vi.fn(),
}));

vi.mock("../src/init.js", () => ({
  init: vi.fn(async () => ({
    dependencies: [
      "@base-ui/react",
      "class-variance-authority",
      "clsx",
      "tailwind-merge",
    ],
    devDependencies: [],
  })),
}));

vi.mock("../src/add.js", () => ({
  add: vi.fn(async () => ({
    installed: ["button", "input", "card", "dialog", "field"],
    dependencies: [
      "@base-ui/react",
      "class-variance-authority",
      "clsx",
      "tailwind-merge",
      "lucide-react",
    ],
    devDependencies: [],
  })),
}));

describe("template selection (resolveTemplate)", () => {
  it("resolves nextjs when explicitly specified", async () => {
    const tmpl = await resolveTemplate("nextjs");
    expect(tmpl.name).toBe("nextjs");
  });

  it("resolves vite when explicitly specified", async () => {
    const tmpl = await resolveTemplate("vite");
    expect(tmpl.name).toBe("vite");
    expect(tmpl.displayName).toBe("Vite + React");
  });

  it("resolves remix when explicitly specified", async () => {
    const tmpl = await resolveTemplate("remix");
    expect(tmpl.name).toBe("remix");
  });

  it("resolves astro when explicitly specified", async () => {
    const tmpl = await resolveTemplate("astro");
    expect(tmpl.name).toBe("astro");
  });

  it("throws for unknown template name", async () => {
    await expect(resolveTemplate("svelte")).rejects.toThrow(
      /Unknown template "svelte"/,
    );
  });

  it("throws with available template names in error message", async () => {
    await expect(resolveTemplate("angular")).rejects.toThrow(
      /Available: nextjs, vite, remix, astro/,
    );
  });

  it("returns default template when no name given and not TTY", async () => {
    // process.stdin.isTTY is undefined in test environment (non-TTY)
    const tmpl = await resolveTemplate(undefined);
    expect(tmpl.name).toBe(DEFAULT_TEMPLATE);
  });
});

describe("buildScaffoldCommand", () => {
  it("substitutes {name} with project name for nextjs", () => {
    const cmd = buildScaffoldCommand(TEMPLATES.nextjs, "my-app");
    expect(cmd).not.toContain("{name}");
    expect(cmd).toContain("my-app");
    expect(cmd[0]).toBe("npx");
  });

  it("substitutes {name} for vite template", () => {
    const cmd = buildScaffoldCommand(TEMPLATES.vite, "cool-project");
    expect(cmd).toContain("cool-project");
    expect(cmd).toContain("--template");
    expect(cmd).toContain("react-ts");
  });

  it("substitutes {name} for remix template", () => {
    const cmd = buildScaffoldCommand(TEMPLATES.remix, "remix-app");
    expect(cmd).toContain("remix-app");
    expect(cmd).toContain("create-remix@latest");
  });

  it("substitutes {name} for astro template", () => {
    const cmd = buildScaffoldCommand(TEMPLATES.astro, "astro-site");
    expect(cmd).toContain("astro-site");
    expect(cmd).toContain("create-astro@latest");
  });

  it("preserves all other arguments", () => {
    const cmd = buildScaffoldCommand(TEMPLATES.nextjs, "test");
    expect(cmd).toContain("--typescript");
    expect(cmd).toContain("--tailwind");
    expect(cmd).toContain("--app");
    expect(cmd).toContain("--skip-install");
  });
});

describe("runPostSetup", () => {
  let tempDir: string;

  beforeEach(() => {
    tempDir = path.join(
      os.tmpdir(),
      `prototyper-post-setup-${randomUUID().slice(0, 8)}`,
    );
    fs.mkdirSync(tempDir, { recursive: true });
  });

  afterEach(() => {
    if (fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it("executes write-file steps", async () => {
    await runPostSetup(
      [
        {
          type: "write-file",
          description: "Write a test file",
          path: "test.config.js",
          content: "// test config\n",
        },
      ],
      tempDir,
    );

    const filePath = path.join(tempDir, "test.config.js");
    expect(fs.existsSync(filePath)).toBe(true);
    expect(fs.readFileSync(filePath, "utf-8")).toBe("// test config\n");
  });

  it("creates nested directories for write-file", async () => {
    await runPostSetup(
      [
        {
          type: "write-file",
          description: "Write nested file",
          path: "src/styles/main.css",
          content: "@import 'tailwindcss';\n",
        },
      ],
      tempDir,
    );

    const filePath = path.join(tempDir, "src", "styles", "main.css");
    expect(fs.existsSync(filePath)).toBe(true);
  });

  it("executes steps in order", async () => {
    const steps = [
      {
        type: "write-file" as const,
        description: "Step 1",
        path: "step1.txt",
        content: "first\n",
      },
      {
        type: "write-file" as const,
        description: "Step 2",
        path: "step2.txt",
        content: "second\n",
      },
    ];

    await runPostSetup(steps, tempDir);

    expect(fs.existsSync(path.join(tempDir, "step1.txt"))).toBe(true);
    expect(fs.existsSync(path.join(tempDir, "step2.txt"))).toBe(true);
  });

  it("calls execFileSync for run-command steps", async () => {
    const { execFileSync } = await import("node:child_process");
    const mockExec = vi.mocked(execFileSync);
    mockExec.mockClear();

    await runPostSetup(
      [
        {
          type: "run-command",
          description: "Run a command",
          command: ["npx", "astro", "add", "react", "--yes"],
        },
      ],
      tempDir,
    );

    expect(mockExec).toHaveBeenCalledWith(
      "npx",
      ["astro", "add", "react", "--yes"],
      { cwd: tempDir, stdio: "pipe" },
    );
  });

  it("skips write-file steps without path", async () => {
    // Should not throw
    await runPostSetup(
      [
        {
          type: "write-file",
          description: "Missing path",
        },
      ],
      tempDir,
    );
  });

  it("skips run-command steps without command", async () => {
    // Should not throw
    await runPostSetup(
      [
        {
          type: "run-command",
          description: "Missing command",
        },
      ],
      tempDir,
    );
  });

  it("handles vite template post-setup steps", async () => {
    await runPostSetup(TEMPLATES.vite.postSetup, tempDir);

    expect(fs.existsSync(path.join(tempDir, "postcss.config.js"))).toBe(true);
    expect(fs.existsSync(path.join(tempDir, "src", "index.css"))).toBe(true);
  });

  it("handles remix template post-setup steps", async () => {
    await runPostSetup(TEMPLATES.remix.postSetup, tempDir);

    expect(fs.existsSync(path.join(tempDir, "postcss.config.js"))).toBe(true);
  });
});

describe("createProject dependency installation", () => {
  let tempDir: string;

  beforeEach(async () => {
    tempDir = path.join(
      os.tmpdir(),
      `prototyper-create-${randomUUID().slice(0, 8)}`,
    );
    fs.mkdirSync(tempDir, { recursive: true });
    const { execFileSync } = await import("node:child_process");
    vi.mocked(execFileSync).mockClear();
  });

  afterEach(() => {
    if (fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it("installs collected init and component dependencies into the new project", async () => {
    const { execFileSync } = await import("node:child_process");
    const mockExec = vi.mocked(execFileSync);

    await createProject("demo-app", {
      cwd: tempDir,
      template: "nextjs",
      demo: false,
    });

    expect(mockExec).toHaveBeenCalledWith(
      "npx",
      expect.arrayContaining(["create-next-app@latest", "demo-app", "--yes"]),
      { cwd: tempDir, stdio: "pipe" },
    );

    expect(mockExec).toHaveBeenCalledWith(
      "npm",
      [
        "add",
        "@base-ui/react",
        "class-variance-authority",
        "clsx",
        "lucide-react",
        "tailwind-merge",
      ],
      {
        cwd: path.join(tempDir, "demo-app"),
        stdio: "pipe",
      },
    );
  });
});
