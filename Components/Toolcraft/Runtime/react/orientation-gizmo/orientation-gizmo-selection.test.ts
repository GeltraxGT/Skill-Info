import { describe, expect, it } from "vitest";

import { spatialViewModule } from "../../modules/built-ins/spatial-view/spatial-view-module";
import { defineToolcraft } from "../../schema/define-toolcraft";
import { createToolcraftState } from "../../state/create-template-state";
import {
  getToolcraftOrientationControlEntries,
  resolveToolcraftOrientationControl,
} from "./orientation-gizmo-selection";

const pose = { position: [0, 0, 5], up: [0, 1, 0] } as const;

describe("Toolcraft orientation gizmo selection", () => {
  it("selects the one visible declaration from mutually exclusive controls", () => {
    const schema = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {
          controls: {
            sections: [
              {
                id: "test-section-1",
                controls: {
                  first: {
                    defaultValue: pose,
                    keyframeable: false,
                    label: false,
                    target: "first.orbit",
                    type: "orientationGizmo",
                    applicability: {
                      all: [{ equals: "first", target: "model.active" }],
                      mode: "conditional" as const,
                    },
                  },
                  mode: {
                    applicability: { mode: "always" as const },
                    defaultValue: "first",
                    label: "Model",
                    options: [
                      { label: "First", value: "first" },
                      { label: "Second", value: "second" },
                    ],
                    target: "model.active",
                    type: "select",
                  },
                  second: {
                    defaultValue: pose,
                    keyframeable: false,
                    label: false,
                    target: "second.orbit",
                    type: "orientationGizmo",
                    applicability: {
                      all: [{ equals: "second", target: "model.active" }],
                      mode: "conditional" as const,
                    },
                  },
                },
                title: "Model",
              },
            ],
            title: "Controls",
          },
        },
      },
      modules: [spatialViewModule()],
    });
    const entries = getToolcraftOrientationControlEntries(
      schema.panels.controls?.sections ?? [],
    );

    expect(
      resolveToolcraftOrientationControl(createToolcraftState(schema), entries)
        ?.id,
    ).toBe("first");
    expect(
      resolveToolcraftOrientationControl(
        createToolcraftState(schema, { values: { "model.active": "second" } }),
        entries,
      )?.id,
    ).toBe("second");
  });

  it("rejects an ambiguous runtime state instead of choosing declaration order", () => {
    const schema = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {
          controls: {
            sections: [
              {
                id: "test-section-2",
                controls: {
                  first: {
                    applicability: { mode: "always" as const },
                    defaultValue: pose,
                    keyframeable: false,
                    label: false,
                    target: "first.orbit",
                    type: "orientationGizmo",
                  },
                  modelScale: {
                    applicability: { mode: "always" as const },
                    defaultValue: 1,
                    label: "Scale",
                    target: "model.scale",
                    type: "slider",
                  },
                  second: {
                    applicability: { mode: "always" as const },
                    defaultValue: pose,
                    keyframeable: false,
                    label: false,
                    target: "second.orbit",
                    type: "orientationGizmo",
                  },
                },
                title: "Model",
              },
            ],
            title: "Controls",
          },
        },
      },
      modules: [spatialViewModule()],
    });
    const entries = getToolcraftOrientationControlEntries(
      schema.panels.controls?.sections ?? [],
    );

    expect(() =>
      resolveToolcraftOrientationControl(createToolcraftState(schema), entries),
    ).toThrow(/Multiple orientationGizmo controls are visible.*first.*second/);
  });
});
