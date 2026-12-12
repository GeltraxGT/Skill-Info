import { describe, it, expect } from "vitest";
import { topologicalSort } from "../../src/registry/sorter.js";
import type { RegistryResolvedItem } from "../../src/registry/schema.js";

function makeItem(
  name: string,
  registryDependencies: string[] = [],
): RegistryResolvedItem {
  return {
    name,
    type: "registry:ui",
    dependencies: [],
    devDependencies: [],
    registryDependencies,
    files: [
      { path: `registry/ui/${name}.tsx`, type: "registry:ui", content: "" },
    ],
  };
}

describe("topologicalSort", () => {
  it("returns empty for empty input", () => {
    const { sorted, warnings } = topologicalSort([]);
    expect(sorted).toEqual([]);
    expect(warnings).toEqual([]);
  });

  it("returns single item as-is", () => {
    const items = [makeItem("button")];
    const { sorted, warnings } = topologicalSort(items);
    expect(sorted.map((i) => i.name)).toEqual(["button"]);
    expect(warnings).toEqual([]);
  });

  it("orders dependencies before dependents", () => {
    const items = [makeItem("dialog", ["button"]), makeItem("button")];
    const { sorted, warnings } = topologicalSort(items);
    const names = sorted.map((i) => i.name);
    expect(names.indexOf("button")).toBeLessThan(names.indexOf("dialog"));
    expect(warnings).toEqual([]);
  });

  it("handles a chain of dependencies", () => {
    const items = [
      makeItem("alert-dialog", ["dialog"]),
      makeItem("dialog", ["button"]),
      makeItem("button"),
    ];
    const { sorted, warnings } = topologicalSort(items);
    const names = sorted.map((i) => i.name);
    expect(names.indexOf("button")).toBeLessThan(names.indexOf("dialog"));
    expect(names.indexOf("dialog")).toBeLessThan(names.indexOf("alert-dialog"));
    expect(warnings).toEqual([]);
  });

  it("handles multiple independent items", () => {
    const items = [makeItem("button"), makeItem("input"), makeItem("switch")];
    const { sorted, warnings } = topologicalSort(items);
    expect(sorted).toHaveLength(3);
    expect(warnings).toEqual([]);
  });

  it("handles diamond dependencies", () => {
    // dialog and popover both depend on button; tooltip depends on both
    const items = [
      makeItem("tooltip", ["dialog", "popover"]),
      makeItem("dialog", ["button"]),
      makeItem("popover", ["button"]),
      makeItem("button"),
    ];
    const { sorted, warnings } = topologicalSort(items);
    const names = sorted.map((i) => i.name);
    expect(names.indexOf("button")).toBeLessThan(names.indexOf("dialog"));
    expect(names.indexOf("button")).toBeLessThan(names.indexOf("popover"));
    expect(names.indexOf("dialog")).toBeLessThan(names.indexOf("tooltip"));
    expect(names.indexOf("popover")).toBeLessThan(names.indexOf("tooltip"));
    expect(warnings).toEqual([]);
  });

  it("handles circular dependencies gracefully", () => {
    const items = [makeItem("a", ["b"]), makeItem("b", ["a"])];
    const { sorted, warnings } = topologicalSort(items);
    // Both items should be included
    expect(sorted).toHaveLength(2);
    expect(sorted.map((i) => i.name).sort()).toEqual(["a", "b"]);
    // Should warn about the cycle
    expect(warnings).toHaveLength(1);
    expect(warnings[0]).toMatch(/circular/i);
  });

  it("ignores dependencies not in the resolved set", () => {
    const items = [
      makeItem("dialog", ["button", "external-lib"]),
      makeItem("button"),
    ];
    const { sorted, warnings } = topologicalSort(items);
    const names = sorted.map((i) => i.name);
    expect(names.indexOf("button")).toBeLessThan(names.indexOf("dialog"));
    expect(warnings).toEqual([]);
  });
});
