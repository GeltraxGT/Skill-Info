import { describe, it, expect } from "vitest";
import { resolveTransitiveDeps } from "../src/tools/resolve-dependencies.js";
import type { IndexItem } from "../src/types.js";

const SAMPLE_INDEX: IndexItem[] = [
  {
    name: "button",
    type: "registry:ui",
    description: "A button",
    category: "Actions",
    dependencies: ["@base-ui/react"],
    registryDependencies: [],
  },
  {
    name: "dialog",
    type: "registry:ui",
    description: "A dialog",
    category: "Overlays",
    dependencies: ["@base-ui/react"],
    registryDependencies: ["button"],
  },
  {
    name: "alert-dialog",
    type: "registry:ui",
    description: "An alert dialog",
    category: "Overlays",
    dependencies: ["@base-ui/react"],
    registryDependencies: ["dialog"],
  },
  {
    name: "form",
    type: "registry:ui",
    description: "A form",
    category: "Forms",
    dependencies: [],
    registryDependencies: ["field", "button"],
  },
  {
    name: "field",
    type: "registry:ui",
    description: "A field",
    category: "Forms",
    dependencies: [],
    registryDependencies: ["label"],
  },
  {
    name: "label",
    type: "registry:ui",
    description: "A label",
    category: "Forms",
    dependencies: [],
    registryDependencies: [],
  },
  {
    name: "input",
    type: "registry:ui",
    description: "An input",
    category: "Forms",
    dependencies: [],
    registryDependencies: [],
  },
];

describe("resolveTransitiveDeps", () => {
  it("returns the component itself when no deps", () => {
    const result = resolveTransitiveDeps(["button"], SAMPLE_INDEX);
    expect(result).toEqual(["button"]);
  });

  it("resolves direct dependencies", () => {
    const result = resolveTransitiveDeps(["dialog"], SAMPLE_INDEX);
    expect(result).toContain("dialog");
    expect(result).toContain("button");
    expect(result.length).toBe(2);
  });

  it("resolves transitive dependencies", () => {
    const result = resolveTransitiveDeps(["alert-dialog"], SAMPLE_INDEX);
    expect(result).toContain("alert-dialog");
    expect(result).toContain("dialog");
    expect(result).toContain("button");
    expect(result.length).toBe(3);
  });

  it("resolves multiple roots with deduplication", () => {
    const result = resolveTransitiveDeps(["dialog", "form"], SAMPLE_INDEX);
    expect(result).toContain("dialog");
    expect(result).toContain("form");
    expect(result).toContain("button"); // shared dep
    expect(result).toContain("field");
    expect(result).toContain("label");
    // button should appear only once
    expect(result.filter((n) => n === "button").length).toBe(1);
  });

  it("handles deps before dependents (topological order)", () => {
    const result = resolveTransitiveDeps(["alert-dialog"], SAMPLE_INDEX);
    const buttonIdx = result.indexOf("button");
    const dialogIdx = result.indexOf("dialog");
    const alertIdx = result.indexOf("alert-dialog");
    // button should come before dialog, dialog before alert-dialog
    expect(buttonIdx).toBeLessThan(dialogIdx);
    expect(dialogIdx).toBeLessThan(alertIdx);
  });

  it("returns empty array for empty input", () => {
    const result = resolveTransitiveDeps([], SAMPLE_INDEX);
    expect(result).toEqual([]);
  });

  it("returns the name even if not found in index", () => {
    const result = resolveTransitiveDeps(["unknown"], SAMPLE_INDEX);
    expect(result).toEqual(["unknown"]);
  });

  it("resolves complex dependency tree (form)", () => {
    const result = resolveTransitiveDeps(["form"], SAMPLE_INDEX);
    expect(result).toContain("form");
    expect(result).toContain("field");
    expect(result).toContain("label");
    expect(result).toContain("button");
    expect(result.length).toBe(4);
  });
});
