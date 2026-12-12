import { describe, expect, it, vi } from "vitest";
import { defineToolcraft } from "../schema/define-toolcraft";
import { createHydrationModelAsset } from "../model-import/model-persistence-hydration-test-support";
import { createToolcraftState } from "../state/create-template-state";
import { ToolcraftSceneExportError } from "./export-frame";
import {
  resolveToolcraftStillArtifactFrame,
} from "./artifact-scene-frame";
import { getToolcraftFiniteArtboardRect } from "../scene";
function createState(mode: "finite" | "infinite") {
  return createToolcraftState(
    defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {},
      },
      modules: [],
    }),
    { canvas: { mode } },
  );
}
describe("artifact scene frame", () => {
  it("returns the centered finite output and exact declared product frame", () => {
    const state = createState("finite");
    const boundsProvider = vi.fn(() => [
      { height: 80, width: 120, x: -20, y: 15 },
    ]);
    expect(
      resolveToolcraftStillArtifactFrame({
        boundsProvider,
        productSceneRequired: true,
        state,
      }),
    ).toEqual({
      outputFrame: {
        height: state.canvas.size.height,
        width: state.canvas.size.width,
        x: -state.canvas.size.width / 2,
        y: -state.canvas.size.height / 2,
      },
      productFrame: {
        kind: "ready",
        rect: { height: 80, width: 120, x: -20, y: 15 },
      },
    });
    expect(boundsProvider).toHaveBeenCalledWith({ state });
  });
  it("uses the centered finite artboard as the no-provider product fallback", () => {
    const state = createState("finite");
    expect(
      resolveToolcraftStillArtifactFrame({
        boundsProvider: undefined,
        productSceneRequired: true,
        state,
      }),
    ).toEqual({
      outputFrame: {
        height: state.canvas.size.height,
        width: state.canvas.size.width,
        x: -state.canvas.size.width / 2,
        y: -state.canvas.size.height / 2,
      },
      productFrame: {
        kind: "ready",
        rect: {
          height: state.canvas.size.height,
          width: state.canvas.size.width,
          x: -state.canvas.size.width / 2,
          y: -state.canvas.size.height / 2,
        },
      },
    });
  });
  it.each([
    { height: 80, width: 120, x: -20, y: 15 },
    { height: 8000, width: 9000, x: -5000, y: -4000 },
    { height: 80, width: 120, x: 2000, y: 1800 },
  ])("keeps product geometry while Infinity exports the complete product for %j", (rect) => {
    const finite = createState("finite");
    const infinite = createState("infinite");
    const request = { boundsProvider: () => [rect], productSceneRequired: true };
    const expected = {
      outputFrame: getToolcraftFiniteArtboardRect(finite.canvas.size),
      productFrame: { kind: "ready", rect },
    };
    expect(resolveToolcraftStillArtifactFrame({ ...request, state: finite })).toEqual(expected);
    expect(resolveToolcraftStillArtifactFrame({ ...request, state: infinite })).toEqual({ ...expected, outputFrame: rect });
  });
  it("unions visible product, image, and model contributors in Infinity", () => {
    const state = createToolcraftState(
      defineToolcraft({
        base: {
          identity: {
            id: "runtime-test",
            title: "Toolcraft fixture",
          },
          canvas: { enabled: true },
          panels: {},
        },
        modules: [],
      }),
      {
        canvas: { mode: "infinite" },
        layers: [
          {
            displayName: "Image",
            id: "image-layer",
            kind: "layer",
            name: "image",
            visible: true,
          },
          {
            displayName: "Model",
            id: "model-layer",
            kind: "layer",
            name: "model",
            visible: true,
          },
        ],
        mediaAssets: [
          {
            assetKind: "image",
            fileName: "image.png",
            id: "image",
            layerId: "image-layer",
            lifecycle: "ready",
            mimeType: "image/png",
            position: { x: -80, y: 0 },
            resourceRef: `media:image:sha256:${"a".repeat(64)}`,
            size: { height: 20, unit: "px", width: 40 },
            sourceSize: { height: 20, unit: "px", width: 40 },
          },
          createHydrationModelAsset("document:model", {
            id: "model",
            layerId: "model-layer",
            lifecycle: "clean",
            position: { x: 100, y: 30 },
            size: { height: 40, unit: "px", width: 20 },
            sourceTarget: "source.model",
          }),
        ],
      },
    );
    expect(
      resolveToolcraftStillArtifactFrame({
        boundsProvider: () => [{ height: 30, width: 50, x: -10, y: -60 }],
        productSceneRequired: true,
        state,
      }),
    ).toEqual({
      outputFrame: { x: -100, y: -60, width: 210, height: 110 },
      productFrame: {
        kind: "ready",
        rect: { height: 30, width: 50, x: -10, y: -60 },
      },
    });
  });
  it("ignores unused product bounds for a runtime-only infinite scene", () => {
    const state = createToolcraftState(
      defineToolcraft({
        base: {
          identity: {
            id: "runtime-test",
            title: "Toolcraft fixture",
          },
          canvas: { enabled: true },
          panels: {},
        },
        modules: [],
      }),
      {
        canvas: { mode: "infinite" },
        layers: [
          {
            displayName: "Image",
            id: "image-layer",
            kind: "layer",
            name: "image",
            visible: true,
          },
        ],
        mediaAssets: [
          {
            assetKind: "image",
            fileName: "runtime-only.png",
            id: "runtime-only-image",
            layerId: "image-layer",
            lifecycle: "ready",
            mimeType: "image/png",
            position: { x: 30, y: -10 },
            resourceRef: `media:image:sha256:${"f".repeat(64)}`,
            size: { height: 20, unit: "px", width: 40 },
            sourceSize: { height: 20, unit: "px", width: 40 },
          },
        ],
      },
    );
    const boundsProvider = vi.fn(() => {
      throw new Error("unused product provider");
    });
    expect(
      resolveToolcraftStillArtifactFrame({
        boundsProvider,
        productSceneRequired: false,
        state,
      }),
    ).toEqual({
      outputFrame: { x: 10, y: -20, width: 40, height: 20 },
      productFrame: { kind: "empty", rect: null },
    });
    expect(boundsProvider).not.toHaveBeenCalled();
  });
  it.each([
    () => {
      throw new Error("provider failed");
    },
    () => [{ height: 10, width: Number.NaN, x: 0, y: 0 }],
  ])(
    "normalizes throwing and invalid providers to unavailable",
    (boundsProvider) => {
      expect(() =>
        resolveToolcraftStillArtifactFrame({
          boundsProvider,
          productSceneRequired: true,
          state: createState("finite"),
          }),
      ).toThrowError(
        expect.objectContaining({
          feedback: expect.objectContaining({
            code: "scene-bounds-unavailable",
          }),
        }),
      );
    },
  );
  it("fails visibly when an infinite product scene has no bounds provider", () => {
    expect(() =>
      resolveToolcraftStillArtifactFrame({
        boundsProvider: undefined,
        productSceneRequired: true,
        state: createState("infinite"),
      }),
    ).toThrow(ToolcraftSceneExportError);
  });
});
