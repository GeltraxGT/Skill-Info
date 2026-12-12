import { describe, expect, it } from "vitest";

import { defineToolcraft } from "../schema/define-toolcraft";
import { createToolcraftState } from "../state/create-template-state";
import {
  TOOLCRAFT_MAX_EXPORT_EDGE_PX,
  TOOLCRAFT_MAX_EXPORT_PIXELS,
  resolveToolcraftExportFrame,
  validateToolcraftArtifactSize,
} from "./export-frame";

function state(mode: "finite" | "infinite") {
  return createToolcraftState(
    defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: {
          enabled: true,
          size: { height: 720, unit: "px", width: 1280 },
        },
        panels: {},
      },
      modules: [],
    }),
    { canvas: { mode } },
  );
}

describe("Toolcraft export frame", () => {
  it("uses the active artboard for finite export", () => {
    expect(resolveToolcraftExportFrame(state("finite"))).toEqual({
      height: 720, width: 1280, x: -640, y: -360,
    });
  });

  it("preserves the saved artboard when Infinity is enabled", () => {
    expect(resolveToolcraftExportFrame(state("infinite"))).toEqual(
      resolveToolcraftExportFrame(state("finite")),
    );
  });

  it("validates actual artifact pixels without constraining world coordinates", () => {
    expect(
      validateToolcraftArtifactSize({
        height: TOOLCRAFT_MAX_EXPORT_EDGE_PX,
        width: TOOLCRAFT_MAX_EXPORT_EDGE_PX,
      }),
    ).toEqual({ ok: true });
    expect(TOOLCRAFT_MAX_EXPORT_PIXELS).toBe(67_108_864);
    expect(
      validateToolcraftArtifactSize({
        height: 1,
        width: TOOLCRAFT_MAX_EXPORT_EDGE_PX + 1,
      }),
    ).toMatchObject({ code: "scene-export-too-large", ok: false });
  });
});
