import { defineToolcraftCustomControlType } from "./custom-control-type";
import { describe, expect, it } from "vitest";

import { model3dModule } from "../modules/built-ins/model-3d/model-3d-module";
import { defineToolcraft } from "./define-toolcraft";
import type { ToolcraftControlSchema } from "./types";
import {
  createFileDropSchema,
  getSourceControl,
  MODEL_LIMIT_KEYS,
} from "./define-toolcraft.control-sections.test-support";

describe("defineToolcraft fileDrop normalization", () => {
  it("keeps model limits as positive safe integers at or below protected ceilings", () => {
    const defaultApp = defineToolcraft(
      createFileDropSchema({ assetKind: "model" }, [model3dModule()]),
    );
    const defaultLimits = getSourceControl(defaultApp)?.modelLimits;

    expect(defaultLimits).toBeDefined();
    expect(Object.keys(defaultLimits ?? {}).sort()).toEqual(
      [...MODEL_LIMIT_KEYS].sort(),
    );

    for (const limitName of MODEL_LIMIT_KEYS) {
      const ceiling = defaultLimits?.[limitName];

      expect(ceiling).toSatisfy(
        (value: unknown) =>
          Number.isSafeInteger(value) && (value as number) > 0,
      );

      if (ceiling === undefined) {
        throw new Error(`Missing protected model import limit ${limitName}.`);
      }

      const narrowedLimit = Math.max(1, Math.floor(ceiling / 2));
      const narrowedApp = defineToolcraft(
        createFileDropSchema(
          {
            assetKind: "model",
            modelLimits: { [limitName]: narrowedLimit },
          },
          [model3dModule()],
        ),
      );

      expect(getSourceControl(narrowedApp)?.modelLimits?.[limitName]).toBe(
        narrowedLimit,
      );
      expect(() =>
        defineToolcraft(
          createFileDropSchema(
            {
              assetKind: "model",
              modelLimits: { [limitName]: ceiling + 1 },
            },
            [model3dModule()],
          ),
        ),
      ).toThrow(
        new RegExp(`model fileDrop.*${limitName}.*protected ceiling`, "u"),
      );
    }
  });

  it("rejects fractional model import limits", () => {
    expect(() =>
      defineToolcraft(
        createFileDropSchema(
          {
            assetKind: "model",
            modelLimits: { maxNodes: 1.5 },
          },
          [model3dModule()],
        ),
      ),
    ).toThrow(/model fileDrop.*maxNodes.*safe integer/u);
  });

  it.each(["unsupportedLimit", ""])(
    "rejects unknown modelLimits own key %j",
    (unknownLimitName) => {
      expect(() =>
        defineToolcraft(
          createFileDropSchema(
            {
              assetKind: "model",
              modelLimits: { [unknownLimitName]: 1 },
            },
            [model3dModule()],
          ),
        ),
      ).toThrow(/model fileDrop.*unsupported model limit/u);
    },
  );

  it("snapshots modelLimits descriptors without invoking proxy getters", () => {
    let maxNodesReads = 0;
    let ownKeysCalls = 0;
    const modelLimits = new Proxy(
      { maxNodes: 500 },
      {
        get(target, property, receiver) {
          if (property === "maxNodes") {
            maxNodesReads += 1;
          }

          return Reflect.get(target, property, receiver);
        },
        ownKeys(target) {
          ownKeysCalls += 1;
          return ownKeysCalls === 1 ? Reflect.ownKeys(target) : [];
        },
      },
    );

    const app = defineToolcraft(
      createFileDropSchema({ assetKind: "model", modelLimits }, [
        model3dModule(),
      ]),
    );

    expect(getSourceControl(app)?.modelLimits?.maxNodes).toBe(500);
    expect(ownKeysCalls).toBe(1);
    expect(maxNodesReads).toBe(0);
  });

  it("keeps model fileDrops structural while custom control types stay open", () => {
    const validModelControl: ToolcraftControlSchema = {
      applicability: { mode: "always" as const },
      assetKind: "model",
      modelFormats: ["glb"],
      modelLimits: { maxNodes: 500 },
      multiple: false,
      target: "source.model",
      topologyProfile: "solid-mesh",
      type: "fileDrop",
    };
    const validCustomControl: ToolcraftControlSchema = {
      applicability: { mode: "always" as const },
      assetKind: "image",
      multiple: true,
      target: "product.mask",
      type: defineToolcraftCustomControlType("productMaskEditor"),
    };
    const acceptControl = (_control: ToolcraftControlSchema): void => {};

    // @ts-expect-error Model fileDrops require multiple to be false when provided.
    acceptControl({
      applicability: { mode: "always" as const },
      assetKind: "model",
      multiple: true,
      target: "source.model",
      type: "fileDrop",
    });

    // @ts-expect-error Model asset kinds are reserved for fileDrop controls.
    acceptControl({
      applicability: { mode: "always" as const },
      assetKind: "model",
      target: "product.model",
      type: defineToolcraftCustomControlType("productModelEditor"),
    });

    // @ts-expect-error Non-model controls cannot declare modelFormats.
    acceptControl({
      applicability: { mode: "always" as const },
      assetKind: "image",
      modelFormats: ["glb"] as const,
      target: "source.image",
      type: "fileDrop",
    });

    // @ts-expect-error Non-model controls cannot declare modelLimits.
    acceptControl({
      applicability: { mode: "always" as const },
      modelLimits: { maxNodes: 500 },
      target: "product.mask",
      type: defineToolcraftCustomControlType("productMaskEditor"),
    });

    // @ts-expect-error Non-model controls cannot declare topologyProfile.
    acceptControl({
      applicability: { mode: "always" as const },
      target: "product.mask",
      topologyProfile: "realtime-mesh",
      type: defineToolcraftCustomControlType("productMaskEditor"),
    });

    expect([validModelControl.type, validCustomControl.type]).toEqual([
      "fileDrop",
      "productMaskEditor",
    ]);
  });
});
