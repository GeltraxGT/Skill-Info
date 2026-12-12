import { describe, it, expect } from "vitest";
import {
  evaluateVisibility,
  evaluateCondition,
  visibility,
  isStateCondition,
  isItemCondition,
  isIndexCondition,
  isAndCondition,
  isOrCondition,
  isSingleCondition,
} from "../../src/core/visibility";
import type { VisibilityContext } from "../../src/core/visibility";

const baseCtx: VisibilityContext = {
  stateModel: {
    flag: true,
    count: 5,
    name: "Alice",
    empty: "",
    zero: 0,
  },
};

// =============================================================================
// Type guards
// =============================================================================

describe("type guards", () => {
  it("isStateCondition", () => {
    expect(isStateCondition({ $state: "/x" })).toBe(true);
  });

  it("isItemCondition", () => {
    expect(isItemCondition({ $item: "field" })).toBe(true);
  });

  it("isIndexCondition", () => {
    expect(isIndexCondition({ $index: true })).toBe(true);
  });

  it("isAndCondition", () => {
    expect(isAndCondition({ $and: [] })).toBe(true);
    expect(isAndCondition({ $state: "/x" })).toBe(false);
  });

  it("isOrCondition", () => {
    expect(isOrCondition({ $or: [] })).toBe(true);
    expect(isOrCondition(true)).toBe(false);
  });

  it("isSingleCondition", () => {
    expect(isSingleCondition({ $state: "/x" })).toBe(true);
    expect(isSingleCondition({ $and: [] })).toBe(false);
    expect(isSingleCondition([{ $state: "/x" }])).toBe(false);
  });
});

// =============================================================================
// Boolean literals
// =============================================================================

describe("boolean literals", () => {
  it("returns true for true", () => {
    expect(evaluateVisibility(true, baseCtx)).toBe(true);
  });

  it("returns false for false", () => {
    expect(evaluateVisibility(false, baseCtx)).toBe(false);
  });
});

// =============================================================================
// Single $state conditions
// =============================================================================

describe("$state conditions", () => {
  it("truthiness check — truthy value", () => {
    expect(evaluateVisibility({ $state: "/flag" }, baseCtx)).toBe(true);
  });

  it("truthiness check — falsy value (empty string)", () => {
    expect(evaluateVisibility({ $state: "/empty" }, baseCtx)).toBe(false);
  });

  it("truthiness check — falsy value (zero)", () => {
    expect(evaluateVisibility({ $state: "/zero" }, baseCtx)).toBe(false);
  });

  it("truthiness check — missing path", () => {
    expect(evaluateVisibility({ $state: "/missing" }, baseCtx)).toBe(false);
  });
});

// =============================================================================
// Comparison operators
// =============================================================================

describe("comparison operators", () => {
  it("eq — match", () => {
    expect(evaluateVisibility({ $state: "/name", eq: "Alice" }, baseCtx)).toBe(
      true,
    );
  });

  it("eq — mismatch", () => {
    expect(evaluateVisibility({ $state: "/name", eq: "Bob" }, baseCtx)).toBe(
      false,
    );
  });

  it("neq — not equal", () => {
    expect(evaluateVisibility({ $state: "/name", neq: "Bob" }, baseCtx)).toBe(
      true,
    );
  });

  it("neq — equal", () => {
    expect(evaluateVisibility({ $state: "/name", neq: "Alice" }, baseCtx)).toBe(
      false,
    );
  });

  it("gt", () => {
    expect(evaluateVisibility({ $state: "/count", gt: 4 }, baseCtx)).toBe(true);
    expect(evaluateVisibility({ $state: "/count", gt: 5 }, baseCtx)).toBe(
      false,
    );
  });

  it("gte", () => {
    expect(evaluateVisibility({ $state: "/count", gte: 5 }, baseCtx)).toBe(
      true,
    );
    expect(evaluateVisibility({ $state: "/count", gte: 6 }, baseCtx)).toBe(
      false,
    );
  });

  it("lt", () => {
    expect(evaluateVisibility({ $state: "/count", lt: 6 }, baseCtx)).toBe(true);
    expect(evaluateVisibility({ $state: "/count", lt: 5 }, baseCtx)).toBe(
      false,
    );
  });

  it("lte", () => {
    expect(evaluateVisibility({ $state: "/count", lte: 5 }, baseCtx)).toBe(
      true,
    );
    expect(evaluateVisibility({ $state: "/count", lte: 4 }, baseCtx)).toBe(
      false,
    );
  });
});

