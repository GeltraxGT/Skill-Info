import { describe, it, expect } from "vitest";
import { z } from "zod";
import {
  validateSpec,
  autoFixSpec,
  formatSpecIssues,
} from "../../src/core/spec-validator";
import type { Spec } from "../../src/core/types";
import { defineCatalog } from "../../src/catalog/builder";

// =============================================================================
// Helpers
// =============================================================================

/** A minimal valid spec with a single element. */
function validSpec(): Spec {
  return {
    root: "root",
    elements: {
      root: { type: "Box", props: { padding: 4 } },
    },
  };
}

/** A simple catalog for testing. */
function testCatalog() {
  return defineCatalog({
    components: {
      Box: {
        description: "A box container",
        props: z.object({ padding: z.number().optional() }),
      },
      Text: {
        description: "A text element",
        props: z.object({ content: z.string() }),
      },
    },
  });
}

// =============================================================================
// validateSpec
// =============================================================================

describe("validateSpec", () => {
  it("returns valid for a correct spec", () => {
    const result = validateSpec(validSpec());
    expect(result.valid).toBe(true);
    expect(result.issues).toHaveLength(0);
  });

  // ---------- 1. missing-root ----------
  it("detects missing-root when root is empty string", () => {
    const spec: Spec = {
      root: "",
      elements: { a: { type: "Box", props: {} } },
    };
    const result = validateSpec(spec);
    expect(result.valid).toBe(false);
    expect(result.issues).toContainEqual(
      expect.objectContaining({ code: "missing-root", severity: "error" }),
    );
  });

  // ---------- 2. root-not-found ----------
  it("detects root-not-found when root key is not in elements", () => {
    const spec: Spec = {
      root: "missing",
      elements: { a: { type: "Box", props: {} } },
    };
    const result = validateSpec(spec);
    expect(result.valid).toBe(false);
    expect(result.issues).toContainEqual(
      expect.objectContaining({ code: "root-not-found", severity: "error" }),
    );
  });

  // ---------- 3. unknown-component ----------
  it("detects unknown-component when catalog is provided", () => {
    const spec: Spec = {
      root: "root",
      elements: { root: { type: "UnknownWidget", props: {} } },
    };
    const result = validateSpec(spec, testCatalog());
    expect(result.valid).toBe(false);
    expect(result.issues).toContainEqual(
      expect.objectContaining({
        code: "unknown-component",
        severity: "error",
        elementKey: "root",
      }),
    );
  });

  it("does not check unknown-component when no catalog provided", () => {
    const spec: Spec = {
      root: "root",
      elements: { root: { type: "UnknownWidget", props: {} } },
    };
    const result = validateSpec(spec);
    expect(result.valid).toBe(true);
    expect(result.issues).toHaveLength(0);
  });

  // ---------- 4. invalid-props ----------
  it("detects invalid-props when props fail Zod validation", () => {
    const spec: Spec = {
      root: "root",
      elements: { root: { type: "Text", props: { content: 42 } } },
    };
    const result = validateSpec(spec, testCatalog());
    expect(result.valid).toBe(false);
    expect(result.issues).toContainEqual(
      expect.objectContaining({
        code: "invalid-props",
        severity: "error",
        elementKey: "root",
      }),
    );
  });

  // ---------- 5. missing-child ----------
  it("detects missing-child when children reference non-existent keys", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: { type: "Box", props: {}, children: ["child1", "ghost"] },
        child1: { type: "Box", props: {} },
      },
    };
    const result = validateSpec(spec);
    expect(result.valid).toBe(false);
    expect(result.issues).toContainEqual(
      expect.objectContaining({
        code: "missing-child",
        severity: "error",
        elementKey: "root",
      }),
    );
  });

  // ---------- 6. orphaned-element ----------
  it("detects orphaned-element when checkOrphans is true", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: { type: "Box", props: {} },
        orphan: { type: "Box", props: {} },
      },
    };
    const result = validateSpec(spec, undefined, { checkOrphans: true });
    expect(result.valid).toBe(true); // orphans are warnings
    expect(result.issues).toContainEqual(
      expect.objectContaining({
        code: "orphaned-element",
        severity: "warning",
        elementKey: "orphan",
      }),
    );
  });

  it("does not check orphans when checkOrphans is false", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: { type: "Box", props: {} },
        orphan: { type: "Box", props: {} },
      },
    };
    const result = validateSpec(spec);
    expect(result.issues.some((i) => i.code === "orphaned-element")).toBe(
      false,
    );
  });

  // ---------- 7. misplaced-visible ----------
  it("detects misplaced-visible inside props", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: { type: "Box", props: { visible: true } },
      },
    };
    const result = validateSpec(spec);
    expect(result.issues).toContainEqual(
      expect.objectContaining({
        code: "misplaced-visible",
        severity: "warning",
        elementKey: "root",
      }),
    );
  });

  // ---------- 8. misplaced-on ----------
  it("detects misplaced-on inside props", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Box",
          props: { on: { click: { action: "doSomething" } } },
        },
      },
    };
    const result = validateSpec(spec);
    expect(result.issues).toContainEqual(
      expect.objectContaining({
        code: "misplaced-on",
        severity: "warning",
        elementKey: "root",
      }),
    );
  });

  // ---------- 9. misplaced-repeat ----------
  it("detects misplaced-repeat inside props", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Box",
          props: { repeat: { source: "/items" } },
        },
      },
    };
    const result = validateSpec(spec);
    expect(result.issues).toContainEqual(
      expect.objectContaining({
        code: "misplaced-repeat",
        severity: "warning",
        elementKey: "root",
      }),
    );
  });

  // ---------- 10. misplaced-watch ----------
  it("detects misplaced-watch inside props", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: { type: "Box", props: { watch: ["/count"] } },
      },
    };
    const result = validateSpec(spec);
    expect(result.issues).toContainEqual(
      expect.objectContaining({
        code: "misplaced-watch",
        severity: "warning",
        elementKey: "root",
      }),
    );
  });

  // ---------- Edge cases ----------
  it("handles spec with no state", () => {
    const spec: Spec = {
      root: "root",
      elements: { root: { type: "Box", props: {} } },
    };
    const result = validateSpec(spec);
    expect(result.valid).toBe(true);
  });

  it("handles single-element spec", () => {
    const result = validateSpec(validSpec());
    expect(result.valid).toBe(true);
    expect(result.issues).toHaveLength(0);
  });

  it("handles deeply nested spec", () => {
    const spec: Spec = {
      root: "a",
      elements: {
        a: { type: "Box", props: {}, children: ["b"] },
        b: { type: "Box", props: {}, children: ["c"] },
        c: { type: "Box", props: {}, children: ["d"] },
        d: { type: "Box", props: {} },
      },
    };
    const result = validateSpec(spec, undefined, { checkOrphans: true });
    expect(result.valid).toBe(true);
    expect(result.issues).toHaveLength(0);
  });

  it("handles empty elements object", () => {
    const spec: Spec = { root: "root", elements: {} };
    const result = validateSpec(spec);
    expect(result.valid).toBe(false);
    expect(result.issues).toContainEqual(
      expect.objectContaining({ code: "root-not-found" }),
    );
  });
});

