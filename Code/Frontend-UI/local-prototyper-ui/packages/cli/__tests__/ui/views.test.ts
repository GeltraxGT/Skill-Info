import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderDiff } from "../../src/ui/widgets/diff-view.js";
import { renderDryRunSummary } from "../../src/ui/widgets/dry-run-panel.js";
import {
  renderComponentCard,
  type ComponentCardData,
} from "../../src/ui/widgets/component-card.js";
import { stripAnsi } from "../../src/ui/theme.js";
import type { DryRunResult } from "../../src/dry-run.js";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Strip ANSI and normalize whitespace for assertions. */
function plain(s: string): string {
  return stripAnsi(s);
}

function makeDryRunResult(overrides: Partial<DryRunResult> = {}): DryRunResult {
  return {
    files: [
      {
        path: "components/ui/button.tsx",
        action: "create",
        content: "export const Button = () => <button>click</button>;",
        type: "registry:ui",
      },
      {
        path: "components/ui/input.tsx",
        action: "overwrite",
        content: "export const Input = () => <input />;",
        existingContent: "export const OldInput = () => <input />;",
        type: "registry:ui",
      },
      {
        path: "components/ui/card.tsx",
        action: "skip",
        content: "export const Card = () => <div />;",
        type: "registry:ui",
      },
    ],
    dependencies: ["@base-ui/react", "class-variance-authority"],
    devDependencies: [],
    css: null,
    envVars: null,
    catalogEntries: [{ name: "button", description: "A button component" }],
    summary: {
      filesCount: 3,
      createCount: 1,
      overwriteCount: 1,
      skipCount: 1,
      depsCount: 2,
      devDepsCount: 0,
      hasConflicts: true,
    },
    ...overrides,
  };
}

// ---------------------------------------------------------------------------
// diff-view
// ---------------------------------------------------------------------------

describe("renderDiff", () => {
  it("produces colored output with +/- lines", () => {
    const oldContent = "line1\nline2\nline3";
    const newContent = "line1\nmodified\nline3";
    const output = renderDiff(oldContent, newContent, "test.tsx");

    const text = plain(output);
    expect(text).toContain("--- a/test.tsx");
    expect(text).toContain("+++ b/test.tsx");
    expect(text).toContain("- line2");
    expect(text).toContain("+ modified");
  });

  it("shows additions for new lines", () => {
    const output = renderDiff("a", "a\nb\nc", "new.tsx");
    const text = plain(output);
    expect(text).toContain("+ b");
    expect(text).toContain("+ c");
  });

  it("shows removals for deleted lines", () => {
    const output = renderDiff("a\nb\nc", "a", "del.tsx");
    const text = plain(output);
    expect(text).toContain("- b");
    expect(text).toContain("- c");
  });

  it("includes line numbers in gutter", () => {
    const output = renderDiff("old", "new", "f.tsx");
    // The output contains ANSI codes but the raw string should have numeric gutter
    const text = plain(output);
    // Context or addition lines should have line numbers
    expect(text).toMatch(/\d/);
  });

  it("includes file header with filename", () => {
    const output = renderDiff("a", "b", "components/button.tsx");
    const text = plain(output);
    expect(text).toContain("components/button.tsx");
  });
});

// ---------------------------------------------------------------------------
// dry-run-panel
// ---------------------------------------------------------------------------

