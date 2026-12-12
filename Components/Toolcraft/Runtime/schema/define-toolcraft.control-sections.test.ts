import { describe, expect, it } from "vitest";

import { mediaSourceModule } from "../modules/built-ins/media-source/media-source-module";
import { defineToolcraft } from "./define-toolcraft";
import { getProductSections } from "./define-toolcraft-test-utils";

describe("defineToolcraft control section semantics", () => {
  it("preserves section visibility and explicit control applicability", () => {
    const app = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {
          controls: {
            sections: [
              {
                id: "test-section-1",
                controls: {
                  partnerLogo: {
                    target: "coBrand.partnerLogo",
                    type: "fileDrop",
                    applicability: {
                      all: [
                        {
                          equals: "logo",
                          target: "coBrand.identityMode",
                        },
                      ],
                      mode: "conditional" as const,
                    },
                  },
                },
                title: "Partner Logo",
                visibleWhen: {
                  equals: "co-brand",
                  target: "cover.templateId",
                },
              },
            ],
            title: "Controls",
          },
        },
      },
      modules: [mediaSourceModule()],
    });
    const [section] = getProductSections(app);

    expect(section?.visibleWhen).toEqual({
      equals: "co-brand",
      target: "cover.templateId",
    });
    expect(section?.controls.partnerLogo?.applicability).toEqual({
      all: [
        {
          equals: "logo",
          target: "coBrand.identityMode",
        },
      ],
      mode: "conditional",
      origin: "explicit",
    });
  });

  it("adds an implicit title while preserving standalone section layout intent", () => {
    const sections = [
      {
        id: "test-section-2",
        controls: {
          palette: {
            applicability: { mode: "always" as const },
            target: "style.palette",
            type: "palette",
          },
        },
        layout: "standalone",
      },
    ] as const;

    const app = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {
          controls: {
            sections,
            title: "Controls",
          },
        },
      },
      modules: [],
    });

    expect(getProductSections(app)[0]?.layout).toBe("standalone");
    expect(getProductSections(app)[0]?.title).toBe("Palette");
  });

  it("adds semantic implicit titles to standalone color sections", () => {
    const app = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {
          controls: {
            sections: [
              {
                id: "test-section-2",
                controls: {
                  fill: {
                    applicability: { mode: "always" as const },
                    defaultValue: "#C1FF00",
                    label: "Fill",
                    target: "style.fill",
                    type: "color",
                  },
                  stroke: {
                    applicability: { mode: "always" as const },
                    defaultValue: "#FF6A00",
                    label: "Stroke",
                    target: "style.stroke",
                    type: "color",
                  },
                },
                layout: "standalone",
              },
            ],
            title: "Controls",
          },
        },
      },
      modules: [],
    });

    expect(getProductSections(app)[0]?.layout).toBe("standalone");
    expect(getProductSections(app)[0]?.title).toBe("Fill & Stroke");

    const inferredLayoutApp = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {
          controls: {
            sections: [
              {
                id: "test-section-3",
                controls: {
                  fill: {
                    applicability: { mode: "always" as const },
                    defaultValue: "#C1FF00",
                    label: "Fill",
                    target: "style.fill",
                    type: "color",
                  },
                },
              },
            ],
            title: "Controls",
          },
        },
      },
      modules: [],
    });

    expect(getProductSections(inferredLayoutApp)[0]?.title).toBe("Fill");
  });

  it("replaces generic color section titles with a semantic fallback", () => {
    const genericColorApp = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {
          controls: {
            sections: [
              {
                id: "test-section-4",
                controls: {
                  color: {
                    applicability: { mode: "always" as const },
                    defaultValue: "#C1FF00",
                    label: "Color",
                    target: "style.color",
                    type: "color",
                  },
                },
                layout: "standalone",
              },
            ],
            title: "Controls",
          },
        },
      },
      modules: [],
    });

    const genericColorsApp = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {
          controls: {
            sections: [
              {
                id: "test-section-5",
                controls: {
                  color: {
                    applicability: { mode: "always" as const },
                    defaultValue: "#C1FF00",
                    label: "Color",
                    target: "style.color",
                    type: "color",
                  },
                  colors: {
                    applicability: { mode: "always" as const },
                    defaultValue: "#FF6A00",
                    label: "Colors",
                    target: "style.colors",
                    type: "color",
                  },
                },
                layout: "standalone",
              },
            ],
            title: "Controls",
          },
        },
      },
      modules: [],
    });
    const explicitGenericTitleApp = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {
          controls: {
            sections: [
              {
                id: "test-section-6",
                controls: {
                  accent: {
                    applicability: { mode: "always" as const },
                    defaultValue: "#C1FF00",
                    label: "Accent",
                    target: "style.accent",
                    type: "color",
                  },
                },
                layout: "standalone",
                title: "Colors",
              },
            ],
            title: "Controls",
          },
        },
      },
      modules: [],
    });

    expect(getProductSections(genericColorApp)[0]?.title).toBe("Appearance");
    expect(getProductSections(genericColorsApp)[0]?.title).toBe("Appearance");
    expect(getProductSections(explicitGenericTitleApp)[0]?.title).toBe(
      "Appearance",
    );
  });

  it("keeps color controls inside semantic mixed sections", () => {
    const app = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {
          controls: {
            sections: [
              {
                id: "test-section-7",
                controls: {
                  connections: {
                    applicability: { mode: "always" as const },
                    defaultValue: "10",
                    label: "Connections",
                    target: "animation.square1.connections",
                    type: "text",
                  },
                  hoverRadius: {
                    applicability: { mode: "always" as const },
                    defaultValue: 200,
                    label: "Hover radius",
                    max: 500,
                    min: 50,
                    target: "animation.square1.hoverRadius",
                    type: "slider",
                    unit: "px",
                  },
                  color: {
                    applicability: { mode: "always" as const },
                    defaultValue: "#DEF135",
                    label: "Color",
                    target: "animation.square1.color",
                    type: "color",
                  },
                },
                title: "Square 1 (Right)",
              },
            ],
            title: "Controls",
          },
        },
      },
      modules: [],
    });

    const productSections = getProductSections(app);

    expect(productSections).toHaveLength(1);
    expect(productSections[0]?.title).toBe("Square 1 (Right)");
    expect(Object.keys(productSections[0]?.controls ?? {})).toEqual([
      "connections",
      "hoverRadius",
      "color",
    ]);
  });

  it("keeps mode-gated standalone controls inside their semantic section", () => {
    const app = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {
          controls: {
            sections: [
              {
                id: "test-section-8",
                controls: {
                  sourceMode: {
                    applicability: { mode: "always" as const },
                    defaultValue: "preset",
                    label: "Source",
                    options: [
                      { label: "Preset", value: "preset" },
                      { label: "Image", value: "image" },
                    ],
                    target: "source.mode",
                    type: "segmented",
                  },
                  sourceUpload: {
                    accept: "image/*",
                    assetKind: "image",
                    defaultValue: null,
                    label: "Image",
                    target: "source.upload",
                    type: "fileDrop",
                    applicability: {
                      all: [{ equals: "image", target: "source.mode" }],
                      mode: "conditional" as const,
                    },
                  },
                },
                title: "Source",
              },
            ],
            title: "Controls",
          },
        },
      },
      modules: [mediaSourceModule()],
    });

    const productSections = getProductSections(app);

    expect(productSections).toHaveLength(1);
    expect(productSections[0]?.title).toBe("Source");
    expect(productSections[0]?.layout).toBeUndefined();
    expect(Object.keys(productSections[0]?.controls ?? {})).toEqual([
      "sourceMode",
      "sourceUpload",
    ]);
  });
});
