import { describe, expect, it } from "vitest";
import { createStreamCompiler } from "@prototyperco/compose/core";
import { cloneSpecForRender } from "../components/compose/demo";

describe("cloneSpecForRender", () => {
  it("detaches nested streamed state so renderer updates can observe new references", () => {
    const compiler = createStreamCompiler();

    const first = compiler.push(
      '{"op":"add","path":"/state/stats","value":{"revenue":"48,250"}}\n',
    );
    expect(first).not.toBeNull();

    const second = compiler.push(
      '{"op":"add","path":"/state/stats/orders","value":"1,102"}\n',
    );
    expect(second).not.toBeNull();
    const firstStats = (first!.state?.stats as Record<string, unknown>) ?? null;
    const secondStats =
      (second!.state?.stats as Record<string, unknown>) ?? null;
    expect(secondStats).toBe(firstStats);

    const cloned = cloneSpecForRender(second!);
    const clonedStats =
      (cloned.state?.stats as Record<string, unknown> | undefined) ?? null;

    expect(cloned).toEqual(second);
    expect(cloned.state).not.toBe(second!.state);
    expect(clonedStats).not.toBe(secondStats);
    expect(clonedStats).toEqual({
      revenue: "48,250",
      orders: "1,102",
    });
  });
});
