import { describe, it, expect } from "vitest";
import {
  categorizeChecks,
  computeSummary,
  getCheckIcon,
  getStatusColor,
  CATEGORIES,
} from "../../../src/tui/routes/health-data.js";
import type { Check } from "../../../src/doctor.js";

// ---------------------------------------------------------------------------
// Helper to create a check with defaults
// ---------------------------------------------------------------------------

function makeCheck(overrides: Partial<Check> & { name: string }): Check {
  return {
    category: "Environment",
    status: "pass",
    message: "OK",
    ...overrides,
  };
}

// ---------------------------------------------------------------------------
// categorizeChecks
// ---------------------------------------------------------------------------

describe("categorizeChecks", () => {
  it("groups checks by category", () => {
    const checks: Check[] = [
      makeCheck({ name: "node", category: "Environment" }),
      makeCheck({ name: "react", category: "Environment" }),
      makeCheck({ name: "config", category: "Configuration" }),
      makeCheck({ name: "mcp", category: "AI Tooling" }),
    ];

    const grouped = categorizeChecks(checks);
    expect(grouped.size).toBe(3);
    expect(grouped.get("Environment")!.length).toBe(2);
    expect(grouped.get("Configuration")!.length).toBe(1);
    expect(grouped.get("AI Tooling")!.length).toBe(1);
  });

  it("preserves CATEGORIES order", () => {
    const checks: Check[] = [
      makeCheck({ name: "mcp", category: "AI Tooling" }),
      makeCheck({ name: "node", category: "Environment" }),
      makeCheck({ name: "compose", category: "Compose" }),
    ];

    const grouped = categorizeChecks(checks);
    const keys = [...grouped.keys()];
    expect(keys).toEqual(["Environment", "AI Tooling", "Compose"]);
  });

  it("omits empty categories from the result", () => {
    const checks: Check[] = [
      makeCheck({ name: "node", category: "Environment" }),
    ];

    const grouped = categorizeChecks(checks);
    expect(grouped.has("Configuration")).toBe(false);
    expect(grouped.has("Components")).toBe(false);
    expect(grouped.has("AI Tooling")).toBe(false);
    expect(grouped.has("Compose")).toBe(false);
  });

  it("returns empty map for empty checks array", () => {
    const grouped = categorizeChecks([]);
    expect(grouped.size).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// computeSummary
// ---------------------------------------------------------------------------

describe("computeSummary", () => {
  it("counts pass, warn, and fail correctly", () => {
    const checks: Check[] = [
      makeCheck({ name: "a", status: "pass" }),
      makeCheck({ name: "b", status: "pass" }),
      makeCheck({ name: "c", status: "warn" }),
      makeCheck({ name: "d", status: "fail" }),
      makeCheck({ name: "e", status: "fail" }),
      makeCheck({ name: "f", status: "fail" }),
    ];

    const summary = computeSummary(checks);
    expect(summary.pass).toBe(2);
    expect(summary.warn).toBe(1);
    expect(summary.fail).toBe(3);
  });

  it("does not count info status", () => {
    const checks: Check[] = [
      makeCheck({ name: "a", status: "info" }),
      makeCheck({ name: "b", status: "info" }),
      makeCheck({ name: "c", status: "pass" }),
    ];

    const summary = computeSummary(checks);
    expect(summary.pass).toBe(1);
    expect(summary.warn).toBe(0);
    expect(summary.fail).toBe(0);
  });

  it("returns zeros for empty checks array", () => {
    const summary = computeSummary([]);
    expect(summary.pass).toBe(0);
    expect(summary.warn).toBe(0);
    expect(summary.fail).toBe(0);
  });

  it("handles all-pass checks", () => {
    const checks: Check[] = [
      makeCheck({ name: "a", status: "pass" }),
      makeCheck({ name: "b", status: "pass" }),
    ];

    const summary = computeSummary(checks);
    expect(summary.pass).toBe(2);
    expect(summary.warn).toBe(0);
    expect(summary.fail).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// getCheckIcon
// ---------------------------------------------------------------------------

describe("getCheckIcon", () => {
  it("returns check mark for pass", () => {
    expect(getCheckIcon("pass")).toBe("\u2713");
  });

  it("returns warning sign for warn", () => {
    expect(getCheckIcon("warn")).toBe("\u26A0");
  });

  it("returns cross mark for fail", () => {
    expect(getCheckIcon("fail")).toBe("\u2717");
  });

  it("returns info symbol for info", () => {
    expect(getCheckIcon("info")).toBe("\u2139");
  });
});

// ---------------------------------------------------------------------------
// getStatusColor
// ---------------------------------------------------------------------------

describe("getStatusColor", () => {
  const mockColors = {
    success: "#00ff00",
    warning: "#ffff00",
    error: "#ff0000",
    info: "#0000ff",
  } as any;

  it("returns success color for pass", () => {
    expect(getStatusColor("pass", mockColors)).toBe("#00ff00");
  });

  it("returns warning color for warn", () => {
    expect(getStatusColor("warn", mockColors)).toBe("#ffff00");
  });

  it("returns error color for fail", () => {
    expect(getStatusColor("fail", mockColors)).toBe("#ff0000");
  });

  it("returns info color for info", () => {
    expect(getStatusColor("info", mockColors)).toBe("#0000ff");
  });
});

// ---------------------------------------------------------------------------
// CATEGORIES constant
// ---------------------------------------------------------------------------

describe("CATEGORIES", () => {
  it("contains all 5 expected categories", () => {
    expect(CATEGORIES).toHaveLength(5);
    expect(CATEGORIES).toEqual([
      "Environment",
      "Configuration",
      "Components",
      "AI Tooling",
      "Compose",
    ]);
  });
});