// =============================================================================
// Dynamic state refs in comparison operators
// =============================================================================

describe("dynamic state refs in comparison operators", () => {
  const refCtx: VisibilityContext = {
    stateModel: {
      count: 5,
      max: 10,
      min: 2,
      label: "hello",
    },
  };

  it("gt with { $state } — value less than state ref → true", () => {
    expect(
      evaluateVisibility({ $state: "/count", gt: { $state: "/min" } }, refCtx),
    ).toBe(true); // 5 > 2
  });

  it("gt with { $state } — value greater than state ref → false", () => {
    expect(
      evaluateVisibility({ $state: "/count", gt: { $state: "/max" } }, refCtx),
    ).toBe(false); // 5 > 10
  });

  it("lt with { $state } — value less than state ref → true", () => {
    expect(
      evaluateVisibility({ $state: "/count", lt: { $state: "/max" } }, refCtx),
    ).toBe(true); // 5 < 10
  });

  it("lt with { $state } — value not less than state ref → false", () => {
    expect(
      evaluateVisibility({ $state: "/count", lt: { $state: "/min" } }, refCtx),
    ).toBe(false); // 5 < 2
  });

  it("state ref resolves to non-number → condition false", () => {
    // NaN comparisons always return false
    expect(
      evaluateVisibility(
        { $state: "/count", gt: { $state: "/label" } },
        refCtx,
      ),
    ).toBe(false); // 5 > NaN → false
    expect(
      evaluateVisibility(
        { $state: "/count", lt: { $state: "/label" } },
        refCtx,
      ),
    ).toBe(false); // 5 < NaN → false
  });

  it("state path does not exist → condition false", () => {
    expect(
      evaluateVisibility(
        { $state: "/count", gte: { $state: "/nonexistent" } },
        refCtx,
      ),
    ).toBe(false); // 5 >= NaN → false
    expect(
      evaluateVisibility(
        { $state: "/count", lte: { $state: "/nonexistent" } },
        refCtx,
      ),
    ).toBe(false); // 5 <= NaN → false
  });

  it("mixed literal and state ref operators in same condition", () => {
    // Use implicit AND with one literal operator and one state ref operator
    expect(
      evaluateVisibility(
        [
          { $state: "/count", gt: 3 }, // 5 > 3 → true (literal)
          { $state: "/count", lt: { $state: "/max" } }, // 5 < 10 → true (state ref)
        ],
        refCtx,
      ),
    ).toBe(true);

    expect(
      evaluateVisibility(
        [
          { $state: "/count", gt: 3 }, // 5 > 3 → true (literal)
          { $state: "/count", lt: { $state: "/min" } }, // 5 < 2 → false (state ref)
        ],
        refCtx,
      ),
    ).toBe(false);
  });
});

// =============================================================================
// not flag
// =============================================================================

describe("not flag", () => {
  it("inverts truthiness", () => {
    expect(evaluateVisibility({ $state: "/flag", not: true }, baseCtx)).toBe(
      false,
    );
  });

  it("inverts eq", () => {
    expect(
      evaluateVisibility({ $state: "/name", eq: "Alice", not: true }, baseCtx),
    ).toBe(false);
  });
});

// =============================================================================
// $item and $index conditions
// =============================================================================

describe("$item conditions", () => {
  const ctx: VisibilityContext = {
    stateModel: {},
    repeatItem: { active: true, score: 10 },
    repeatIndex: 3,
  };

  it("truthiness of item field", () => {
    expect(evaluateVisibility({ $item: "active" }, ctx)).toBe(true);
  });

  it("empty string returns whole item (truthy)", () => {
    expect(evaluateVisibility({ $item: "" }, ctx)).toBe(true);
  });

  it("comparison on item field", () => {
    expect(evaluateVisibility({ $item: "score", gt: 5 }, ctx)).toBe(true);
  });
});

