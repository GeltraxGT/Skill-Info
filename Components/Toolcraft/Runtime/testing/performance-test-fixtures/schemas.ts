import { mediaSourceModule } from "../../modules/built-ins/media-source/media-source-module";
import { defineToolcraft } from "../../schema/define-toolcraft";

export const testSchema = defineToolcraft({
  base: {
    identity: { id: "runtime-test", title: "Toolcraft App" },
    canvas: {
      enabled: true,
      sizing: { mode: "intrinsic-media" },
    },
    panels: {
      controls: {
        sections: [
          {
            id: "test-section-1",
            controls: {
              density: {
                applicability: { mode: "always" as const },
                defaultValue: 4,
                label: "Density",
                max: 12,
                min: 1,
                performanceReason:
                  "Density changes the amount of rendered output.",
                performanceRole: "workload",
                target: "render.density",
                type: "slider",
              },
              mode: {
                applicability: { mode: "always" as const },
                defaultValue: "soft",
                label: "Mode",
                options: [
                  { label: "Soft", value: "soft" },
                  { label: "Sharp", value: "sharp" },
                ],
                performanceReason:
                  "Mode changes rendering branches but not workload size.",
                performanceRole: "responsiveness",
                target: "render.mode",
                type: "select",
              },
            },
          },
        ],
        title: "Runtime Controls",
      },
    },
  },
  modules: [],
});

export const ordinarySliderSchema = defineToolcraft({
  base: {
    identity: { id: "runtime-test", title: "Toolcraft App" },
    canvas: {
      enabled: true,
      sizing: { mode: "intrinsic-media" },
    },
    panels: {
      controls: {
        sections: [
          {
            id: "test-section-2",
            controls: {
              opacity: {
                applicability: { mode: "always" as const },
                defaultValue: 50,
                label: "Opacity",
                max: 100,
                min: 0,
                performanceReason:
                  "Opacity changes a lightweight uniform value.",
                performanceRole: "responsiveness",
                target: "render.opacity",
                type: "slider",
              },
            },
          },
        ],
        title: "Runtime Controls",
      },
    },
  },
  modules: [],
});

export const rangeSliderSchema = defineToolcraft({
  base: {
    identity: { id: "runtime-test", title: "Toolcraft App" },
    canvas: {
      enabled: true,
      sizing: { mode: "intrinsic-media" },
    },
    panels: {
      controls: {
        sections: [
          {
            id: "test-section-3",
            controls: {
              band: {
                applicability: { mode: "always" as const },
                defaultValue: [20, 80],
                label: "Band",
                max: 100,
                min: 0,
                performanceReason:
                  "Band changes a lightweight bounded interval.",
                performanceRole: "responsiveness",
                target: "render.band",
                type: "rangeSlider",
              },
            },
          },
        ],
        title: "Runtime Controls",
      },
    },
  },
  modules: [],
});

export const largeTextSchema = defineToolcraft({
  base: {
    identity: { id: "runtime-test", title: "Toolcraft App" },
    canvas: {
      enabled: true,
      sizing: { mode: "intrinsic-media" },
    },
    panels: {
      controls: {
        sections: [
          {
            id: "test-section-4",
            controls: {
              content: {
                applicability: { mode: "always" as const },
                defaultValue: "",
                label: "Content",
                performanceReason:
                  "Content length changes text layout and renderer workload.",
                performanceRole: "workload",
                target: "product.content",
                type: "code",
              },
            },
          },
        ],
        title: "Runtime Controls",
      },
    },
  },
  modules: [],
});

export const mediaUploadSchema = defineToolcraft({
  base: {
    identity: { id: "runtime-test", title: "Toolcraft App" },
    canvas: {
      enabled: true,
      sizing: { mode: "intrinsic-media" },
      upload: true,
    },
    panels: {
      controls: {
        sections: [
          {
            id: "test-section-5",
            controls: {
              source: {
                applicability: { mode: "always" as const },
                defaultValue: null,
                label: "Source image",
                performanceReason:
                  "Uploaded media dimensions change renderer workload.",
                performanceRole: "responsiveness",
                target: "source.image",
                type: "fileDrop",
              },
            },
            title: "Source",
          },
        ],
        title: "Runtime Controls",
      },
    },
  },
  modules: [mediaSourceModule()],
});
