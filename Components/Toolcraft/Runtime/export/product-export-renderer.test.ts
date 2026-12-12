import { describe, expect, it, vi } from "vitest";

import { imageExportModule } from "../modules/built-ins/image-export/image-export-module";
import { svgExportModule } from "../modules/built-ins/svg-export/svg-export-module";
import { videoExportModule } from "../modules/built-ins/video-export/video-export-module";
import type { ToolcraftProductModuleDefinition } from "../modules/contract/module-definition";
import { defineToolcraft } from "../schema/define-toolcraft";
import { getToolcraftExportRendererCoverageErrors } from "./export-renderer-coverage";

function createSchema(
  modules: readonly ToolcraftProductModuleDefinition[] = [],
) {
  return defineToolcraft({
    base: {
      identity: { id: "runtime-test", title: "Toolcraft App" },
      canvas: { enabled: true },
      panels: { controls: { sections: [], title: "Controls" } },
    },
    modules,
  });
}

describe("export renderer coverage", () => {
  const renderer = { baseFileName: "artifact", renderFrame: vi.fn() };

  it("requires one renderer for any exported product-owned scene", () => {
    expect(
      getToolcraftExportRendererCoverageErrors({
        exportRenderer: undefined,
        productSceneRequired: true,
        schema: createSchema([imageExportModule()]),
        svgExportRenderer: undefined,
      }),
    ).toContain(
      "Product-owned image/video export actions require exportRenderer.",
    );
  });

  it("allows runtime-only scenes to use runtime composition", () => {
    expect(
      getToolcraftExportRendererCoverageErrors({
        exportRenderer: undefined,
        productSceneRequired: false,
        schema: createSchema([videoExportModule()]),
        svgExportRenderer: undefined,
      }),
    ).toEqual([]);
  });

  it("rejects dead renderers and blank filenames", () => {
    expect(
      getToolcraftExportRendererCoverageErrors({
        exportRenderer: renderer,
        productSceneRequired: false,
        schema: createSchema([imageExportModule()]),
        svgExportRenderer: undefined,
      }),
    ).toContain("exportRenderer requires a product-owned scene.");
    expect(
      getToolcraftExportRendererCoverageErrors({
        exportRenderer: { ...renderer, baseFileName: "   " },
        productSceneRequired: true,
        schema: createSchema([imageExportModule()]),
        svgExportRenderer: undefined,
      }),
    ).toContain("exportRenderer.baseFileName must not be blank.");
    expect(
      getToolcraftExportRendererCoverageErrors({
        exportRenderer: renderer,
        productSceneRequired: true,
        schema: createSchema(),
        svgExportRenderer: undefined,
      }),
    ).toContain(
      "exportRenderer requires a typed image or video export action.",
    );
  });

  it("requires SVG actions and renderers to correspond", () => {
    expect(
      getToolcraftExportRendererCoverageErrors({
        exportRenderer: undefined,
        productSceneRequired: false,
        schema: createSchema([svgExportModule()]),
        svgExportRenderer: undefined,
      }),
    ).toContain("A typed SVG export action requires svgExportRenderer.");

    expect(
      getToolcraftExportRendererCoverageErrors({
        exportRenderer: undefined,
        productSceneRequired: false,
        schema: createSchema(),
        svgExportRenderer: renderer,
      }),
    ).toContain("svgExportRenderer requires a typed SVG export action.");

    expect(
      getToolcraftExportRendererCoverageErrors({
        exportRenderer: undefined,
        productSceneRequired: false,
        schema: createSchema([svgExportModule()]),
        svgExportRenderer: { ...renderer, baseFileName: "   " },
      }),
    ).toContain("svgExportRenderer.baseFileName must not be blank.");
  });
});
