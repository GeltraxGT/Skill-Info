import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  isRichTerminal,
  terminalWidth,
  getRenderer,
  destroyRenderer,
  withRenderer,
} from "../../src/ui/renderer.js";
import { stripAnsi, visibleLength } from "../../src/ui/theme.js";
import { renderBox } from "../../src/ui/widgets/box.js";
import { renderHeader } from "../../src/ui/widgets/header.js";
import {
  renderStatusPanel,
  type StatusCheck,
} from "../../src/ui/widgets/status-panel.js";
import { renderSummaryBar } from "../../src/ui/widgets/summary-bar.js";
import { renderTable } from "../../src/ui/widgets/table.js";
import pkg from "../../package.json" with { type: "json" };

// ---------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------

/** Strip ANSI from all lines for easy assertion. */
function plain(output: string): string {
  return stripAnsi(output);
}

// ---------------------------------------------------------------------------
// isRichTerminal
// ---------------------------------------------------------------------------

describe("isRichTerminal", () => {
  const originalIsTTY = process.stdout.isTTY;
  const originalEnv = { ...process.env };

  afterEach(() => {
    Object.defineProperty(process.stdout, "isTTY", {
      value: originalIsTTY,
      writable: true,
    });
    process.env = { ...originalEnv };
  });

  it("returns false when not a TTY", () => {
    Object.defineProperty(process.stdout, "isTTY", {
      value: undefined,
      writable: true,
    });
    expect(isRichTerminal()).toBe(false);
  });

  it("returns false in CI", () => {
    Object.defineProperty(process.stdout, "isTTY", {
      value: true,
      writable: true,
    });
    process.env.CI = "true";
    expect(isRichTerminal()).toBe(false);
  });

  it("returns false when NO_COLOR is set", () => {
    Object.defineProperty(process.stdout, "isTTY", {
      value: true,
      writable: true,
    });
    process.env.NO_COLOR = "1";
    expect(isRichTerminal()).toBe(false);
  });

  it("returns false when TERM is dumb", () => {
    Object.defineProperty(process.stdout, "isTTY", {
      value: true,
      writable: true,
    });
    process.env.TERM = "dumb";
    expect(isRichTerminal()).toBe(false);
  });

  it("returns true for a normal TTY", () => {
    Object.defineProperty(process.stdout, "isTTY", {
      value: true,
      writable: true,
    });
    delete process.env.CI;
    delete process.env.NO_COLOR;
    delete process.env.TERM;
    expect(isRichTerminal()).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// terminalWidth
// ---------------------------------------------------------------------------

describe("terminalWidth", () => {
  it("returns process.stdout.columns when available", () => {
    const original = process.stdout.columns;
    Object.defineProperty(process.stdout, "columns", {
      value: 120,
      writable: true,
      configurable: true,
    });
    expect(terminalWidth()).toBe(120);
    Object.defineProperty(process.stdout, "columns", {
      value: original,
      writable: true,
      configurable: true,
    });
  });

  it("defaults to 80 when columns is falsy", () => {
    const original = process.stdout.columns;
    Object.defineProperty(process.stdout, "columns", {
      value: 0,
      writable: true,
      configurable: true,
    });
    expect(terminalWidth()).toBe(80);
    Object.defineProperty(process.stdout, "columns", {
      value: original,
      writable: true,
      configurable: true,
    });
  });
});

// ---------------------------------------------------------------------------
// stripAnsi / visibleLength
// ---------------------------------------------------------------------------

describe("stripAnsi", () => {
  it("removes ANSI escape sequences", () => {
    expect(stripAnsi("\x1b[38;2;99;102;241mhello\x1b[0m")).toBe("hello");
  });

  it("returns plain text unchanged", () => {
    expect(stripAnsi("no escapes")).toBe("no escapes");
  });
});

describe("visibleLength", () => {
  it("computes correct length ignoring ANSI", () => {
    expect(visibleLength("\x1b[1mbold\x1b[0m")).toBe(4);
  });
});

// ---------------------------------------------------------------------------
// renderBox
// ---------------------------------------------------------------------------

describe("renderBox", () => {
  it("renders with correct border characters", () => {
    const output = plain(
      renderBox("Test", ["line one", "line two"], { width: 30 }),
    );
    const lines = output.split("\n");

    // Top border starts with ╭ and ends with ╮
    expect(lines[0]).toMatch(/^╭/);
    expect(lines[0]).toMatch(/╮$/);

    // Content lines start and end with │
    expect(lines[1]).toMatch(/^│/);
    expect(lines[1]).toMatch(/│$/);
    expect(lines[2]).toMatch(/^│/);
    expect(lines[2]).toMatch(/│$/);

    // Bottom border starts with ╰ and ends with ╯
    expect(lines[3]).toMatch(/^╰/);
    expect(lines[3]).toMatch(/╯$/);
  });

  it("includes the title in the top border", () => {
    const output = plain(renderBox("My Title", ["content"], { width: 40 }));
    expect(output.split("\n")[0]).toContain("My Title");
  });

  it("pads content to consistent width", () => {
    const output = plain(
      renderBox("T", ["short", "longer line"], { width: 30 }),
    );
    const lines = output.split("\n");
    // All lines should have the same visible length
    const contentLen1 = lines[1].length;
    const contentLen2 = lines[2].length;
    expect(contentLen1).toBe(contentLen2);
  });
});

// ---------------------------------------------------------------------------
// renderHeader
// ---------------------------------------------------------------------------

describe("renderHeader", () => {
  it("includes command name and version", () => {
    const output = plain(renderHeader("doctor", pkg.version));
    expect(output).toContain("Prototyper UI");
    expect(output).toContain(`v${pkg.version}`);
    expect(output).toContain("doctor");
  });

  it("includes the diamond icon", () => {
    const output = plain(renderHeader("init", "1.0.0"));
    expect(output).toContain("◆");
  });
});

// ---------------------------------------------------------------------------
// renderStatusPanel
// ---------------------------------------------------------------------------

describe("renderStatusPanel", () => {
  const checks: StatusCheck[] = [
    { name: "node", status: "pass", message: "Node.js v22.3.0" },
    { name: "react", status: "warn", message: "React 18 — requires 19+" },
    {
      name: "mcp",
      status: "fail",
      message: "MCP not configured",
      fix: "Run: bunx @prototyperco/cli setup",
    },
    { name: "next", status: "info", message: "Next.js detected" },
  ];

  it("shows checks with correct status indicators", () => {
    const output = plain(renderStatusPanel("Environment", checks));
    expect(output).toContain("✓");
    expect(output).toContain("⚠");
    expect(output).toContain("✗");
    expect(output).toContain("ℹ");
  });

  it("includes the category title", () => {
    const output = plain(renderStatusPanel("Environment", checks));
    expect(output).toContain("Environment");
  });

  it("shows fix text for failed checks", () => {
    const output = plain(renderStatusPanel("Test", checks));
    expect(output).toContain("Run: bunx @prototyperco/cli setup");
  });

  it("renders as a bordered box", () => {
    const output = plain(renderStatusPanel("Test", checks));
    const lines = output.split("\n");
    expect(lines[0]).toMatch(/^╭/);
    expect(lines[lines.length - 1]).toMatch(/^╰/);
  });
});

// ---------------------------------------------------------------------------
// renderSummaryBar
// ---------------------------------------------------------------------------

describe("renderSummaryBar", () => {
  it("shows correct counts", () => {
    const output = plain(renderSummaryBar(15, 2, 1));
    expect(output).toContain("15 pass");
    expect(output).toContain("2 warn");
    expect(output).toContain("1 fail");
  });

  it("shows pass icon", () => {
    const output = plain(renderSummaryBar(5, 0, 0));
    expect(output).toContain("✓");
    expect(output).toContain("5 pass");
  });

  it("omits categories with zero count", () => {
    const output = plain(renderSummaryBar(10, 0, 0));
    expect(output).not.toContain("warn");
    expect(output).not.toContain("fail");
  });

  it("shows fallback when all counts are zero", () => {
    const output = plain(renderSummaryBar(0, 0, 0));
    expect(output).toContain("No checks run");
  });
});

// ---------------------------------------------------------------------------
// renderTable
// ---------------------------------------------------------------------------

describe("renderTable", () => {
  it("aligns columns correctly", () => {
    const output = plain(
      renderTable(
        ["Name", "Status"],
        [
          ["button", "pass"],
          ["dialog", "fail"],
        ],
      ),
    );
    const lines = output.split("\n");

    // Header
    expect(lines[0]).toContain("Name");
    expect(lines[0]).toContain("Status");

    // Separator line
    expect(lines[1]).toContain("─");
    expect(lines[1]).toContain("┼");

    // Data rows
    expect(lines[2]).toContain("button");
    expect(lines[2]).toContain("pass");
    expect(lines[3]).toContain("dialog");
    expect(lines[3]).toContain("fail");
  });

  it("handles varying column widths", () => {
    const output = plain(
      renderTable(
        ["A", "Long Header"],
        [
          ["x", "y"],
          ["longer cell", "z"],
        ],
      ),
    );
    const lines = output.split("\n");

    // The header "Long Header" should be at least as wide as "Long Header"
    expect(lines[0]).toContain("Long Header");
    // The data row with "longer cell" should still align
    expect(lines[3]).toContain("longer cell");
  });
});

// ---------------------------------------------------------------------------
// OpenTUI integration
// ---------------------------------------------------------------------------

describe("OpenTUI module", () => {
  // OpenTUI uses Bun-specific features (.scm files, bun:ffi) so dynamic import
  // only works under Bun runtime. Under vitest/Node we verify the package exists
  // on disk instead.
  const isBun = typeof globalThis.Bun !== "undefined";

  it("package is installed", async () => {
    // Verify the package exists in node_modules regardless of runtime
    const fs = await import("node:fs");
    const path = await import("node:path");
    const pkgPath = path.default.join(
      import.meta.dirname,
      "../../node_modules/@opentui/core/package.json",
    );
    expect(fs.default.existsSync(pkgPath)).toBe(true);
    const pkg = JSON.parse(fs.default.readFileSync(pkgPath, "utf-8"));
    expect(pkg.name).toBe("@opentui/core");
  });

  it.skipIf(!isBun)("is importable under Bun", async () => {
    const mod = await import("@opentui/core");
    expect(mod.createCliRenderer).toBeDefined();
    expect(typeof mod.createCliRenderer).toBe("function");
  });

  it.skipIf(!isBun)("exports expected renderables under Bun", async () => {
    const mod = await import("@opentui/core");
    expect(mod.BoxRenderable).toBeDefined();
    expect(mod.TextRenderable).toBeDefined();
    expect(mod.SelectRenderable).toBeDefined();
  });

  it.skipIf(!isBun)("exports styled text helpers under Bun", async () => {
    const mod = await import("@opentui/core");
    expect(typeof mod.t).toBe("function");
    expect(typeof mod.fg).toBe("function");
    expect(typeof mod.bold).toBe("function");
  });
});

describe("OpenTUI renderer exports", () => {
  it("exports getRenderer function", () => {
    expect(typeof getRenderer).toBe("function");
  });

  it("exports destroyRenderer function", () => {
    expect(typeof destroyRenderer).toBe("function");
  });

  it("exports withRenderer function", () => {
    expect(typeof withRenderer).toBe("function");
  });
});

describe("isRichTerminal in test environment", () => {
  it("returns false in test environment (not TTY)", () => {
    // In test/CI the process is not attached to a TTY
    // so isRichTerminal should return false
    expect(isRichTerminal()).toBe(false);
  });
});
