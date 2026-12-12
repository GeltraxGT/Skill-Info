import { describe, expect, it } from "vitest";
import { createCurveEvaluator, type CurveInterpolation } from "./curve";

describe("shared curve evaluator", () => {
  it.each(["smooth", "monotone"] as const)(
    "handles identity, constants and endpoint extensions in %s",
    (mode) => {
      const identity = createCurveEvaluator(
        [
          { x: 0, y: 0 },
          { x: 1, y: 1 },
        ],
        mode,
      );
      for (const x of [0, 0.001, 0.3, 0.9, 1]) expect(identity(x)).toBeCloseTo(x, 12);
      expect(identity(-5)).toBe(0);
      expect(identity(5)).toBe(1);
      expect(createCurveEvaluator([], mode)(0.5)).toBe(0);
      const constant = createCurveEvaluator([{ x: 0.5, y: 0.4 }], mode);
      expect([constant(0), constant(0.5), constant(1)]).toEqual([0.4, 0.4, 0.4]);
    },
  );

  it.each(["smooth", "monotone"] as const)(
    "passes through knots with continuous slope in %s",
    (mode) => {
      const points = [
        { x: 0, y: 0.1 },
        { x: 0.3, y: 0.35 },
        { x: 0.7, y: 0.8 },
        { x: 1, y: 0.9 },
      ];
      const evaluate = createCurveEvaluator(points, mode);
      for (const point of points) expect(evaluate(point.x)).toBeCloseTo(point.y, 12);
      const h = 1e-6;
      for (const { x } of points.slice(1, -1)) {
        expect((evaluate(x) - evaluate(x - h)) / h).toBeCloseTo(
          (evaluate(x + h) - evaluate(x)) / h,
          4,
        );
      }
    },
  );

  it("keeps monotone data ordered without imposing order on authored nonmonotone points", () => {
    const points = [
      { x: 0, y: 0 },
      { x: 0.61, y: 0.04 },
      { x: 0.67, y: 0.66 },
      { x: 1, y: 1 },
    ];
    const evaluate = createCurveEvaluator(points, "monotone");
    let previous = 0;
    for (let i = 0; i <= 1000; i++) {
      const value = evaluate(i / 1000);
      expect(value).toBeGreaterThanOrEqual(previous - 1e-12);
      previous = value;
    }
    const reversed = createCurveEvaluator(
      [
        { x: 0, y: 1 },
        { x: 0.5, y: 0.2 },
        { x: 1, y: 0.8 },
      ],
      "monotone",
    );
    expect(reversed(0.5)).toBe(0.2);
  });

  it("owns an immutable normalized snapshot and samples arbitrarily ordered inputs", () => {
    const points = [
      { x: 1, y: 1 },
      { x: 0, y: 0 },
    ];
    const evaluate = createCurveEvaluator(points, "smooth");
    points[0].y = 0;
    expect([evaluate(0.9), evaluate(0.1), evaluate(0.9)]).toEqual([0.9, 0.1, 0.9]);
  });

  it("rejects non-finite coordinates and NaN input explicitly", () => {
    expect(() => createCurveEvaluator([{ x: NaN, y: 0 }], "smooth")).toThrow(RangeError);
    expect(() => createCurveEvaluator([{ x: 0, y: Infinity }], "smooth")).toThrow(RangeError);
    expect(() => createCurveEvaluator([], "smooth")(NaN)).toThrow(RangeError);
  });

  it("keeps finite imported coordinates safe even at subnormal input spacing", () => {
    const points = [
      { x: 0, y: 0 },
      { x: 5e-324, y: 0.5 },
      { x: 1e-323, y: 0.7 },
      { x: 1, y: 1 },
    ];
    const evaluate = createCurveEvaluator(points, "smooth");
    for (const point of points) expect(evaluate(point.x)).toBe(point.y);
  });

  it.each(["smooth", "monotone"] as CurveInterpolation[])(
    "keeps tightly spaced normalized points finite in %s",
    (mode) => {
      const evaluate = createCurveEvaluator(
        [
          { x: 0, y: 0 },
          { x: 0.5, y: 0.1 },
          { x: 0.50000001, y: 0.9 },
          { x: 1, y: 1 },
        ],
        mode,
      );
      for (const x of [0.49, 0.5, 0.500000005, 0.50000001, 0.51]) {
        expect(Number.isFinite(evaluate(x))).toBe(true);
        expect(evaluate(x)).toBeGreaterThanOrEqual(0);
        expect(evaluate(x)).toBeLessThanOrEqual(1);
      }
    },
  );
});
