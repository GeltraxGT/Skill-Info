import { describe, it, expect } from "vitest";
import { parseCSSTokens } from "../src/tools/get-theme.js";

describe("get-theme parseCSSTokens", () => {
  it("parses :root block tokens", () => {
    const css = `:root {
  --background: 100% 0 0;
  --foreground: 14.05% 0.004 285.8;
  --primary: 44% 0.017 286;
}`;
    const tokens = parseCSSTokens(css);
    expect(tokens.light.background).toBe("100% 0 0");
    expect(tokens.light.foreground).toBe("14.05% 0.004 285.8");
    expect(tokens.light.primary).toBe("44% 0.017 286");
  });

  it("parses .dark block tokens", () => {
    const css = `:root {
  --primary: 44% 0.017 286;
}

.dark {
  --primary: 55% 0.016 286;
  --background: 14.05% 0.004 285.8;
}`;
    const tokens = parseCSSTokens(css);
    expect(tokens.dark.primary).toBe("55% 0.016 286");
    expect(tokens.dark.background).toBe("14.05% 0.004 285.8");
  });

  it("handles color-mix values", () => {
    const css = `:root {
  --surface-secondary: color-mix(in oklab, oklch(var(--surface)) 94%, oklch(var(--surface-foreground)) 6%);
}`;
    const tokens = parseCSSTokens(css);
    expect(tokens.light["surface-secondary"]).toContain("color-mix");
  });

  it("returns empty objects for missing blocks", () => {
    const css = `body { color: red; }`;
    const tokens = parseCSSTokens(css);
    expect(Object.keys(tokens.light)).toHaveLength(0);
    expect(Object.keys(tokens.dark)).toHaveLength(0);
  });

  it("ignores comments and non-property lines", () => {
    const css = `:root {
  /* Base */
  --background: 100% 0 0;
  /* Primary */
  --primary: 44% 0.017 286;
}`;
    const tokens = parseCSSTokens(css);
    expect(Object.keys(tokens.light)).toHaveLength(2);
    expect(tokens.light.background).toBe("100% 0 0");
    expect(tokens.light.primary).toBe("44% 0.017 286");
  });

  it("handles oklch function values in field tokens", () => {
    const css = `:root {
  --field-border: oklch(0% 0 0 / 0.12);
  --field-border-hover: oklch(0% 0 0 / 0.22);
}`;
    const tokens = parseCSSTokens(css);
    expect(tokens.light["field-border"]).toBe("oklch(0% 0 0 / 0.12)");
  });
});
