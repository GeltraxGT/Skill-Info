import { describe, expect, it } from "vitest";
import { createStreamCompiler } from "@prototyperco/compose/core";
import { getSequenceById } from "../components/compose/demo-sequences";

function compileSequence(id: string) {
  const sequence = getSequenceById(id);
  expect(sequence).toBeDefined();

  const compiler = createStreamCompiler();
  let spec = null;

  for (const entry of sequence!.patches) {
    spec = compiler.push(`${JSON.stringify(entry.patch)}\n`) ?? spec;
  }

  expect(spec).not.toBeNull();
  return spec!;
}

describe("homepage compose demo sequences", () => {
  it("renders pricing comparison in responsive columns instead of a layout-only card", () => {
    const spec = compileSequence("pricing");

    expect(spec.elements.root?.type).toBe("Stack");
    expect(spec.elements["plans-columns"]?.type).toBe("Columns");
    expect(spec.elements.root?.children).toContain("plans-columns");
    expect(spec.elements["plans-columns"]?.children).toEqual([
      "basic-card",
      "pro-card",
      "ent-card",
    ]);
  });

  it("renders the sales dashboard stats and target summary in dedicated layout containers", () => {
    const spec = compileSequence("dashboard");

    expect(spec.elements.root?.type).toBe("Stack");
    expect(spec.elements["stats-columns"]?.type).toBe("Columns");
    expect(spec.elements.root?.children).toContain("stats-columns");
    expect(spec.elements["stats-columns"]?.children).toEqual([
      "revenue-card",
      "orders-card",
      "customers-card",
    ]);
    expect(spec.elements["target-card"]?.type).toBe("Card");
    expect(spec.elements["target-card"]?.children).toEqual([
      "target-progress",
      "target-badge",
    ]);
  });
});
