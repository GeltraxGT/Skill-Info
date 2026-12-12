import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  renderComponentList,
  type ComponentListItem,
} from "../../src/ui/widgets/component-list.js";
import {
  renderProgressSteps,
  type ProgressStep,
} from "../../src/ui/widgets/progress-steps.js";
import { stripAnsi } from "../../src/ui/theme.js";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function plain(s: string): string {
  return stripAnsi(s);
}

// ---------------------------------------------------------------------------
// renderComponentList
// ---------------------------------------------------------------------------

describe("renderComponentList", () => {
  beforeEach(() => {
    vi.stubGlobal("process", {
      ...process,
      stdout: { ...process.stdout, columns: 80, isTTY: true },
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const components: ComponentListItem[] = [
    {
      name: "button",
      description: "A versatile button",
      category: "Actions",
      installed: true,
    },
    {
      name: "toggle",
      description: "A toggle switch",
      category: "Actions",
      installed: false,
    },
    {
      name: "input",
      description: "Text input field",
      category: "Forms",
      installed: false,
    },
    {
      name: "select",
      description: "Dropdown select",
      category: "Forms",
      installed: true,
    },
    {
      name: "dialog",
      description: "Modal dialog",
      category: "Overlays",
      installed: false,
    },
  ];

  it("renders grouped categories with section headers", () => {
    const output = plain(renderComponentList(components, { grouped: true }));

    expect(output).toContain("Actions");
    expect(output).toContain("Forms");
    expect(output).toContain("Overlays");
  });

  it("shows installed indicators for installed components", () => {
    const output = plain(renderComponentList(components, { grouped: true }));

    // Installed components show checkmark
    expect(output).toContain("\u2713"); // ✓
    // Non-installed show circle
    expect(output).toContain("\u25CB"); // ○
  });

  it("shows component names", () => {
    const output = plain(renderComponentList(components, { grouped: true }));

    expect(output).toContain("button");
    expect(output).toContain("toggle");
    expect(output).toContain("input");
    expect(output).toContain("select");
    expect(output).toContain("dialog");
  });

  it("shows component descriptions", () => {
    const output = plain(renderComponentList(components, { grouped: true }));

    expect(output).toContain("A versatile button");
    expect(output).toContain("Text input field");
  });

  it("renders flat list when grouped is false", () => {
    const output = plain(renderComponentList(components, { grouped: false }));

    // Should not have section dividers (horizontal lines)
    // but still show all component names
    expect(output).toContain("button");
    expect(output).toContain("dialog");
    // Should not have category headers
    expect(output).not.toContain("Actions");
  });

  it("renders flat list when no categories", () => {
    const noCat: ComponentListItem[] = [
      {
        name: "button",
        description: "A button",
        category: "",
        installed: false,
      },
      {
        name: "input",
        description: "An input",
        category: "",
        installed: false,
      },
    ];
    const output = plain(renderComponentList(noCat, { grouped: true }));

    // Should fall through to flat since no categories
    expect(output).toContain("button");
    expect(output).toContain("input");
  });

  it("uses box-drawing characters for section dividers", () => {
    const output = plain(renderComponentList(components, { grouped: true }));

    // Section dividers use horizontal box-drawing char
    expect(output).toContain("\u2500"); // ─
  });

  it("handles empty list", () => {
    const output = renderComponentList([], { grouped: true });
    expect(output).toBe("");
  });
});

// ---------------------------------------------------------------------------
// renderProgressSteps
// ---------------------------------------------------------------------------

describe("renderProgressSteps", () => {
  it("shows correct status icons for all status types", () => {
    const steps: ProgressStep[] = [
      { label: "Done step", status: "done" },
      { label: "Active step", status: "active" },
      { label: "Pending step", status: "pending" },
      { label: "Failed step", status: "failed" },
    ];
    const output = plain(renderProgressSteps(steps));

    // Done: ✓
    expect(output).toContain("\u2713");
    // Active: ● (filled circle)
    expect(output).toContain("\u25CF");
    // Pending: ○ (empty circle)
    expect(output).toContain("\u25CB");
    // Failed: ✗
    expect(output).toContain("\u2717");
  });

  it("shows all step labels", () => {
    const steps: ProgressStep[] = [
      { label: "Step one", status: "done" },
      { label: "Step two", status: "active" },
      { label: "Step three", status: "pending" },
    ];
    const output = plain(renderProgressSteps(steps));

    expect(output).toContain("Step one");
    expect(output).toContain("Step two");
    expect(output).toContain("Step three");
  });

  it("handles single step", () => {
    const steps: ProgressStep[] = [{ label: "Only step", status: "active" }];
    const output = plain(renderProgressSteps(steps));

    expect(output).toContain("Only step");
    expect(output).toContain("\u25CF");
  });

  it("handles all done steps", () => {
    const steps: ProgressStep[] = [
      { label: "First", status: "done" },
      { label: "Second", status: "done" },
      { label: "Third", status: "done" },
    ];
    const output = plain(renderProgressSteps(steps));

    // All should have checkmarks
    const checkCount = (output.match(/\u2713/g) || []).length;
    expect(checkCount).toBe(3);
  });

  it("handles failed step", () => {
    const steps: ProgressStep[] = [
      { label: "Succeed", status: "done" },
      { label: "Broke", status: "failed" },
      { label: "Never ran", status: "pending" },
    ];
    const output = plain(renderProgressSteps(steps));

    expect(output).toContain("\u2713"); // done
    expect(output).toContain("\u2717"); // failed
    expect(output).toContain("\u25CB"); // pending
    expect(output).toContain("Broke");
  });

  it("renders multi-line output with one line per step", () => {
    const steps: ProgressStep[] = [
      { label: "A", status: "done" },
      { label: "B", status: "active" },
      { label: "C", status: "pending" },
    ];
    const output = plain(renderProgressSteps(steps));
    const lines = output.split("\n");

    expect(lines.length).toBe(3);
  });
});
