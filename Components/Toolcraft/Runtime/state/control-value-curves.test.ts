import { describe, expect, it } from "vitest";
import {
  decodeToolcraftBuiltInControlValue,
  decodeToolcraftBuiltInControlDefault,
} from "./control-value-codecs";

describe("canonical curve values", () => {
  const candidate = {
    activeChannel: "RGB",
    points: {
      RGB: [
        { x: 1.1, y: 2 },
        { x: 0.5, y: 0.2 },
        { x: -1, y: -1 },
        { x: 0.5, y: 0.8 },
      ],
    },
    selectedPointIndex: 0,
  };
  const expected = {
    activeChannel: "RGB",
    points: {
      RGB: [
        { x: 0, y: 0 },
        { x: 0.5, y: 0.8 },
        { x: 1, y: 1 },
      ],
    },
    selectedPointIndex: 2,
  };
  it("normalizes defaults and imported/edited points identically, preserving selection identity", () => {
    expect(decodeToolcraftBuiltInControlValue({ type: "curves" }, candidate)).toEqual({
      accepted: true,
      value: expected,
    });
    expect(
      decodeToolcraftBuiltInControlDefault({ type: "curves", defaultValue: candidate }),
    ).toEqual({ accepted: true, value: expected });
  });
  it("rejects a curve with fewer than two distinct input coordinates", () => {
    expect(
      decodeToolcraftBuiltInControlValue(
        { type: "curves" },
        {
          activeChannel: "RGB",
          points: {
            RGB: [
              { x: 0.5, y: 0.2 },
              { x: 0.5, y: 0.8 },
            ],
          },
        },
      ),
    ).toEqual({ accepted: false });
  });
});
