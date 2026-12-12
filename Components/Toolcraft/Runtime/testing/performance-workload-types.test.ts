import { describe, expect, expectTypeOf, it } from "vitest";

import {
  TOOLCRAFT_PERFORMANCE_PROFILE_NAMES,
  defineToolcraftPerformance,
  isToolcraftPerformanceProfileName,
  type ToolcraftEnvelopePerformanceConfig,
  type ToolcraftPerformanceProfileName,
  type ToolcraftWorkloadDimension,
  type ToolcraftWorkloadEnvelope,
  type ToolcraftWorkloadSource,
} from "./performance";

describe("Toolcraft performance workload types", () => {
  it("requires a workload envelope in the canonical config", () => {
    const source: ToolcraftWorkloadSource = {
      kind: "schema-target",
      target: "render.count",
      workloadBoundary: "maximum",
    };
    const dimension: ToolcraftWorkloadDimension = {
      defaultValue: 1,
      id: "output-units",
      interactiveMax: 100,
      mapping: "direct",
      source,
      unit: "units",
    };
    const envelope: ToolcraftWorkloadEnvelope = {
      dimensions: [dimension],
    };

    const config = defineToolcraftPerformance({
      rendererStrategy: "canvas-2d",
      scenarios: [],
      usesCustomRenderer: true,
      workloadEnvelope: envelope,
    });

    expect(config.workloadEnvelope).toBe(envelope);
    expect("rendererWorkload" in config).toBe(false);
    expect("workloadTargets" in config).toBe(false);
    expectTypeOf(config).toMatchTypeOf<ToolcraftEnvelopePerformanceConfig>();
    expectTypeOf(config.rendererStrategy).toEqualTypeOf<"canvas-2d">();
  });

  it("exposes exactly the supported performance profile names", () => {
    expect(TOOLCRAFT_PERFORMANCE_PROFILE_NAMES).toEqual([
      "interactive-continuous",
      "interactive-discrete",
      "batch-responsive",
      "initial-render",
    ]);
    expect(isToolcraftPerformanceProfileName("interactive-continuous")).toBe(
      true,
    );
    expect(isToolcraftPerformanceProfileName("custom-profile")).toBe(false);
    expectTypeOf<ToolcraftPerformanceProfileName>().toEqualTypeOf<
      | "interactive-continuous"
      | "interactive-discrete"
      | "batch-responsive"
      | "initial-render"
    >();
  });
});
