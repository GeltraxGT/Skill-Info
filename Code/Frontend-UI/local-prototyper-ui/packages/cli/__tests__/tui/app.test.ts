import { describe, it, expect } from "vitest";

const isBun = typeof globalThis.Bun !== "undefined";

// ---------------------------------------------------------------------------
// Route definitions (pure — no @opentui dependency)
// ---------------------------------------------------------------------------

describe("TUI app: route definitions", () => {
  it("exports ROUTES with correct keys", async () => {
    const { ROUTES } = await import("../../src/tui/helpers.js");
    expect(ROUTES).toBeDefined();
    expect(ROUTES.length).toBeGreaterThanOrEqual(3);

    const keys = ROUTES.map((r) => r.key);
    expect(keys).toContain("create");
    expect(keys).toContain("browse");
    expect(keys).toContain("health");
    expect(keys).toContain("theme");
    expect(keys).toContain("compose");
    expect(keys).toContain("settings");
  });

  it("each route has a label and shortcut", async () => {
    const { ROUTES } = await import("../../src/tui/helpers.js");
    for (const route of ROUTES) {
      expect(route.label).toBeTruthy();
      expect(route.shortcut).toBeTruthy();
    }
  });

  it.skipIf(!isBun)("exports launchTUI function (Bun-only)", async () => {
    const mod = await import("../../src/tui/app.js");
    expect(typeof mod.launchTUI).toBe("function");
  });
});

// ---------------------------------------------------------------------------
// Browse data helpers (pure — no @opentui dependency)
// ---------------------------------------------------------------------------

