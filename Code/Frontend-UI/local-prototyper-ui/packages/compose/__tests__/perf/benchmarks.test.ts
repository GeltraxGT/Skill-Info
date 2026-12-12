import { describe, it, expect } from "vitest";
import { z } from "zod";
import type { Spec, UIElement } from "../../src/core/types";
import {
  traverseSpec,
  collectStatePaths,
  getSpecStats,
  resolveElementProps,
  createStateStore,
  flattenToPointers,
  createStreamCompiler,
  validateSpec,
} from "../../src/core";
import type { PropResolutionContext } from "../../src/core";
import { specToJSX } from "../../src/codegen";
import {
  defineCatalog,
  defineComponent,
  buildSystemPrompt,
} from "../../src/catalog";

// =============================================================================
// Benchmark helper
// =============================================================================

function benchmark(fn: () => void, targetMs: number, iterations = 10): number {
  const times: number[] = [];
  fn();
  fn(); // warmup
  for (let i = 0; i < iterations; i++) {
    const start = performance.now();
    fn();
    times.push(performance.now() - start);
  }
  times.sort((a, b) => a - b);
  const median = times[Math.floor(times.length / 2)]!;
  expect(median).toBeLessThan(targetMs * 2); // 2x safety margin
  return median;
}

// =============================================================================
// Spec generator helpers
// =============================================================================

/**
 * Generate a flat spec with N elements in a tree structure.
 * Each non-leaf element gets up to `fanout` children.
 */
function generateSpec(
  count: number,
  options: {
    fanout?: number;
    withState?: boolean;
    stateRefCount?: number;
  } = {},
): Spec {
  const fanout = options.fanout ?? 3;
  const elements: Record<string, UIElement> = {};
  const state: Record<string, unknown> = {};
  const keys: string[] = [];

  // Generate element keys
  for (let i = 0; i < count; i++) {
    keys.push(`el-${i}`);
  }

  // Build tree structure
  for (let i = 0; i < count; i++) {
    const childStart = i * fanout + 1;
    const children: string[] = [];
    for (let c = childStart; c < childStart + fanout && c < count; c++) {
      children.push(keys[c]!);
    }

    const props: Record<string, unknown> = {
      label: `Element ${i}`,
      className: "flex items-center gap-2",
    };

    // Add $state references to some elements
    if (
      options.withState &&
      options.stateRefCount &&
      i < options.stateRefCount
    ) {
      props.value = { $state: `/field${i}` };
      state[`field${i}`] = `value-${i}`;
    }

    elements[keys[i]!] = {
      type:
        i % 5 === 0
          ? "Container"
          : i % 5 === 1
            ? "Button"
            : i % 5 === 2
              ? "Text"
              : i % 5 === 3
                ? "Input"
                : "Card",
      props,
      children: children.length > 0 ? children : undefined,
    };
  }

  if (options.withState) {
    for (let i = 0; i < (options.stateRefCount ?? 10); i++) {
      state[`field${i}`] = `value-${i}`;
    }
  }

  return { root: keys[0]!, elements, state };
}

/**
 * Build a catalog with N components for buildSystemPrompt benchmark.
 */
function buildLargeCatalog(componentCount: number) {
  const components: Record<string, ReturnType<typeof defineComponent>> = {};
  for (let i = 0; i < componentCount; i++) {
    components[`Component${i}`] = defineComponent({
      description: `A test component number ${i} that does interesting things`,
      props: z.object({
        label: z.string().optional().describe("Display label"),
        variant: z.enum(["default", "primary", "secondary"]).optional(),
        size: z.enum(["sm", "md", "lg"]).optional(),
        disabled: z.boolean().optional(),
      }),
      events: ["click", "change"],
      slots: ["content", "header"],
      example: { label: `Example ${i}`, variant: "default" },
    });
  }
  return defineCatalog({ components });
}

// =============================================================================
// Benchmarks
// =============================================================================

