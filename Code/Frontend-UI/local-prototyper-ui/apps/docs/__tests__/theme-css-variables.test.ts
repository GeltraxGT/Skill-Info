import { describe, expect, it } from "vitest";
import { buildTwoTierCSS } from "../app/themes/utils/generate-css-variables";

describe("theme CSS variables", () => {
  it("applies the selected font to both body and heading tokens", () => {
    const css = buildTwoTierCSS({
      params: {
        hue: 253.83,
        chroma: 0.195,
        lightness: 0.6204,
        grayChroma: 0.0015,
      },
      radiusValue: "0.5rem",
      fieldRadiusValue: "0.5rem",
      fontFamily: "var(--font-inter)",
    });

    expect(css).toContain("--font-sans: var(--font-inter);");
    expect(css).toContain("--font-heading: var(--font-inter);");
  });
});
