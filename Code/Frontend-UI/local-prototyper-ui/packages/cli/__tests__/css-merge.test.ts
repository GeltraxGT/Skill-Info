import { describe, it, expect } from "vitest";
import { mergeTokens, mergeTokensIntoCSS } from "../src/css-merge.js";

const SENTINEL_START = "/* ========== PROTOTYPER UI TOKENS START ========== */";
const SENTINEL_END = "/* ========== PROTOTYPER UI TOKENS END ========== */";

const SAMPLE_TOKENS = `${SENTINEL_START}
:root { --color-primary: blue; }
@utility focus-ring {
  outline: 2px solid var(--color-ring);
  outline-offset: 2px;
}
@utility status-disabled {
  opacity: 0.5;
  pointer-events: none;
}
${SENTINEL_END}`;

describe("mergeTokens", () => {
  // -----------------------------------------------------------------------
  // Sentinel replacement (idempotent)
  // -----------------------------------------------------------------------

  it("replaces existing sentinel block", () => {
    const existing = `@import "tailwindcss";
${SENTINEL_START}
:root { --old: red; }
${SENTINEL_END}
body { color: black; }`;

    const newTokens = `:root { --new: green; }`;
    const result = mergeTokens(existing, newTokens);

    expect(result).toContain("--new: green");
    expect(result).not.toContain("--old: red");
    expect(result).toContain("body { color: black; }");
    expect(result).toContain('@import "tailwindcss"');
  });

  it("is idempotent — merging same tokens twice yields same result", () => {
    const existing = `@import "tailwindcss";`;
    const first = mergeTokens(existing, SAMPLE_TOKENS);
    const second = mergeTokens(first, SAMPLE_TOKENS);
    expect(first).toBe(second);
  });

  // -----------------------------------------------------------------------
  // No sentinels — insert after imports
  // -----------------------------------------------------------------------

  it("inserts after last @import line", () => {
    const existing = `@import "tailwindcss";
@import "custom.css";

body { color: black; }`;

    const result = mergeTokens(existing, ":root { --x: 1; }");
    const lines = result.split("\n");
    const importIdx = lines.findIndex((l) => l.includes("custom.css"));
    const tokenIdx = lines.findIndex((l) => l.includes("--x: 1"));
    expect(tokenIdx).toBeGreaterThan(importIdx);
    expect(result).toContain("body { color: black; }");
  });

  it("inserts after last @source line", () => {
    const existing = `@import "tailwindcss";
@source "../components";

body {}`;

    const result = mergeTokens(existing, ":root { --y: 2; }");
    const lines = result.split("\n");
    const sourceIdx = lines.findIndex((l) => l.includes("@source"));
    const tokenIdx = lines.findIndex((l) => l.includes("--y: 2"));
    expect(tokenIdx).toBeGreaterThan(sourceIdx);
  });

  // -----------------------------------------------------------------------
  // No imports — prepend
  // -----------------------------------------------------------------------

  it("prepends tokens when no imports exist", () => {
    const existing = `body { color: black; }`;
    const result = mergeTokens(existing, ":root { --z: 3; }");
    expect(result.indexOf("--z: 3")).toBeLessThan(
      result.indexOf("body { color: black; }"),
    );
  });

  // -----------------------------------------------------------------------
  // Edge cases
  // -----------------------------------------------------------------------

  it("handles empty existing CSS", () => {
    const result = mergeTokens("", ":root { --a: 1; }");
    expect(result).toContain("--a: 1");
  });

  it("handles tokens with leading/trailing whitespace", () => {
    const existing = `@import "tailwindcss";`;
    const result = mergeTokens(existing, "  \n:root { --b: 2; }\n  ");
    expect(result).toContain(":root { --b: 2; }");
    // Should be trimmed
    expect(result).not.toMatch(/^\s+:/);
  });

  it("preserves user CSS outside sentinel block", () => {
    const existing = `@import "tailwindcss";
${SENTINEL_START}
:root { --old: 1; }
${SENTINEL_END}
/* My custom styles */
.my-class { display: flex; }`;

    const result = mergeTokens(existing, ":root { --new: 2; }");
    expect(result).toContain("/* My custom styles */");
    expect(result).toContain(".my-class { display: flex; }");
  });

  it("handles malformed CSS gracefully", () => {
    const existing = `@import broken
no semicolons here`;
    const result = mergeTokens(existing, ":root { --c: 3; }");
    expect(result).toContain("--c: 3");
    expect(result).toContain("no semicolons here");
  });
});

// =========================================================================
// mergeTokensIntoCSS
// =========================================================================

