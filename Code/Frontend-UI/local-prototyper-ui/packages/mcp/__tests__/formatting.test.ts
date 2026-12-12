import { describe, it, expect } from "vitest";
import { formatComponentList } from "../src/helpers.js";
import type { IndexItem } from "../src/types.js";

/**
 * Tests for formatting helpers used in the MCP server.
 * Now imported directly from helpers.ts instead of being reimplemented.
 */

/** Local helper: filters registry:ui items and extracts names (matches server logic). */
function getComponentNames(items: IndexItem[]): string[] {
  return items
    .filter((item) => item.type === "registry:ui")
    .map((item) => item.name);
}

// ---------------------------------------------------------------------------
// formatComponentList
// ---------------------------------------------------------------------------

describe("formatComponentList", () => {
  const items: IndexItem[] = [
    {
      name: "button",
      type: "registry:ui",
      description: "Primary action button",
      category: "Actions",
      dependencies: ["@base-ui/react", "class-variance-authority"],
      registryDependencies: [],
    },
    {
      name: "toggle",
      type: "registry:ui",
      description: "Toggleable button",
      category: "Actions",
      dependencies: [],
      registryDependencies: [],
    },
    {
      name: "input",
      type: "registry:ui",
      description: "Text input field",
      category: "Forms",
      dependencies: ["@base-ui/react"],
      registryDependencies: [],
    },
    {
      name: "dialog",
      type: "registry:ui",
      description: "Modal dialog",
      category: "Overlays",
      dependencies: ["@base-ui/react"],
      registryDependencies: ["button"],
    },
  ];

  it("creates markdown sections per category", () => {
    const result = formatComponentList(items);
    expect(result).toContain("### Actions");
    expect(result).toContain("### Forms");
    expect(result).toContain("### Overlays");
  });

  it("lists components as markdown bullet points", () => {
    const result = formatComponentList(items);
    expect(result).toContain("- **button**:");
    expect(result).toContain("- **toggle**:");
    expect(result).toContain("- **input**:");
    expect(result).toContain("- **dialog**:");
  });

  it("appends dependency list when present", () => {
    const result = formatComponentList(items);
    expect(result).toContain(
      "(deps: @base-ui/react, class-variance-authority)",
    );
  });

  it("omits deps suffix when empty", () => {
    const result = formatComponentList(items);
    const toggleLine = result.split("\n").find((l) => l.includes("**toggle**"));
    expect(toggleLine).not.toContain("deps:");
  });

  it("groups multiple components under same category", () => {
    const result = formatComponentList(items);
    const lines = result.split("\n");
    const actionsIdx = lines.findIndex((l) => l === "### Actions");
    // Next two non-empty lines should be button and toggle
    expect(lines[actionsIdx + 1]).toContain("**button**");
    expect(lines[actionsIdx + 2]).toContain("**toggle**");
  });

  it("handles empty input", () => {
    expect(formatComponentList([])).toBe("");
  });

  it("handles single component", () => {
    const result = formatComponentList([items[0]]);
    expect(result).toContain("### Actions");
    expect(result).toContain("**button**");
  });

  it("shows example count from manifest data", () => {
    const itemsWithDocs: IndexItem[] = [
      {
        name: "button",
        type: "registry:ui",
        description: "Primary action button",
        category: "Actions",
        dependencies: [],
        registryDependencies: [],
        docs: { examples: ["button-demo", "button-outline", "button-ghost"] },
      },
    ];
    const result = formatComponentList(itemsWithDocs);
    expect(result).toContain("[3 examples]");
  });

  it("omits example count when no docs data", () => {
    const itemsNoDocs: IndexItem[] = [
      {
        name: "button",
        type: "registry:ui",
        description: "Primary action button",
        category: "Actions",
        dependencies: [],
        registryDependencies: [],
      },
    ];
    const result = formatComponentList(itemsNoDocs);
    expect(result).not.toContain("examples");
  });
});