describe("Performance benchmarks", () => {
  // ---- 1. traverseSpec — 100 elements — < 1ms ----
  it("traverseSpec — 100 elements — < 1ms", () => {
    const spec = generateSpec(100);
    const median = benchmark(() => {
      let count = 0;
      traverseSpec(spec, () => {
        count++;
      });
      expect(count).toBeGreaterThan(0);
    }, 1);
    expect(median).toBeLessThan(2); // 2x margin
  });

  // ---- 2. traverseSpec — 500 elements — < 5ms ----
  it("traverseSpec — 500 elements — < 5ms", () => {
    const spec = generateSpec(500);
    const median = benchmark(() => {
      let count = 0;
      traverseSpec(spec, () => {
        count++;
      });
      expect(count).toBeGreaterThan(0);
    }, 5);
    expect(median).toBeLessThan(10);
  });

  // ---- 3. collectStatePaths — 100 elements with 50 state refs — < 2ms ----
  it("collectStatePaths — 100 elements with 50 state refs — < 2ms", () => {
    const spec = generateSpec(100, { withState: true, stateRefCount: 50 });
    const median = benchmark(() => {
      const paths = collectStatePaths(spec);
      expect(paths.size).toBeGreaterThan(0);
    }, 2);
    expect(median).toBeLessThan(4);
  });

  // ---- 4. getSpecStats — 100 elements — < 3ms ----
  it("getSpecStats — 100 elements — < 3ms", () => {
    const spec = generateSpec(100, { withState: true, stateRefCount: 20 });
    const median = benchmark(() => {
      const stats = getSpecStats(spec);
      expect(stats.elementCount).toBe(100);
    }, 3);
    expect(median).toBeLessThan(6);
  });

  // ---- 5. resolveElementProps — 20 static props — < 0.1ms, same ref ----
  it("resolveElementProps — 20 static props — < 0.1ms, same ref", () => {
    const props: Record<string, unknown> = {};
    for (let i = 0; i < 20; i++) {
      props[`prop${i}`] = `value-${i}`;
    }
    const ctx: PropResolutionContext = { stateModel: {} };

    const median = benchmark(() => {
      const result = resolveElementProps(props, ctx);
      // Same-ref optimization: static props should return the same object
      expect(result).toBe(props);
    }, 0.1);
    expect(median).toBeLessThan(0.2);
  });

  // ---- 6. resolveElementProps — 20 props, 5 with $state — < 0.2ms ----
  it("resolveElementProps — 20 props, 5 with $state — < 0.2ms", () => {
    const stateModel: Record<string, unknown> = {};
    const props: Record<string, unknown> = {};
    for (let i = 0; i < 20; i++) {
      if (i < 5) {
        props[`prop${i}`] = { $state: `/field${i}` };
        stateModel[`field${i}`] = `resolved-${i}`;
      } else {
        props[`prop${i}`] = `static-${i}`;
      }
    }
    const ctx: PropResolutionContext = { stateModel };

    const median = benchmark(() => {
      const result = resolveElementProps(props, ctx);
      expect(result).not.toBe(props); // New object since some props are dynamic
      expect(result.prop0).toBe("resolved-0");
    }, 0.2);
    expect(median).toBeLessThan(0.4);
  });

  // ---- 7. resolveElementProps — 1000 calls on static props — < 50ms total, all same ref ----
  it("resolveElementProps — 1000 calls on static props — < 50ms total, all same ref", () => {
    const props: Record<string, unknown> = {};
    for (let i = 0; i < 20; i++) {
      props[`prop${i}`] = `value-${i}`;
    }
    const ctx: PropResolutionContext = { stateModel: {} };

    const median = benchmark(() => {
      for (let i = 0; i < 1000; i++) {
        const result = resolveElementProps(props, ctx);
        // Verify same-ref optimization on first and last iteration
        if (i === 0 || i === 999) {
          expect(result).toBe(props);
        }
      }
    }, 50);
    expect(median).toBeLessThan(100);
  });

  // ---- 8. Stream compiler — 500 JSONL patches — < 50ms total ----
  it("Stream compiler — 500 JSONL patches — < 50ms total", () => {
    // Pre-generate the patch lines
    const lines: string[] = [];
    for (let i = 0; i < 500; i++) {
      lines.push(
        JSON.stringify({
          op: "add",
          path: `/elements/el-${i}`,
          value: { type: "Text", props: { content: `Item ${i}` } },
        }),
      );
    }
    const chunk = lines.join("\n") + "\n";

    const median = benchmark(() => {
      const compiler = createStreamCompiler();
      // Push root first
      compiler.push(
        JSON.stringify({ op: "add", path: "/root", value: "el-0" }) + "\n",
      );
      const result = compiler.push(chunk);
      expect(result).not.toBeNull();
      expect(Object.keys(result!.elements).length).toBe(500);
    }, 50);
    expect(median).toBeLessThan(100);
  });

  // ---- 9. Stream compiler — 10 large chunks (1000 lines each) — < 200ms total ----
  it("Stream compiler — 10 large chunks (1000 lines each) — < 200ms total", () => {
    // Pre-generate 10 chunks of 1000 lines each
    const chunks: string[] = [];
    for (let c = 0; c < 10; c++) {
      const lines: string[] = [];
      for (let i = 0; i < 1000; i++) {
        const idx = c * 1000 + i;
        lines.push(
          JSON.stringify({
            op: "add",
            path: `/elements/el-${idx}`,
            value: { type: "Text", props: { content: `Item ${idx}` } },
          }),
        );
      }
      chunks.push(lines.join("\n") + "\n");
    }

    const median = benchmark(() => {
      const compiler = createStreamCompiler();
      compiler.push(
        JSON.stringify({ op: "add", path: "/root", value: "el-0" }) + "\n",
      );
      let result = null;
      for (const chunk of chunks) {
        result = compiler.push(chunk) ?? result;
      }
      expect(result).not.toBeNull();
      expect(Object.keys(result!.elements).length).toBe(10000);
    }, 200);
    expect(median).toBeLessThan(400);
  });

  // ---- 10. 1000 sequential set() calls on state store — < 100ms, 1000 notifications ----
  it("1000 sequential set() calls on state store — < 100ms, 1000 notifications", () => {
    const median = benchmark(() => {
      const store = createStateStore({ counter: -1 });
      let notifyCount = 0;
      store.subscribe(() => {
        notifyCount++;
      });

      for (let i = 0; i < 1000; i++) {
        store.set("/counter", i);
      }

      // All 1000 calls should trigger notifications (values are different each time)
      // Initial value is -1, so set(0) through set(999) are all changes = 1000 notifications
      expect(notifyCount).toBe(1000);
    }, 100);
    expect(median).toBeLessThan(200);
  });

  // ---- 11. flattenToPointers — 100-key nested object — < 2ms ----
  it("flattenToPointers — 100-key nested object — < 2ms", () => {
    // Build a nested object with ~100 leaf keys
    const nested: Record<string, unknown> = {};
    for (let i = 0; i < 10; i++) {
      const group: Record<string, unknown> = {};
      for (let j = 0; j < 10; j++) {
        group[`field${j}`] = `value-${i}-${j}`;
      }
      nested[`group${i}`] = group;
    }

    const median = benchmark(() => {
      const result = flattenToPointers(nested);
      // Should have 100 leaf entries
      expect(Object.keys(result).length).toBe(100);
    }, 2);
    expect(median).toBeLessThan(4);
  });

  // ---- 12. specToJSX — 50-element spec — < 10ms ----
  it("specToJSX — 50-element spec — < 10ms", () => {
    const spec = generateSpec(50);
    const median = benchmark(() => {
      const jsx = specToJSX(spec);
      expect(jsx.length).toBeGreaterThan(0);
      expect(jsx).toContain("export function");
    }, 10);
    expect(median).toBeLessThan(20);
  });

  // ---- 13. buildSystemPrompt with full catalog — < 5ms ----
  it("buildSystemPrompt with full catalog — < 5ms", () => {
    // Build a realistic catalog with 30 components (similar to the actual prototyper catalog)
    const catalog = buildLargeCatalog(30);

    const median = benchmark(() => {
      const prompt = buildSystemPrompt(catalog);
      expect(prompt.length).toBeGreaterThan(0);
      expect(prompt).toContain("AVAILABLE COMPONENTS");
    }, 5);
    expect(median).toBeLessThan(10);
  });

  // ---- 14. validateSpec — 100-element spec — < 5ms ----
  it("validateSpec — 100-element spec — < 5ms", () => {
    const spec = generateSpec(100);
    const median = benchmark(() => {
      const result = validateSpec(spec);
      // Should be valid (no catalog provided, so no unknown-component errors)
      expect(result.valid).toBe(true);
    }, 5);
    expect(median).toBeLessThan(10);
  });
});
