import { describe, expect, it } from "vitest";
import {
  constrainCurvePoint,
  getCurvePath,
  getCurvePointAtX,
  insertCurvePoint,
  normalizeCurvePoints,
} from "./curve-geometry";

describe("editor curve geometry", () => {
  const tone = [
    { x: 0, y: 0 },
    { x: 0.35, y: 0.7 },
    { x: 1, y: 1 },
  ];

  it("uses natural endpoint conditions with neighbor-based smooth interior tangents", () => {
    expect(getCurvePointAtX(tone, 0.175, "smooth").y).toBeCloseTo(0.415625, 12);
    expect(getCurvePointAtX(tone, 0.675, "smooth").y).toBeCloseTo(0.915625, 12);
  });

  it("preserves existing monotone mappings", () => {
    const points = [
      { x: 0, y: 0 },
      { x: 0.12, y: 0.85 },
      { x: 1, y: 1 },
    ];
    const before = [
      [0.03, 0.263873809008511],
      [0.06, 0.5371104603863324],
      [0.12, 0.85],
      [0.3, 0.9162425364167007],
      [0.7, 0.9891689256681064],
      [0.95, 0.9997781810878565],
    ];
    for (const [x, y] of before)
      expect(getCurvePointAtX(points, x, "monotone").y).toBeCloseTo(y, 12);
  });

  it("draws the evaluated saturated curve instead of losing out-of-bounds segments", () => {
    const points = [
      { x: 0, y: 0 },
      { x: 0.61, y: 0.04 },
      { x: 0.67, y: 0.66 },
      { x: 1, y: 1 },
    ];
    const path = getCurvePath(points, "smooth");
    const vertices = [...path.matchAll(/[ML] ([\d.e+-]+) ([\d.e+-]+)/g)].map((match) => ({
      x: (Number(match[1]) - 18) / 232,
      y: (250 - Number(match[2])) / 232,
    }));
    expect(vertices.length).toBeGreaterThan(1);
    for (const vertex of vertices) {
      expect(vertex.y).toBeCloseTo(getCurvePointAtX(points, vertex.x, "smooth").y, 10);
      expect(vertex.y).toBeGreaterThanOrEqual(-1e-12);
      expect(vertex.y).toBeLessThanOrEqual(1 + 1e-12);
    }
    expect(
      vertices.some((point) => point.x > 0.1 && point.x < 0.4 && Math.abs(point.y) < 1e-12),
    ).toBe(true);
  });

  it("extends the endpoint values to both sides of the graph", () => {
    const points = [
      { x: 0.2, y: 0.3 },
      { x: 0.8, y: 0.7 },
    ];
    expect(getCurvePath(points, "smooth")).toMatch(/^M 18 /);
    expect(getCurvePath(points, "smooth")).toContain("L 250 ");
    expect(getCurvePointAtX(points, 0, "smooth")).toEqual({ x: 0, y: 0.3 });
    expect(getCurvePointAtX(points, 1, "smooth")).toEqual({ x: 1, y: 0.7 });
  });

  it("replaces the right endpoint without touching the left", () => {
    expect(
      insertCurvePoint(
        [
          { x: 0, y: 0 },
          { x: 1, y: 1 },
        ],
        { x: 1, y: 0.8 },
      ),
    ).toEqual({
      index: 1,
      points: [
        { x: 0, y: 0 },
        { x: 1, y: 0.8 },
      ],
    });
  });

  it("normalizes duplicate x values deterministically without mutating the input", () => {
    const points = [
      { x: 1.1, y: 1.2 },
      { x: 0.5, y: 0.2 },
      { x: -1, y: -1 },
      { x: 0.5, y: 0.8 },
    ];
    expect(normalizeCurvePoints(points)).toEqual([
      { x: 0, y: 0 },
      { x: 0.5, y: 0.8 },
      { x: 1, y: 1 },
    ]);
    expect(points[0]).toEqual({ x: 1.1, y: 1.2 });
  });

  it("keeps dragged points between closely spaced neighbors", () => {
    const points = [0, 0.49, 0.495, 0.5, 1].map((x) => ({ x, y: x }));
    const moved = constrainCurvePoint(points, 2, { x: 0.9, y: 0.8 });
    expect(moved.x).toBeGreaterThan(0.49);
    expect(moved.x).toBeLessThan(0.5);
  });
});