// ---------------------------------------------------------------------------
// getComponentNames
// ---------------------------------------------------------------------------

describe("getComponentNames", () => {
  const items: IndexItem[] = [
    {
      name: "button",
      type: "registry:ui",
      description: "",
      category: "",
      dependencies: [],
      registryDependencies: [],
    },
    {
      name: "utils",
      type: "registry:lib",
      description: "",
      category: "",
      dependencies: [],
      registryDependencies: [],
    },
    {
      name: "input",
      type: "registry:ui",
      description: "",
      category: "",
      dependencies: [],
      registryDependencies: [],
    },
  ];

  it("returns only registry:ui items", () => {
    const names = getComponentNames(items);
    expect(names).toEqual(["button", "input"]);
    expect(names).not.toContain("utils");
  });

  it("returns empty array for no UI components", () => {
    const names = getComponentNames([
      {
        name: "utils",
        type: "registry:lib",
        description: "",
        category: "",
        dependencies: [],
        registryDependencies: [],
      },
    ]);
    expect(names).toEqual([]);
  });

  it("handles empty input", () => {
    expect(getComponentNames([])).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// Section extraction (get_component tool)
// ---------------------------------------------------------------------------

describe("section extraction logic", () => {
  const fullDoc = `# Button

> A versatile button component

## Installation

\`\`\`bash
bunx @prototyperco/cli add button
\`\`\`

## Usage

Use the button like this.

## Full Component Source

\`\`\`tsx
function Button() { return <button /> }
\`\`\`

## All Examples

### button-demo

\`\`\`tsx
<Button>Click me</Button>
\`\`\`
`;

  function extractSection(
    text: string,
    section: "docs" | "source" | "examples" | "all",
  ): string {
    if (section === "all") return text;

    const sourceIdx = text.indexOf("## Full Component Source");
    const examplesIdx = text.indexOf("## All Examples");

    switch (section) {
      case "docs":
        if (sourceIdx !== -1) return text.slice(0, sourceIdx).trim();
        if (examplesIdx !== -1) return text.slice(0, examplesIdx).trim();
        return text;
      case "source":
        if (sourceIdx === -1) return "";
        const end = examplesIdx !== -1 ? examplesIdx : text.length;
        return text.slice(sourceIdx, end).trim();
      case "examples":
        if (examplesIdx === -1) return "";
        return text.slice(examplesIdx).trim();
    }
  }

  it("extracts docs section (before source)", () => {
    const result = extractSection(fullDoc, "docs");
    expect(result).toContain("# Button");
    expect(result).toContain("## Usage");
    expect(result).not.toContain("## Full Component Source");
    expect(result).not.toContain("## All Examples");
  });

  it("extracts source section", () => {
    const result = extractSection(fullDoc, "source");
    expect(result).toContain("## Full Component Source");
    expect(result).toContain("function Button()");
    expect(result).not.toContain("## All Examples");
  });

  it("extracts examples section", () => {
    const result = extractSection(fullDoc, "examples");
    expect(result).toContain("## All Examples");
    expect(result).toContain("button-demo");
    expect(result).not.toContain("## Full Component Source");
  });

  it("returns full text for 'all'", () => {
    const result = extractSection(fullDoc, "all");
    expect(result).toBe(fullDoc);
  });

  it("returns full text as docs when no source/examples sections", () => {
    const simple = "# Simple\n\nJust some text.";
    expect(extractSection(simple, "docs")).toBe(simple);
  });

  it("returns empty string for missing source section", () => {
    const noSource = "# Component\n\n## All Examples\n\nExample here.";
    expect(extractSection(noSource, "source")).toBe("");
  });

  it("returns empty string for missing examples section", () => {
    const noExamples =
      "# Component\n\n## Full Component Source\n\nSource here.";
    expect(extractSection(noExamples, "examples")).toBe("");
  });
});
