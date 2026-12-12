import { describe, it, expect } from "vitest";

// ---------------------------------------------------------------------------
// Pure logic tests — import from helpers.ts (no @opentui dependency)
// ---------------------------------------------------------------------------

describe("BrowseScreen: pascalCase", () => {
  it("converts kebab-case to PascalCase", async () => {
    const { pascalCase } = await import("../../../src/tui/helpers.js");
    expect(pascalCase("button")).toBe("Button");
    expect(pascalCase("number-field")).toBe("NumberField");
    expect(pascalCase("toggle-group")).toBe("ToggleGroup");
    expect(pascalCase("context-menu")).toBe("ContextMenu");
  });

  it("handles single word", async () => {
    const { pascalCase } = await import("../../../src/tui/helpers.js");
    expect(pascalCase("dialog")).toBe("Dialog");
  });

  it("handles multi-segment names", async () => {
    const { pascalCase } = await import("../../../src/tui/helpers.js");
    expect(pascalCase("alert-dialog")).toBe("AlertDialog");
    expect(pascalCase("navigation-menu")).toBe("NavigationMenu");
    expect(pascalCase("scroll-area")).toBe("ScrollArea");
  });
});

describe("BrowseScreen: detail tab switching", () => {
  it("cycles through tabs: overview -> props -> code -> docs -> overview", async () => {
    const { nextTab } = await import("../../../src/tui/helpers.js");
    expect(nextTab("overview")).toBe("props");
    expect(nextTab("props")).toBe("code");
    expect(nextTab("code")).toBe("docs");
    expect(nextTab("docs")).toBe("overview");
  });

  it("DETAIL_TABS contains all four tabs", async () => {
    const { DETAIL_TABS } = await import("../../../src/tui/helpers.js");
    expect(DETAIL_TABS).toEqual(["overview", "props", "code", "docs"]);
  });
});

// ---------------------------------------------------------------------------
// Category grouping
// ---------------------------------------------------------------------------

describe("BrowseScreen: category grouping", () => {
  it("groups components by category", async () => {
    const { groupByCategory } = await import("../../../src/tui/helpers.js");

    const components = [
      { name: "button", category: "Actions" },
      { name: "toggle", category: "Actions" },
      { name: "input", category: "Forms" },
      { name: "dialog", category: "Overlays" },
      { name: "select", category: "Forms" },
    ];

    const groups = groupByCategory(components);
    expect(groups.size).toBe(3);
    expect([...groups.keys()]).toEqual(
      expect.arrayContaining(["Actions", "Forms", "Overlays"]),
    );
  });

  it("sorts components within groups by name", async () => {
    const { groupByCategory } = await import("../../../src/tui/helpers.js");

    const components = [
      { name: "textarea", category: "Forms" },
      { name: "input", category: "Forms" },
      { name: "checkbox", category: "Forms" },
    ];

    const groups = groupByCategory(components);
    const forms = groups.get("Forms")!;
    expect(forms.map((c) => c.name)).toEqual(["checkbox", "input", "textarea"]);
  });

  it("assigns 'Other' to components without category", async () => {
    const { groupByCategory } = await import("../../../src/tui/helpers.js");

    const components = [{ name: "button" }, { name: "utils" }];
    const groups = groupByCategory(components);
    expect(groups.has("Other")).toBe(true);
    expect(groups.get("Other")!.length).toBe(2);
  });

  it("handles empty list", async () => {
    const { groupByCategory } = await import("../../../src/tui/helpers.js");
    const groups = groupByCategory([]);
    expect(groups.size).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// Filtering
// ---------------------------------------------------------------------------

describe("BrowseScreen: filtering", () => {
  it("returns all when query is empty", async () => {
    const { filterComponents } = await import("../../../src/tui/helpers.js");

    const components = [{ name: "button" }, { name: "dialog" }];
    const result = filterComponents(components, "");
    expect(result.length).toBe(2);
  });

  it("filters by name substring", async () => {
    const { filterComponents } = await import("../../../src/tui/helpers.js");

    const components = [
      { name: "button", description: "A button" },
      { name: "dialog", description: "A dialog" },
      { name: "toggle-button", description: "Toggle" },
    ];

    const result = filterComponents(components, "button");
    expect(result.length).toBe(2);
    expect(result.map((c) => c.name)).toEqual(
      expect.arrayContaining(["button", "toggle-button"]),
    );
  });

  it("filters by description substring", async () => {
    const { filterComponents } = await import("../../../src/tui/helpers.js");

    const components = [
      { name: "button", description: "A versatile action button" },
      { name: "dialog", description: "Modal overlay" },
    ];

    const result = filterComponents(components, "modal");
    expect(result.length).toBe(1);
    expect(result[0].name).toBe("dialog");
  });

  it("is case-insensitive", async () => {
    const { filterComponents } = await import("../../../src/tui/helpers.js");

    const components = [{ name: "Button" }, { name: "dialog" }];
    const result = filterComponents(components, "BUTTON");
    expect(result.length).toBe(1);
  });
});

// ---------------------------------------------------------------------------
// buildDetailText (uses pascalCase internally)
// ---------------------------------------------------------------------------

describe("BrowseScreen: buildDetailText", () => {
  it("includes component title in PascalCase", async () => {
    const { buildDetailText } = await import("../../../src/tui/helpers.js");

    const info = { name: "number-field", description: "A number input" };
    const map = new Map([["number-field", info]]);
    const text = buildDetailText(info, map);
    expect(text).toContain("NumberField");
  });

  it("includes description", async () => {
    const { buildDetailText } = await import("../../../src/tui/helpers.js");

    const info = {
      name: "button",
      description: "A versatile button component",
    };
    const map = new Map([["button", info]]);
    const text = buildDetailText(info, map);
    expect(text).toContain("A versatile button component");
  });

  it("shows installed status", async () => {
    const { buildDetailText } = await import("../../../src/tui/helpers.js");

    const info = { name: "button", installed: true };
    const map = new Map([["button", info]]);
    const text = buildDetailText(info, map);
    expect(text).toContain("Status: Installed");
  });

  it("shows not installed status", async () => {
    const { buildDetailText } = await import("../../../src/tui/helpers.js");

    const info = { name: "button", installed: false };
    const map = new Map([["button", info]]);
    const text = buildDetailText(info, map);
    expect(text).toContain("Status: Not installed");
  });
});
