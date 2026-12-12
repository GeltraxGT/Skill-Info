import { describe, it, expect } from "vitest";
import { visibility, evaluateVisibility } from "../../src/core/visibility";
import type { VisibilityContext } from "../../src/core/visibility";

describe("visibility helpers", () => {
  describe("constants", () => {
    it("always is true", () => {
      expect(visibility.always).toBe(true);
    });

    it("never is false", () => {
      expect(visibility.never).toBe(false);
    });
  });

  describe("state-based", () => {
    it("when creates state condition", () => {
      expect(visibility.when("/x")).toEqual({ $state: "/x" });
    });

    it("unless creates negated state condition", () => {
      expect(visibility.unless("/x")).toEqual({ $state: "/x", not: true });
    });

    it("eq creates equality condition", () => {
      expect(visibility.eq("/tab", "home")).toEqual({
        $state: "/tab",
        eq: "home",
      });
    });

    it("neq creates inequality condition", () => {
      expect(visibility.neq("/tab", "home")).toEqual({
        $state: "/tab",
        neq: "home",
      });
    });

    it("gt accepts ComparisonValue (number)", () => {
      expect(visibility.gt("/count", 5)).toEqual({ $state: "/count", gt: 5 });
    });

    it("gt accepts ComparisonValue ($state ref)", () => {
      expect(visibility.gt("/count", { $state: "/max" })).toEqual({
        $state: "/count",
        gt: { $state: "/max" },
      });
    });

    it("gte/lt/lte work similarly", () => {
      expect(visibility.gte("/x", 10)).toEqual({ $state: "/x", gte: 10 });
      expect(visibility.lt("/x", 3)).toEqual({ $state: "/x", lt: 3 });
      expect(visibility.lte("/x", 7)).toEqual({ $state: "/x", lte: 7 });
    });
  });

  describe("logical", () => {
    it("and creates $and condition", () => {
      const c1 = visibility.when("/a");
      const c2 = visibility.eq("/b", "x");
      expect(visibility.and(c1, c2)).toEqual({ $and: [c1, c2] });
    });

    it("or creates $or condition", () => {
      const c1 = visibility.when("/a");
      const c2 = visibility.when("/b");
      expect(visibility.or(c1, c2)).toEqual({ $or: [c1, c2] });
    });
  });

  describe("item-based", () => {
    it("item.when creates item condition", () => {
      expect(visibility.item.when("completed")).toEqual({ $item: "completed" });
    });

    it("item.unless creates negated item condition", () => {
      expect(visibility.item.unless("hidden")).toEqual({
        $item: "hidden",
        not: true,
      });
    });

    it("item.eq creates item equality condition", () => {
      expect(visibility.item.eq("status", "done")).toEqual({
        $item: "status",
        eq: "done",
      });
    });

    it("item.neq creates item inequality condition", () => {
      expect(visibility.item.neq("status", "pending")).toEqual({
        $item: "status",
        neq: "pending",
      });
    });

    it("item.gt/gte/lt/lte work", () => {
      expect(visibility.item.gt("score", 90)).toEqual({
        $item: "score",
        gt: 90,
      });
      expect(visibility.item.gte("score", 80)).toEqual({
        $item: "score",
        gte: 80,
      });
      expect(visibility.item.lt("age", 18)).toEqual({ $item: "age", lt: 18 });
      expect(visibility.item.lte("age", 65)).toEqual({ $item: "age", lte: 65 });
    });
  });

  describe("index-based", () => {
    it("index.eq creates index condition", () => {
      expect(visibility.index.eq(0)).toEqual({ $index: true, eq: 0 });
    });

    it("index.neq creates index condition", () => {
      expect(visibility.index.neq(0)).toEqual({ $index: true, neq: 0 });
    });

    it("index.lt creates index condition", () => {
      expect(visibility.index.lt(3)).toEqual({ $index: true, lt: 3 });
    });

    it("index.lte creates index condition", () => {
      expect(visibility.index.lte(5)).toEqual({ $index: true, lte: 5 });
    });

    it("index.gt creates index condition", () => {
      expect(visibility.index.gt(0)).toEqual({ $index: true, gt: 0 });
    });

    it("index.gte creates index condition", () => {
      expect(visibility.index.gte(1)).toEqual({ $index: true, gte: 1 });
    });
  });

  describe("evaluation integration", () => {
    it("item conditions evaluate correctly", () => {
      const ctx: VisibilityContext = {
        stateModel: {},
        repeatItem: { completed: true, status: "done", score: 95 },
        repeatIndex: 2,
      };

      expect(evaluateVisibility(visibility.item.when("completed"), ctx)).toBe(
        true,
      );
      expect(
        evaluateVisibility(visibility.item.eq("status", "done"), ctx),
      ).toBe(true);
      expect(evaluateVisibility(visibility.item.gt("score", 90), ctx)).toBe(
        true,
      );
    });

    it("index conditions evaluate correctly", () => {
      const ctx: VisibilityContext = {
        stateModel: {},
        repeatIndex: 2,
      };

      expect(evaluateVisibility(visibility.index.eq(2), ctx)).toBe(true);
      expect(evaluateVisibility(visibility.index.lt(5), ctx)).toBe(true);
      expect(evaluateVisibility(visibility.index.gte(1), ctx)).toBe(true);
      expect(evaluateVisibility(visibility.index.gt(3), ctx)).toBe(false);
    });

    it("state conditions with $state ComparisonValue evaluate correctly", () => {
      const ctx: VisibilityContext = {
        stateModel: { count: 10, max: 15 },
      };
      expect(
        evaluateVisibility(visibility.gt("/count", { $state: "/max" }), ctx),
      ).toBe(false);
      expect(
        evaluateVisibility(visibility.lt("/count", { $state: "/max" }), ctx),
      ).toBe(true);
    });
  });
});
