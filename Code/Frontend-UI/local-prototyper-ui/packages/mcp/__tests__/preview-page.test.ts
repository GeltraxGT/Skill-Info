import { describe, it, expect } from "vitest";
import { generatePreviewHTML } from "../src/preview/page.js";

describe("generatePreviewHTML", () => {
  const html = generatePreviewHTML();

  it("returns valid HTML document", () => {
    expect(html).toContain("<!DOCTYPE html>");
    expect(html).toContain("<html");
    expect(html).toContain("</html>");
  });

  it("contains the Live Canvas heading", () => {
    expect(html).toContain("Prototyper Live Canvas");
  });

  it("describes the server as an API server", () => {
    expect(html).toContain("API server for live design previews");
  });

  it("links to the design page using the configured preview base URL", () => {
    expect(html).toContain("prototyper-ui.com/design");
    expect(html).toContain('href="https://prototyper-ui.com/design"');
  });
});