describe("$index conditions", () => {
  const ctx: VisibilityContext = {
    stateModel: {},
    repeatIndex: 2,
  };

  it("truthiness (non-zero index is truthy)", () => {
    expect(evaluateVisibility({ $index: true }, ctx)).toBe(true);
  });

  it("equality check", () => {
    expect(evaluateVisibility({ $index: true, eq: 2 }, ctx)).toBe(true);
    expect(evaluateVisibility({ $index: true, eq: 0 }, ctx)).toBe(false);
  });

  it("defaults to 0 when no repeatIndex", () => {
    expect(evaluateVisibility({ $index: true }, { stateModel: {} })).toBe(
      false,
    ); // 0 is falsy
  });
});

// =============================================================================
// Arrays (implicit AND)
// =============================================================================

describe("implicit AND (arrays)", () => {
  it("all true → true", () => {
    expect(
      evaluateVisibility(
        [{ $state: "/flag" }, { $state: "/count", gt: 0 }],
        baseCtx,
      ),
    ).toBe(true);
  });

  it("one false → false", () => {
    expect(
      evaluateVisibility(
        [{ $state: "/flag" }, { $state: "/count", gt: 100 }],
        baseCtx,
      ),
    ).toBe(false);
  });

  it("empty array → true (vacuous truth)", () => {
    expect(evaluateVisibility([], baseCtx)).toBe(true);
  });
});

// =============================================================================
// $and and $or
// =============================================================================

describe("$and", () => {
  it("all true → true", () => {
    expect(
      evaluateVisibility(
        { $and: [{ $state: "/flag" }, { $state: "/count", gte: 5 }] },
        baseCtx,
      ),
    ).toBe(true);
  });

  it("one false → false", () => {
    expect(
      evaluateVisibility(
        { $and: [{ $state: "/flag" }, { $state: "/empty" }] },
        baseCtx,
      ),
    ).toBe(false);
  });
});

describe("$or", () => {
  it("one true → true", () => {
    expect(
      evaluateVisibility(
        { $or: [{ $state: "/empty" }, { $state: "/flag" }] },
        baseCtx,
      ),
    ).toBe(true);
  });

  it("all false → false", () => {
    expect(
      evaluateVisibility(
        { $or: [{ $state: "/empty" }, { $state: "/zero" }] },
        baseCtx,
      ),
    ).toBe(false);
  });
});

// =============================================================================
// visibility convenience helpers
// =============================================================================

describe("visibility helper", () => {
  it("always/never", () => {
    expect(visibility.always).toBe(true);
    expect(visibility.never).toBe(false);
  });

  it("when/unless", () => {
    expect(evaluateVisibility(visibility.when("/flag"), baseCtx)).toBe(true);
    expect(evaluateVisibility(visibility.unless("/flag"), baseCtx)).toBe(false);
  });

  it("eq/neq", () => {
    expect(evaluateVisibility(visibility.eq("/name", "Alice"), baseCtx)).toBe(
      true,
    );
    expect(evaluateVisibility(visibility.neq("/name", "Alice"), baseCtx)).toBe(
      false,
    );
  });

  it("gt/gte/lt/lte", () => {
    expect(evaluateVisibility(visibility.gt("/count", 4), baseCtx)).toBe(true);
    expect(evaluateVisibility(visibility.gte("/count", 5), baseCtx)).toBe(true);
    expect(evaluateVisibility(visibility.lt("/count", 6), baseCtx)).toBe(true);
    expect(evaluateVisibility(visibility.lte("/count", 5), baseCtx)).toBe(true);
  });

  it("and/or", () => {
    expect(
      evaluateVisibility(
        visibility.and(visibility.when("/flag"), visibility.gt("/count", 0)),
        baseCtx,
      ),
    ).toBe(true);
    expect(
      evaluateVisibility(
        visibility.or(visibility.never, visibility.when("/flag")),
        baseCtx,
      ),
    ).toBe(true);
  });
});
