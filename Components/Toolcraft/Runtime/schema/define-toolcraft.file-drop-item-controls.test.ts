import { describe, expect, it } from "vitest";

import { mediaSourceModule } from "../modules/built-ins/media-source/media-source-module";
import { defineToolcraft } from "./define-toolcraft";
import { materializeControlTestDefinition } from "./define-toolcraft.control-sections.test-support";
import type { ToolcraftControlSchema } from "./types";

function createAppSchema(control: ToolcraftControlSchema) {
  return {
    base: {
      canvas: { enabled: false },
      identity: { id: "file-drop-items-test", title: "Controls" },
      panels: {
        controls: {
          sections: [
            {
              id: "test-section-1",
              controls: { bumpMaps: control },
              title: "Bump Maps",
            },
          ],
          title: "Controls",
        },
      },
    },
    modules: [mediaSourceModule()],
  };
}

function createFileDrop(
  overrides: Record<string, unknown> = {},
): ToolcraftControlSchema {
  return {
    applicability: { mode: "always" as const },
    assetKind: "file",
    defaultValue: [],
    itemControls: {
      depth: { defaultValue: 0.2, max: 1, min: 0, type: "slider" },
      levels: {
        defaultValue: [0, 1],
        max: 1,
        min: 0,
        step: 0.01,
        type: "rangeSlider",
      },
      invert: { defaultValue: false, type: "switch" },
      offset: {
        coordinateMode: "cartesian",
        defaultValue: { x: "0", y: "0" },
        type: "vector",
      },
    },
    multiple: true,
    target: "media.bumpMaps",
    type: "fileDrop",
    variant: "collection-actions",
    ...overrides,
  } as ToolcraftControlSchema;
}

describe("defineToolcraft fileDrop item controls", () => {
  it("accepts built-in settings owned by each attached file", () => {
    const app = defineToolcraft(createAppSchema(createFileDrop()));
    const control = app.panels.controls?.sections.find(
      (section) => section.title === "Bump Maps",
    )?.controls.bumpMaps;

    expect(control?.itemControls?.depth?.defaultValue).toBe(0.2);
    expect(control?.itemControls?.levels?.type).toBe("rangeSlider");
    expect(control?.itemControls?.offset?.type).toBe("vector");
  });

  it("requires the file collection-actions variant", () => {
    expect(() =>
      materializeControlTestDefinition(
        createAppSchema(createFileDrop({ variant: undefined })),
      ),
    ).toThrow(/collection-item-controls.*collectionActions.*fileDrop/u);
  });

  it("requires every nested setting to declare a reset default", () => {
    expect(() =>
      defineToolcraft(
        createAppSchema(
          createFileDrop({ itemControls: { depth: { type: "slider" } } }),
        ),
      ),
    ).toThrow(/itemControls\.depth.*defaultValue/u);
  });

  it("rejects an empty nested settings declaration", () => {
    expect(() =>
      defineToolcraft(createAppSchema(createFileDrop({ itemControls: {} }))),
    ).toThrow(/itemControls require at least one built-in field/u);
  });

  it("rejects itemDefaultValue beside per-file field defaults", () => {
    expect(() =>
      defineToolcraft(
        createAppSchema(createFileDrop({ itemDefaultValue: { depth: 1 } })),
      ),
    ).toThrow(/collection-item-default.*itemDefaultValue/u);
  });
});
