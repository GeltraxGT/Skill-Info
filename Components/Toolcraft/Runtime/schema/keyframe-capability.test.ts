import { describe, expect, it } from "vitest";

import {
  getToolcraftCollectionItemKeyframeCapability,
  getToolcraftControlKeyframeCapability,
} from "./keyframe-capability";
import type { ToolcraftControlSchema } from "./types";

function control(
  type: ToolcraftControlSchema["type"],
  target: string,
  extra: { keyframeable?: boolean } = {},
): Pick<ToolcraftControlSchema, "target" | "type"> {
  return {
    target,
    type,
    ...extra,
  };
}

describe("getToolcraftControlKeyframeCapability", () => {
  it("marks numeric and visual parameter controls as keyframe-capable by component type", () => {
    for (const type of [
      "slider",
      "rangeSlider",
      "rangeInput",
      "vector",
      "color",
      "gradient",
      "curves",
      "anchorGrid",
      "channelMixer",
    ] as const) {
      expect(
        getToolcraftControlKeyframeCapability(control(type, `effect.${type}`)),
      ).toEqual({
        capable: true,
        reason: "control-type",
      });
    }
  });

  it("does not let schema keyframeable false hide diamonds for capable control types", () => {
    expect(
      getToolcraftControlKeyframeCapability(
        control("slider", "mesh.blur", { keyframeable: false }),
      ),
    ).toEqual({
      capable: true,
      reason: "control-type",
    });
  });

  it("blocks runtime-owned canvas size targets even when the visual type could otherwise animate", () => {
    expect(
      getToolcraftControlKeyframeCapability(
        control("slider", "canvas.aspectRatio"),
      ),
    ).toEqual({
      capable: false,
      reason: "runtime-owned-target",
    });

    expect(
      getToolcraftControlKeyframeCapability(
        control("text", "canvas.size.width"),
      ),
    ).toEqual({
      capable: false,
      reason: "runtime-owned-target",
    });

    expect(
      getToolcraftControlKeyframeCapability(
        control("slider", "canvas.size.height"),
      ),
    ).toEqual({
      capable: false,
      reason: "runtime-owned-target",
    });
  });

  it("blocks command, source, mode, boolean, text, and choice controls", () => {
    for (const type of [
      "actions",
      "checkbox",
      "code",
      "fileDrop",
      "imagePicker",
      "orientationGizmo",
      "panelActions",
      "select",
      "segmented",
      "switch",
      "tabs",
      "text",
    ] as const) {
      expect(
        getToolcraftControlKeyframeCapability(control(type, `effect.${type}`)),
      ).toEqual({
        capable: false,
        reason: "control-type",
      });
    }
  });

  it("classifies nested collection fields by the same built-in value capability", () => {
    expect(
      getToolcraftCollectionItemKeyframeCapability({
        defaultValue: 60,
        keyframeable: true,
        type: "slider",
      }),
    ).toEqual({ capable: true, reason: "control-type" });
    expect(
      getToolcraftCollectionItemKeyframeCapability({
        defaultValue: false,
        keyframeable: true,
        type: "switch",
      }),
    ).toEqual({ capable: false, reason: "control-type" });
  });
});