describe("mergeTokensIntoCSS", () => {
  // -----------------------------------------------------------------------
  // Empty CSS + tokens → tokens with sentinels
  // -----------------------------------------------------------------------

  it("inserts tokens into empty CSS", () => {
    const result = mergeTokensIntoCSS("", SAMPLE_TOKENS);
    expect(result).toContain(SENTINEL_START);
    expect(result).toContain(SENTINEL_END);
    expect(result).toContain("--color-primary: blue");
    expect(result).toContain("@utility focus-ring");
    expect(result).toContain("@utility status-disabled");
  });

  // -----------------------------------------------------------------------
  // Existing sentinels → replaced
  // -----------------------------------------------------------------------

  it("replaces existing sentinel block", () => {
    const existing = `@import "tailwindcss";
${SENTINEL_START}
:root { --old: red; }
@utility focus-ring {
  outline: 1px dashed pink;
}
${SENTINEL_END}
body { color: black; }`;

    const result = mergeTokensIntoCSS(existing, SAMPLE_TOKENS);

    expect(result).toContain("--color-primary: blue");
    expect(result).not.toContain("--old: red");
    expect(result).not.toContain("1px dashed pink");
    expect(result).toContain("2px solid var(--color-ring)");
    expect(result).toContain("body { color: black; }");
  });

  // -----------------------------------------------------------------------
  // Existing @utility blocks outside sentinel → not duplicated
  // -----------------------------------------------------------------------

  it("does not duplicate @utility blocks already defined outside sentinel", () => {
    const existing = `@import "tailwindcss";

/* User's custom focus-ring */
@utility focus-ring {
  outline: 3px solid hotpink;
  outline-offset: 4px;
}

body { color: black; }`;

    const result = mergeTokensIntoCSS(existing, SAMPLE_TOKENS);

    // User's version should survive (it's outside the sentinel block)
    expect(result).toContain("3px solid hotpink");

    // Our focus-ring inside the sentinel block should be removed
    // Count occurrences of "@utility focus-ring"
    const matches = result.match(/@utility focus-ring/g);
    expect(matches).toHaveLength(1);

    // But other utilities from our tokens should still be there
    expect(result).toContain("@utility status-disabled");
  });

  // -----------------------------------------------------------------------
  // Idempotency test
  // -----------------------------------------------------------------------

  it("is idempotent — running twice produces the same result", () => {
    const existing = `@import "tailwindcss";
@source "./components/**/*.tsx";

body { color: black; }`;

    const first = mergeTokensIntoCSS(existing, SAMPLE_TOKENS);
    const second = mergeTokensIntoCSS(first, SAMPLE_TOKENS);
    expect(first).toBe(second);
  });

  it("is idempotent with user @utility blocks outside sentinel", () => {
    const existing = `@import "tailwindcss";

@utility focus-ring {
  outline: 3px solid hotpink;
}`;

    const first = mergeTokensIntoCSS(existing, SAMPLE_TOKENS);
    const second = mergeTokensIntoCSS(first, SAMPLE_TOKENS);
    expect(first).toBe(second);
  });

  // -----------------------------------------------------------------------
  // Preserves unrelated user content
  // -----------------------------------------------------------------------

  it("preserves user CSS outside sentinel block", () => {
    const existing = `@import "tailwindcss";

/* My custom styles */
.btn-custom { background: linear-gradient(to right, red, blue); }

@utility my-custom-util {
  text-transform: uppercase;
}`;

    const result = mergeTokensIntoCSS(existing, SAMPLE_TOKENS);
    expect(result).toContain("linear-gradient(to right, red, blue)");
    expect(result).toContain("@utility my-custom-util");
    expect(result).toContain(SENTINEL_START);
  });

  // -----------------------------------------------------------------------
  // Multiple user @utility blocks
  // -----------------------------------------------------------------------

  it("handles multiple user @utility blocks that overlap with our tokens", () => {
    const existing = `@import "tailwindcss";

@utility focus-ring {
  outline: 3px solid hotpink;
}

@utility status-disabled {
  opacity: 0.3;
  cursor: not-allowed;
}`;

    const result = mergeTokensIntoCSS(existing, SAMPLE_TOKENS);

    // Both user utilities should survive
    expect(result).toContain("3px solid hotpink");
    expect(result).toContain("opacity: 0.3");

    // Should only have 1 of each (user's version, not ours)
    const focusRingMatches = result.match(/@utility focus-ring/g);
    const disabledMatches = result.match(/@utility status-disabled/g);
    expect(focusRingMatches).toHaveLength(1);
    expect(disabledMatches).toHaveLength(1);
  });

  // -----------------------------------------------------------------------
  // @theme block positioning
  // -----------------------------------------------------------------------

  it("inserts after @import and @source lines when no sentinels", () => {
    const existing = `@import "tailwindcss";
@source "./components/**/*.tsx";

body { color: black; }`;

    const result = mergeTokensIntoCSS(existing, SAMPLE_TOKENS);
    const lines = result.split("\n");
    const sourceIdx = lines.findIndex((l) => l.includes("@source"));
    const sentinelIdx = lines.findIndex((l) =>
      l.includes("PROTOTYPER UI TOKENS START"),
    );
    expect(sentinelIdx).toBeGreaterThan(sourceIdx);
  });
});
