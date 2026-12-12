import { describe, it, expect } from "vitest";
import {
  traverseSpec,
  collectUsedComponents,
  collectStatePaths,
  collectActions,
  findElements,
  getAncestors,
  findOrphanedElements,
  getSpecStats,
} from "../../src/core/analysis";
import type { Spec } from "../../src/core/types";

// =============================================================================
// Helpers
// =============================================================================

/** A rich spec used across multiple tests. */
function richSpec(): Spec {
  return {
    root: "root",
    elements: {
      root: {
        type: "Container",
        props: {},
        children: ["child1", "child2"],
      },
      child1: {
        type: "Button",
        props: { label: { $state: "/buttonLabel" } },
        on: {
          click: {
            action: "setState",
            params: { path: "/count", value: 1 },
          },
        },
      },
      child2: {
        type: "Text",
        props: { content: { $bindState: "/name" } },
        visible: { $state: "/showText" },
        watch: { "/count": { action: "validate" } },
      },
    },
    state: { count: 0, name: "World", showText: true, buttonLabel: "Click" },
  };
}

// =============================================================================
// traverseSpec
// =============================================================================

describe("traverseSpec", () => {
  it("visits all reachable elements in DFS order", () => {
    const visited: string[] = [];
    traverseSpec(richSpec(), (_el, key) => {
      visited.push(key);
    });
    expect(visited).toEqual(["root", "child1", "child2"]);
  });

  it("provides correct depth values", () => {
    const depths: Record<string, number> = {};
    traverseSpec(richSpec(), (_el, key, depth) => {
      depths[key] = depth;
    });
    expect(depths).toEqual({ root: 0, child1: 1, child2: 1 });
  });

  it("skips subtree when visitor returns false", () => {
    const spec: Spec = {
      root: "a",
      elements: {
        a: { type: "Box", props: {}, children: ["b", "c"] },
        b: { type: "Box", props: {}, children: ["d"] },
        c: { type: "Text", props: {} },
        d: { type: "Text", props: {} },
      },
    };
    const visited: string[] = [];
    traverseSpec(spec, (_el, key) => {
      visited.push(key);
      if (key === "b") return false;
    });
    expect(visited).toEqual(["a", "b", "c"]);
  });

  it("handles missing child elements gracefully", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: { type: "Box", props: {}, children: ["exists", "missing"] },
        exists: { type: "Text", props: {} },
      },
    };
    const visited: string[] = [];
    traverseSpec(spec, (_el, key) => {
      visited.push(key);
    });
    expect(visited).toEqual(["root", "exists"]);
  });

  it("handles empty spec with no root", () => {
    const spec: Spec = { root: "", elements: {} };
    const visited: string[] = [];
    traverseSpec(spec, (_el, key) => {
      visited.push(key);
    });
    expect(visited).toEqual([]);
  });
});

// =============================================================================
// collectUsedComponents
// =============================================================================

describe("collectUsedComponents", () => {
  it("returns all unique component types", () => {
    const types = collectUsedComponents(richSpec());
    expect(types).toEqual(new Set(["Container", "Button", "Text"]));
  });

  it("deduplicates repeated types", () => {
    const spec: Spec = {
      root: "a",
      elements: {
        a: { type: "Box", props: {}, children: ["b", "c"] },
        b: { type: "Box", props: {} },
        c: { type: "Box", props: {} },
      },
    };
    expect(collectUsedComponents(spec)).toEqual(new Set(["Box"]));
  });
});

// =============================================================================
// collectStatePaths
// =============================================================================

describe("collectStatePaths", () => {
  it("collects $state and $bindState from props", () => {
    const paths = collectStatePaths(richSpec());
    expect(paths.has("/buttonLabel")).toBe(true);
    expect(paths.has("/name")).toBe(true);
  });

  it("collects paths from visibility conditions", () => {
    const paths = collectStatePaths(richSpec());
    expect(paths.has("/showText")).toBe(true);
  });

  it("collects watch keys", () => {
    const paths = collectStatePaths(richSpec());
    expect(paths.has("/count")).toBe(true);
  });

  it("collects repeat source paths", () => {
    const spec: Spec = {
      root: "list",
      elements: {
        list: {
          type: "List",
          props: {},
          repeat: { source: "/items", itemKey: "id" },
        },
      },
    };
    const paths = collectStatePaths(spec);
    expect(paths.has("/items")).toBe(true);
  });

  it("collects nested $state in action params", () => {
    const spec: Spec = {
      root: "btn",
      elements: {
        btn: {
          type: "Button",
          props: {},
          on: {
            click: {
              action: "submit",
              params: { deep: { nested: { $state: "/deep/path" } } },
            },
          },
        },
      },
    };
    const paths = collectStatePaths(spec);
    expect(paths.has("/deep/path")).toBe(true);
  });

  it("collects paths from $and / $or visibility conditions", () => {
    const spec: Spec = {
      root: "el",
      elements: {
        el: {
          type: "Box",
          props: {},
          visible: {
            $or: [
              { $state: "/a" },
              { $and: [{ $state: "/b" }, { $state: "/c" }] },
            ],
          },
        },
      },
    };
    const paths = collectStatePaths(spec);
    expect(paths).toEqual(new Set(["/a", "/b", "/c"]));
  });

  it("collects paths from watch action params", () => {
    const spec: Spec = {
      root: "el",
      elements: {
        el: {
          type: "Input",
          props: {},
          watch: {
            "/watched": {
              action: "sync",
              params: { target: { $state: "/syncTarget" } },
            },
          },
        },
      },
    };
    const paths = collectStatePaths(spec);
    expect(paths.has("/watched")).toBe(true);
    expect(paths.has("/syncTarget")).toBe(true);
  });

  it("handles array action bindings in on", () => {
    const spec: Spec = {
      root: "btn",
      elements: {
        btn: {
          type: "Button",
          props: {},
          on: {
            click: [
              { action: "a", params: { x: { $state: "/p1" } } },
              { action: "b", params: { y: { $state: "/p2" } } },
            ],
          },
        },
      },
    };
    const paths = collectStatePaths(spec);
    expect(paths.has("/p1")).toBe(true);
    expect(paths.has("/p2")).toBe(true);
  });
});