describe("renderDryRunSummary", () => {
  // Mock terminalWidth so box renders consistently
  beforeEach(() => {
    vi.stubGlobal("process", {
      ...process,
      stdout: { ...process.stdout, columns: 80, isTTY: true },
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows correct action glyphs for each file", () => {
    const result = makeDryRunResult();
    const output = plain(renderDryRunSummary(result));

    expect(output).toContain("+ components/ui/button.tsx");
    expect(output).toContain("~ components/ui/input.tsx");
    expect(output).toContain("= components/ui/card.tsx");
  });

  it("shows file action labels", () => {
    const result = makeDryRunResult();
    const output = plain(renderDryRunSummary(result));

    expect(output).toContain("create");
    expect(output).toContain("overwrite");
    expect(output).toContain("skip");
  });

  it("includes dependencies section", () => {
    const result = makeDryRunResult();
    const output = plain(renderDryRunSummary(result));

    expect(output).toContain("Dependencies");
    expect(output).toContain("@base-ui/react");
    expect(output).toContain("class-variance-authority");
  });

  it("includes summary counts", () => {
    const result = makeDryRunResult();
    const output = plain(renderDryRunSummary(result));

    expect(output).toContain("1 create");
    expect(output).toContain("1 overwrite");
    expect(output).toContain("1 skip");
  });

  it("shows conflict warning", () => {
    const result = makeDryRunResult();
    const output = plain(renderDryRunSummary(result));

    expect(output).toContain("1 file would be overwritten");
  });

  it("shows catalog entries", () => {
    const result = makeDryRunResult();
    const output = plain(renderDryRunSummary(result));

    expect(output).toContain("button");
    expect(output).toContain("A button component");
  });

  it("shows deps count in summary bar", () => {
    const result = makeDryRunResult();
    const output = plain(renderDryRunSummary(result));

    expect(output).toContain("2 deps");
  });

  it("shows dry-run footer", () => {
    const result = makeDryRunResult();
    const output = plain(renderDryRunSummary(result));

    expect(output).toContain("No files were written (dry-run mode).");
  });

  it("uses box-drawing characters", () => {
    const result = makeDryRunResult();
    const output = renderDryRunSummary(result);
    // Should contain rounded box corners (raw unicode, not ANSI-stripped)
    const stripped = stripAnsi(output);
    expect(stripped).toMatch(/[╭╮╰╯│─]/);
  });
});

// ---------------------------------------------------------------------------
// component-card
// ---------------------------------------------------------------------------

describe("renderComponentCard", () => {
  beforeEach(() => {
    vi.stubGlobal("process", {
      ...process,
      stdout: { ...process.stdout, columns: 80, isTTY: true },
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const sampleData: ComponentCardData = {
    name: "button",
    description: "A versatile button component",
    variants: {
      variant: ["default", "destructive", "outline", "ghost"],
      size: ["default", "sm", "lg", "icon"],
    },
    props: [
      { name: "isPending", type: "boolean", optional: true },
      { name: "disabled", type: "boolean", optional: true },
      { name: "className", type: "string", optional: true },
    ],
    events: ["press"],
    baseUI: "@base-ui/react/button",
    importPath: "@/components/proto/button",
  };

  it("renders a bordered box with component name as title", () => {
    const output = plain(renderComponentCard(sampleData));

    // Should contain the PascalCase name in the title
    expect(output).toContain("Button");
    // Should have box-drawing characters
    expect(output).toMatch(/[╭╮╰╯│─]/);
  });

  it("includes description", () => {
    const output = plain(renderComponentCard(sampleData));
    expect(output).toContain("A versatile button component");
  });

  it("includes variants section with pipe separators", () => {
    const output = plain(renderComponentCard(sampleData));

    expect(output).toContain("Variants");
    expect(output).toContain("variant:");
    // Options should be pipe-separated (uses box-drawing │ U+2502)
    expect(output).toMatch(/default.*\u2502.*destructive/);
    expect(output).toContain("size:");
  });

  it("includes props section", () => {
    const output = plain(renderComponentCard(sampleData));

    expect(output).toContain("Props");
    expect(output).toContain("isPending");
    expect(output).toContain("boolean");
    expect(output).toContain("disabled");
    expect(output).toContain("className");
  });

  it("includes events section", () => {
    const output = plain(renderComponentCard(sampleData));

    expect(output).toContain("Events");
    expect(output).toContain("press");
  });

  it("includes base UI and import in non-compact mode", () => {
    const output = plain(renderComponentCard(sampleData, { compact: false }));

    expect(output).toContain("Base:");
    expect(output).toContain("@base-ui/react/button");
    expect(output).toContain("Import:");
    expect(output).toContain("@/components/proto/button");
  });

  it("omits base UI and import in compact mode", () => {
    const output = plain(renderComponentCard(sampleData, { compact: true }));

    expect(output).not.toContain("Base:");
    expect(output).not.toContain("Import:");
  });

  it("handles component with no variants or props", () => {
    const minimal: ComponentCardData = {
      name: "separator",
      description: "A visual separator",
    };
    const output = plain(renderComponentCard(minimal));

    expect(output).toContain("Separator");
    expect(output).toContain("A visual separator");
    expect(output).not.toContain("Variants");
    expect(output).not.toContain("Props");
    expect(output).not.toContain("Events");
  });

  it("handles multi-word component names", () => {
    const data: ComponentCardData = {
      name: "number-field",
      description: "A number field",
    };
    const output = plain(renderComponentCard(data));
    expect(output).toContain("NumberField");
  });
});

// ---------------------------------------------------------------------------
// Fallback: formatDryRun uses plain text when not rich terminal
// ---------------------------------------------------------------------------

describe("formatDryRun fallback", () => {
  it("uses plain text when not a rich terminal", async () => {
    // Force non-TTY for this test
    vi.stubGlobal("process", {
      ...process,
      stdout: { ...process.stdout, isTTY: false },
      env: { ...process.env, NO_COLOR: "1" },
    });

    const { formatDryRun } = await import("../../src/dry-run-formatter.js");
    const result = makeDryRunResult();
    const lines = formatDryRun(result);
    const text = lines.join("\n");

    // Plain text format uses "Dry-run summary:" header
    expect(plain(text)).toContain("Dry-run summary:");

    vi.unstubAllGlobals();
  });
});