// =============================================================================
// autoFixSpec
// =============================================================================

describe("autoFixSpec", () => {
  it("moves visible from props to element level", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: { type: "Box", props: { visible: false, padding: 4 } },
      },
    };
    const { spec: fixed, fixes } = autoFixSpec(spec);
    expect(fixed.elements.root.visible).toBe(false);
    expect(fixed.elements.root.props.visible).toBeUndefined();
    expect(fixed.elements.root.props.padding).toBe(4);
    expect(fixes).toContain(
      "Moved 'visible' from props to element level on 'root'",
    );
  });

  it("moves on from props to element level", () => {
    const binding = { click: { action: "doSomething" } };
    const spec: Spec = {
      root: "root",
      elements: {
        root: { type: "Box", props: { on: binding } },
      },
    };
    const { spec: fixed, fixes } = autoFixSpec(spec);
    expect(fixed.elements.root.on).toEqual(binding);
    expect(fixed.elements.root.props.on).toBeUndefined();
    expect(fixes.length).toBe(1);
  });

  it("moves repeat from props to element level", () => {
    const repeat = { source: "/items" };
    const spec: Spec = {
      root: "root",
      elements: {
        root: { type: "Box", props: { repeat } },
      },
    };
    const { spec: fixed } = autoFixSpec(spec);
    expect(fixed.elements.root.repeat).toEqual(repeat);
    expect(fixed.elements.root.props.repeat).toBeUndefined();
  });

  it("moves watch from props to element level", () => {
    const watch = { "/count": { action: "onCountChange" } };
    const spec: Spec = {
      root: "root",
      elements: {
        root: { type: "Box", props: { watch } },
      },
    };
    const { spec: fixed } = autoFixSpec(spec);
    expect(fixed.elements.root.watch).toEqual(watch);
    expect(fixed.elements.root.props.watch).toBeUndefined();
  });

  it("does not overwrite existing element-level keys", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Box",
          props: { visible: false },
          visible: true,
        },
      },
    };
    const { spec: fixed } = autoFixSpec(spec);
    // Existing element-level value should be preserved
    expect(fixed.elements.root.visible).toBe(true);
    // Props key should still be removed
    expect(fixed.elements.root.props.visible).toBeUndefined();
  });

  it("removes dead child references", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: { type: "Box", props: {}, children: ["child1", "ghost"] },
        child1: { type: "Box", props: {} },
      },
    };
    const { spec: fixed, fixes } = autoFixSpec(spec);
    expect(fixed.elements.root.children).toEqual(["child1"]);
    expect(fixes).toContain(
      "Removed missing child reference 'ghost' from 'root'",
    );
  });

  it("does not mutate the original spec", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: { type: "Box", props: { visible: true }, children: ["ghost"] },
      },
    };
    const originalProps = { ...spec.elements.root.props };
    autoFixSpec(spec);
    expect(spec.elements.root.props).toEqual(originalProps);
    expect(spec.elements.root.children).toEqual(["ghost"]);
  });

  it("handles spec with nothing to fix", () => {
    const spec = validSpec();
    const { spec: fixed, fixes } = autoFixSpec(spec);
    expect(fixes).toHaveLength(0);
    expect(fixed).toEqual(spec);
  });

  it("fixes multiple misplaced keys at once", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Box",
          props: {
            visible: true,
            on: { click: { action: "a" } },
            repeat: { source: "/items" },
            watch: { "/x": { action: "onXChange" } },
            padding: 4,
          },
        },
      },
    };
    const { spec: fixed, fixes } = autoFixSpec(spec);
    expect(fixed.elements.root.visible).toBe(true);
    expect(fixed.elements.root.on).toBeDefined();
    expect(fixed.elements.root.repeat).toBeDefined();
    expect(fixed.elements.root.watch).toBeDefined();
    expect(fixed.elements.root.props).toEqual({ padding: 4 });
    expect(fixes).toHaveLength(4);
  });
});

// =============================================================================
// formatSpecIssues
// =============================================================================

describe("formatSpecIssues", () => {
  it("returns 'No issues found.' for empty array", () => {
    expect(formatSpecIssues([])).toBe("No issues found.");
  });

  it("groups errors before warnings", () => {
    const output = formatSpecIssues([
      {
        code: "orphaned-element",
        message: "orphan",
        severity: "warning",
        elementKey: "x",
      },
      { code: "missing-root", message: "no root", severity: "error" },
    ]);
    const lines = output.split("\n");
    const errorLine = lines.findIndex((l) => l.startsWith("Errors"));
    const warningLine = lines.findIndex((l) => l.startsWith("Warnings"));
    expect(errorLine).toBeLessThan(warningLine);
  });

  it("includes element key in output", () => {
    const output = formatSpecIssues([
      {
        code: "unknown-component",
        message: "bad type",
        severity: "error",
        elementKey: "myEl",
      },
    ]);
    expect(output).toContain("[myEl]");
  });

  it("includes issue code in output", () => {
    const output = formatSpecIssues([
      { code: "missing-root", message: "no root", severity: "error" },
    ]);
    expect(output).toContain("missing-root");
  });
});
