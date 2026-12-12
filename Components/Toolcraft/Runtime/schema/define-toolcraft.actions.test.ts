import { describe, expect, it } from "vitest";

import { defineToolcraft } from "./define-toolcraft";
import { getProductSections } from "./define-toolcraft-test-utils";

describe("defineToolcraft panel actions", () => {
  it("preserves controls panel action sections and render metadata", () => {
    const app = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {
          controls: {
            sections: [
              {
                id: "test-section-1",
                actionGroup: "secondary",
                controls: {
                  footer: {
                    applicability: { mode: "always" as const },
                    actions: [
                      {
                        command: "controls.reset",
                        label: "Reset",
                        value: "reset",
                        variant: "outline",
                      },
                      {
                        command: "controls.apply",
                        label: "Apply",
                        value: "apply",
                        variant: "default",
                      },
                    ],
                    target: "panel.actions",
                    type: "panelActions",
                  },
                },
                layout: "standalone",
              },
              {
                id: "test-section-2",
                controls: {
                  opacity: {
                    applicability: { mode: "always" as const },
                    defaultValue: 75,
                    max: 100,
                    min: 0,
                    target: "selectedLayer.opacity",
                    type: "slider",
                    unit: "%",
                  },
                },
                title: "Sliders",
              },
            ],
            title: "Controls",
          },
        },
      },
      modules: [],
    });

    const [slidersSection, actionsSection] = getProductSections(app);

    expect(slidersSection?.controls.opacity?.type).toBe("slider");
    expect(actionsSection?.actionGroup).toBe("secondary");
    expect(actionsSection?.controls.footer?.actions?.[0]).toMatchObject({
      command: "controls.reset",
      value: "reset",
    });
  });

  it("hoists panel action controls into the sticky footer even without actionGroup", () => {
    const app = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {
          controls: {
            sections: [
              {
                id: "test-section-3",
                controls: {
                  footer: {
                    applicability: { mode: "always" as const },
                    actions: [
                      {
                        command: "controls.reset",
                        label: "Reset",
                        value: "reset",
                        variant: "outline",
                      },
                      {
                        command: "controls.apply",
                        label: "Apply",
                        value: "apply",
                        variant: "default",
                      },
                    ],
                    target: "panel.actions",
                    type: "panelActions",
                  },
                  prompt: {
                    applicability: { mode: "always" as const },
                    defaultValue: "Describe the output",
                    label: "Prompt",
                    target: "generation.prompt",
                    type: "text",
                  },
                },
                title: "Export",
              },
            ],
            title: "Controls",
          },
        },
      },
      modules: [],
    });

    const sections = app.panels.controls?.sections ?? [];
    const promptSection = sections.find((section) => section.controls.prompt);
    const footerSection = sections.at(-1);

    expect(promptSection?.title).toBe("Prompt");
    expect(promptSection?.controls.footer).toBeUndefined();
    expect(footerSection?.actionGroup).toBe("secondary");
    expect(footerSection?.layout).toBe("standalone");
    expect(footerSection?.title).toBe("Export");
    expect(footerSection?.controls.footer?.type).toBe("panelActions");
  });

  it("merges split footer action sections into one compact footer row", () => {
    const app = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {
          controls: {
            sections: [
              {
                id: "test-section-4",
                actionGroup: "primary",
                controls: {
                  export: {
                    applicability: { mode: "always" as const },
                    actions: [
                      {
                        label: "Export PNG",
                        value: "export",
                        variant: "default",
                      },
                    ],
                    target: "panel.export",
                    type: "panelActions",
                  },
                },
              },
              {
                id: "test-section-5",
                actionGroup: "secondary",
                controls: {
                  copy: {
                    applicability: { mode: "always" as const },
                    actions: [
                      {
                        label: "Copy PNG",
                        value: "copy",
                        variant: "outline",
                      },
                    ],
                    target: "panel.copy",
                    type: "panelActions",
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

    const sections = app.panels.controls?.sections ?? [];
    const footerSections = sections.filter((section) => section.actionGroup);
    const footerActions = footerSections[0]?.controls.footer?.actions ?? [];

    expect(footerSections).toHaveLength(1);
    expect(footerActions).toHaveLength(2);
    expect(footerActions[0]).toMatchObject({
      value: "copy",
      variant: "outline",
    });
    expect(footerActions[1]).toMatchObject({
      value: "export",
      variant: "default",
    });
  });
});