describe("TUI: browse data helpers", () => {
  it("buildDetailText produces PascalCase title", async () => {
    const { buildDetailText } = await import("../../src/tui/helpers.js");
    const text = buildDetailText({ name: "number-field" });
    expect(text).toContain("NumberField");
  });

  it("buildDetailText includes description", async () => {
    const { buildDetailText } = await import("../../src/tui/helpers.js");
    const text = buildDetailText({
      name: "button",
      description: "A versatile action button",
    });
    expect(text).toContain("A versatile action button");
  });

  it("buildDetailText shows installed status", async () => {
    const { buildDetailText } = await import("../../src/tui/helpers.js");

    const installed = buildDetailText({ name: "button", installed: true });
    expect(installed).toContain("Installed");

    const notInstalled = buildDetailText({ name: "button", installed: false });
    expect(notInstalled).toContain("Not installed");
  });

  it("buildDetailText includes variants", async () => {
    const { buildDetailText } = await import("../../src/tui/helpers.js");
    const text = buildDetailText({
      name: "button",
      variants: { variant: ["default", "destructive"], size: ["sm", "lg"] },
    });
    expect(text).toContain("Variants:");
    expect(text).toContain("variant: default | destructive");
    expect(text).toContain("size: sm | lg");
  });

  it("buildDetailText includes props", async () => {
    const { buildDetailText } = await import("../../src/tui/helpers.js");
    const text = buildDetailText({
      name: "button",
      props: [
        { name: "isPending", type: "boolean", optional: true },
        { name: "variant", type: "string" },
      ],
    });
    expect(text).toContain("Props:");
    expect(text).toContain("isPending?: boolean");
    expect(text).toContain("variant: string");
  });

  it("buildDetailText includes events", async () => {
    const { buildDetailText } = await import("../../src/tui/helpers.js");
    const text = buildDetailText({
      name: "button",
      events: ["press", "focus"],
    });
    expect(text).toContain("Events: press, focus");
  });

  it("buildDetailText includes dependencies from component map", async () => {
    const { buildDetailText } = await import("../../src/tui/helpers.js");

    const info = { name: "dialog", registryDependencies: ["button"] };
    const map = new Map([
      ["dialog", info],
      ["button", { name: "button" }],
    ]);
    const text = buildDetailText(info, map);
    expect(text).toContain("Dependencies: button");
  });

  it("buildDetailText includes import path", async () => {
    const { buildDetailText } = await import("../../src/tui/helpers.js");
    const text = buildDetailText({
      name: "button",
      importPath: "@/components/proto/button",
    });
    expect(text).toContain("Import: @/components/proto/button");
  });

  it("filterComponents filters by name", async () => {
    const { filterComponents } = await import("../../src/tui/helpers.js");

    const components = [
      { name: "button", description: "A button" },
      { name: "dialog", description: "A dialog" },
      { name: "toggle-button", description: "Toggle" },
    ];

    const result = filterComponents(components, "button");
    expect(result.length).toBe(2);
    expect(result.map((c) => c.name)).toContain("button");
    expect(result.map((c) => c.name)).toContain("toggle-button");
  });

  it("filterComponents returns all when query is empty", async () => {
    const { filterComponents } = await import("../../src/tui/helpers.js");
    const components = [{ name: "button" }, { name: "dialog" }];
    expect(filterComponents(components, "").length).toBe(2);
  });

  it("filterComponents is case-insensitive", async () => {
    const { filterComponents } = await import("../../src/tui/helpers.js");
    const components = [{ name: "Button" }, { name: "dialog" }];
    expect(filterComponents(components, "BUTTON").length).toBe(1);
  });

  it("filterComponents filters by description", async () => {
    const { filterComponents } = await import("../../src/tui/helpers.js");
    const components = [
      { name: "button", description: "A versatile action button" },
      { name: "dialog", description: "Modal overlay" },
    ];
    const result = filterComponents(components, "modal");
    expect(result.length).toBe(1);
    expect(result[0].name).toBe("dialog");
  });

  it("groupByCategory groups and sorts", async () => {
    const { groupByCategory } = await import("../../src/tui/helpers.js");

    const components = [
      { name: "toggle", category: "Actions" },
      { name: "button", category: "Actions" },
      { name: "input", category: "Forms" },
    ];

    const groups = groupByCategory(components);
    expect(groups.size).toBe(2);

    const actions = groups.get("Actions")!;
    expect(actions[0].name).toBe("button");
    expect(actions[1].name).toBe("toggle");
  });

  it("groupByCategory assigns Other to uncategorized", async () => {
    const { groupByCategory } = await import("../../src/tui/helpers.js");
    const components = [{ name: "button" }, { name: "utils" }];
    const groups = groupByCategory(components);
    expect(groups.has("Other")).toBe(true);
    expect(groups.get("Other")!.length).toBe(2);
  });

  it("groupByCategory handles empty list", async () => {
    const { groupByCategory } = await import("../../src/tui/helpers.js");
    const groups = groupByCategory([]);
    expect(groups.size).toBe(0);
  });

  it("computeDepsForComponent resolves transitive deps", async () => {
    const { computeDepsForComponent } =
      await import("../../src/tui/helpers.js");

    const componentMap = new Map([
      ["form", { name: "form", registryDependencies: ["field"] }],
      ["field", { name: "field", registryDependencies: ["label", "input"] }],
      ["label", { name: "label" }],
      ["input", { name: "input" }],
    ]);

    const deps = computeDepsForComponent("form", componentMap);
    expect(deps).toEqual(expect.arrayContaining(["field", "label", "input"]));
    expect(deps.length).toBe(3);
  });

  it("computeDepsForComponent handles circular deps", async () => {
    const { computeDepsForComponent } =
      await import("../../src/tui/helpers.js");

    const componentMap = new Map([
      ["a", { name: "a", registryDependencies: ["b"] }],
      ["b", { name: "b", registryDependencies: ["a"] }],
    ]);

    const deps = computeDepsForComponent("a", componentMap);
    expect(deps).toEqual(["b"]);
  });

  it("computeDepsForComponent returns empty for no deps", async () => {
    const { computeDepsForComponent } =
      await import("../../src/tui/helpers.js");
    const componentMap = new Map([["button", { name: "button" }]]);
    const deps = computeDepsForComponent("button", componentMap);
    expect(deps).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// Doctor helpers (pure — no @opentui dependency)
// ---------------------------------------------------------------------------

describe("TUI: doctor view helpers", () => {
  it("categorizeChecks groups by category", async () => {
    const { categorizeChecks } = await import("../../src/tui/helpers.js");

    const checks = [
      {
        name: "node",
        category: "Environment" as const,
        status: "pass" as const,
        message: "Node.js v20",
      },
      {
        name: "config",
        category: "Configuration" as const,
        status: "warn" as const,
        message: "Missing config",
      },
      {
        name: "react",
        category: "Environment" as const,
        status: "pass" as const,
        message: "React 19",
      },
    ];

    const map = categorizeChecks(checks);
    expect(map.get("Environment")?.length).toBe(2);
    expect(map.get("Configuration")?.length).toBe(1);
  });

  it("categorizeChecks omits empty categories", async () => {
    const { categorizeChecks } = await import("../../src/tui/helpers.js");

    const checks = [
      {
        name: "node",
        category: "Environment" as const,
        status: "pass" as const,
        message: "",
      },
    ];

    const map = categorizeChecks(checks);
    expect(map.has("Environment")).toBe(true);
    expect(map.has("Components")).toBe(false);
  });

  it("computeSummary counts correctly", async () => {
    const { computeSummary } = await import("../../src/tui/helpers.js");

    const checks = [
      {
        name: "a",
        category: "Environment" as const,
        status: "pass" as const,
        message: "",
      },
      {
        name: "b",
        category: "Environment" as const,
        status: "warn" as const,
        message: "",
      },
      {
        name: "c",
        category: "Environment" as const,
        status: "fail" as const,
        message: "",
      },
      {
        name: "d",
        category: "Environment" as const,
        status: "info" as const,
        message: "",
      },
    ];

    const summary = computeSummary(checks);
    expect(summary.total).toBe(3); // excludes info
    expect(summary.passed).toBe(1);
    expect(summary.warnings).toBe(1);
    expect(summary.failures).toBe(1);
  });

  it("computeSummary handles all pass", async () => {
    const { computeSummary } = await import("../../src/tui/helpers.js");

    const checks = [
      {
        name: "a",
        category: "Environment" as const,
        status: "pass" as const,
        message: "",
      },
      {
        name: "b",
        category: "Environment" as const,
        status: "pass" as const,
        message: "",
      },
    ];

    const summary = computeSummary(checks);
    expect(summary.total).toBe(2);
    expect(summary.passed).toBe(2);
    expect(summary.warnings).toBe(0);
    expect(summary.failures).toBe(0);
  });
});
