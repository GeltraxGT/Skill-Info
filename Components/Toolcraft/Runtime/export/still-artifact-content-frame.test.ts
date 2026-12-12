import { describe, expect, it, vi } from "vitest";
import { defineToolcraft } from "../schema/define-toolcraft";
import { createToolcraftState } from "../state/create-template-state";
import { resolveToolcraftStillArtifactContentFrame } from "./still-artifact-content-frame";

const frame = { x: -50, y: -25, width: 100, height: 50 };
function request(mode: "finite" | "infinite" = "infinite") {
  return {
    boundsProvider: () => [frame], productSceneRequired: true,
    rendererPipeline: null, signal: new AbortController().signal,
    state: createToolcraftState(defineToolcraft({
      base: { identity: { id: "bounds", title: "Bounds" }, canvas: { enabled: true }, panels: {} }, modules: [],
    }), { canvas: { mode } }),
  };
}

describe("still artifact content bounds", () => {
  it("measures overflow without changing the renderer frame and rounds outward once", async () => {
    const input = request();
    const getContentBounds = vi.fn(async () => [{ x: -60.2, y: -26.1, width: 115.8, height: 51.8 }]);
    const result = await resolveToolcraftStillArtifactContentFrame({ ...input, getContentBounds });
    expect(result).toEqual({
      outputFrame: { x: -61, y: -27, width: 117, height: 53 },
      productFrame: { kind: "ready", rect: frame },
    });
    expect(getContentBounds).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ frame, state: input.state, signal: input.signal }));
  });

  it("does not measure overflow or change the saved finite crop in finite mode", async () => {
    const getContentBounds = vi.fn(() => { throw new Error("should not measure"); });
    const result = await resolveToolcraftStillArtifactContentFrame({ ...request("finite"), getContentBounds });
    expect(result.outputFrame).toEqual({ x: -960, y: -540, width: 1920, height: 1080 });
    expect(getContentBounds).not.toHaveBeenCalled();
  });

  it.each([
    async () => [{ x: 0, y: 0, width: NaN, height: 20 }],
    async () => { throw new Error("source unavailable"); },
  ])("rejects invalid and failed content measurements", async (getContentBounds) => {
    await expect(resolveToolcraftStillArtifactContentFrame({ ...request(), getContentBounds })).rejects.toMatchObject({ feedback: { code: "scene-bounds-unavailable" } });
  });

  it("honors cancellation after awaited measurement", async () => {
    const controller = new AbortController();
    await expect(resolveToolcraftStillArtifactContentFrame({
      ...request(), signal: controller.signal,
      getContentBounds: async () => { controller.abort(); return [frame]; },
    })).rejects.toBe(controller.signal.reason);
  });

  it("keeps the declared image frame when no ink extends beyond it", async () => {
    expect((await resolveToolcraftStillArtifactContentFrame({ ...request(), getContentBounds: () => [] })).outputFrame).toEqual(frame);
  });
});