// =============================================================================
// collectActions
// =============================================================================

describe("collectActions", () => {
  it("collects actions from on and watch bindings", () => {
    const actions = collectActions(richSpec());
    expect(actions).toEqual(new Set(["setState", "validate"]));
  });

  it("collects actions from array bindings", () => {
    const spec: Spec = {
      root: "btn",
      elements: {
        btn: {
          type: "Button",
          props: {},
          on: {
            click: [{ action: "first" }, { action: "second" }],
          },
          watch: {
            "/x": [{ action: "third" }, { action: "fourth" }],
          },
        },
      },
    };
    const actions = collectActions(spec);
    expect(actions).toEqual(new Set(["first", "second", "third", "fourth"]));
  });
});

// =============================================================================
// findElements
// =============================================================================

describe("findElements", () => {
  it("finds elements matching a type predicate", () => {
    const results = findElements(richSpec(), (el) => el.type === "Button");
    expect(results).toHaveLength(1);
    expect(results[0].key).toBe("child1");
  });

  it("returns empty array when nothing matches", () => {
    const results = findElements(richSpec(), (el) => el.type === "NonExistent");
    expect(results).toHaveLength(0);
  });

  it("can match by key", () => {
    const results = findElements(richSpec(), (_el, key) => key === "root");
    expect(results).toHaveLength(1);
    expect(results[0].element.type).toBe("Container");
  });
});

// =============================================================================
// getAncestors
// =============================================================================

describe("getAncestors", () => {
  it("returns ancestor chain for a child element", () => {
    const ancestors = getAncestors(richSpec(), "child1");
    expect(ancestors).toEqual(["root"]);
  });

  it("returns empty array for the root element", () => {
    const ancestors = getAncestors(richSpec(), "root");
    expect(ancestors).toEqual([]);
  });

  it("returns full chain for deeply nested element", () => {
    const spec: Spec = {
      root: "a",
      elements: {
        a: { type: "Box", props: {}, children: ["b"] },
        b: { type: "Box", props: {}, children: ["c"] },
        c: { type: "Box", props: {}, children: ["d"] },
        d: { type: "Text", props: {} },
      },
    };
    expect(getAncestors(spec, "d")).toEqual(["a", "b", "c"]);
  });

  it("returns empty array for non-existent element", () => {
    expect(getAncestors(richSpec(), "nonexistent")).toEqual([]);
  });
});

// =============================================================================
// findOrphanedElements
// =============================================================================

describe("findOrphanedElements", () => {
  it("returns empty array when all elements are reachable", () => {
    expect(findOrphanedElements(richSpec())).toEqual([]);
  });

  it("detects orphaned elements", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: { type: "Box", props: {} },
        orphan1: { type: "Text", props: {} },
        orphan2: { type: "Button", props: {} },
      },
    };
    const orphans = findOrphanedElements(spec);
    expect(orphans).toContain("orphan1");
    expect(orphans).toContain("orphan2");
    expect(orphans).toHaveLength(2);
  });
});

// =============================================================================
// getSpecStats
// =============================================================================

describe("getSpecStats", () => {
  it("computes correct stats for a rich spec", () => {
    const stats = getSpecStats(richSpec());
    expect(stats.elementCount).toBe(3);
    expect(stats.componentTypes).toBe(3);
    expect(stats.maxDepth).toBe(1);
    expect(stats.hasVisibility).toBe(true);
    expect(stats.hasWatch).toBe(true);
    expect(stats.hasRepeat).toBe(false);
    expect(stats.hasValidation).toBe(false);
    expect(stats.actionCount).toBe(2);
    expect(stats.statePathCount).toBeGreaterThanOrEqual(3);
  });

  it("detects validation flag", () => {
    const spec: Spec = {
      root: "field",
      elements: {
        field: {
          type: "Input",
          props: {
            validation: {
              checks: [{ validator: "required", message: "Required" }],
            },
          },
        },
      },
    };
    const stats = getSpecStats(spec);
    expect(stats.hasValidation).toBe(true);
  });

  it("detects repeat flag", () => {
    const spec: Spec = {
      root: "list",
      elements: {
        list: {
          type: "List",
          props: {},
          repeat: { source: "/items" },
        },
      },
    };
    const stats = getSpecStats(spec);
    expect(stats.hasRepeat).toBe(true);
  });

  it("computes max depth for nested tree", () => {
    const spec: Spec = {
      root: "a",
      elements: {
        a: { type: "Box", props: {}, children: ["b"] },
        b: { type: "Box", props: {}, children: ["c"] },
        c: { type: "Text", props: {} },
      },
    };
    const stats = getSpecStats(spec);
    expect(stats.maxDepth).toBe(2);
  });
});
