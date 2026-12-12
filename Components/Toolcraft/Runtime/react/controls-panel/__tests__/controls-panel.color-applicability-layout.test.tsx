import { describe, expect, it } from "vitest";

import {
  defineToolcraft,
  fireEvent,
  renderControlsPanelWithSchema,
  screen,
  waitFor,
} from "../testing/controls-panel-test-utils";

describe("ControlsPanel applicable color layout", () => {
  it("keeps a standalone plain color full width when its opacity peer becomes inactive", async () => {
    const schema = defineToolcraft({
      base: {
        identity: { id: "color-opacity-applicability", title: "Color opacity" },
        canvas: { enabled: false },
        panels: { controls: { title: "Controls", sections: [
          {
            id: "options", title: "Options",
            controls: { tintEnabled: {
              applicability: { mode: "always" }, type: "switch",
              label: "Tint enabled", target: "palette.tintEnabled", defaultValue: true,
            } },
          },
          {
            id: "appearance", title: "Appearance",
            controls: {
              fill: {
                applicability: { mode: "always" }, type: "color",
                label: "Fill", target: "palette.fill", defaultValue: "#8979FF",
              },
              tint: {
                applicability: { mode: "conditional", all: [{ equals: true, target: "palette.tintEnabled" }] },
                type: "colorOpacity", label: "Tint", target: "palette.tint",
                defaultValue: { hex: "#FFB85C", opacity: 65 },
              },
            },
          },
        ] } },
      },
      modules: [],
    });
    renderControlsPanelWithSchema(schema);
    const fill = screen.getByLabelText("Fill hex");
    const isHalfWidth = () => fill.closest('[data-slot="field"]')!.className.includes("w-[calc((100%-10px)/2)]");
    expect(isHalfWidth()).toBe(false);
    fireEvent.click(screen.getByRole("switch", { name: "Tint enabled" }));
    await waitFor(() => {
      expect(screen.queryByLabelText("Tint hex")).toBeNull();
      expect(isHalfWidth()).toBe(false);
    });
    fireEvent.click(screen.getByRole("switch", { name: "Tint enabled" }));
    await waitFor(() => {
      expect(screen.getByLabelText("Tint opacity")).toBeTruthy();
      expect(isHalfWidth()).toBe(false);
    });
  });

  it("pairs mixed-section colors only inside the same semantic group", async () => {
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
                  trackEnabled: {
                    applicability: { mode: "always" as const },
                    defaultValue: true,
                    label: "Track",
                    target: "track.enabled",
                    type: "switch",
                  },
                  trackColor: {
                    applicability: {
                      all: [{ equals: true, target: "track.enabled" }],
                      mode: "conditional",
                    },
                    defaultValue: "#F1F1F1",
                    label: "Track color",
                    semanticGroup: "track-line",
                    target: "track.color",
                    type: "color",
                  },
                  lowerColor: {
                    applicability: { mode: "always" as const },
                    defaultValue: "#7A9CBD",
                    label: "Lower",
                    semanticGroup: "track-range",
                    target: "track.lower",
                    type: "color",
                  },
                  upperColor: {
                    applicability: { mode: "always" as const },
                    defaultValue: "#52AAFF",
                    label: "Upper",
                    semanticGroup: "track-range",
                    target: "track.upper",
                    type: "color",
                  },
                },
                title: "Track Appearance",
              },
            ],
            title: "Generation Controls",
          },
        },
      },
      modules: [],
    });

    const { container } = renderControlsPanelWithSchema(schema);
    const colorRows = [
      ...container.querySelectorAll('[data-slot="color-control-grid"]'),
    ];

    expect(colorRows).toHaveLength(1);
    expect(colorRows[0]?.textContent).toContain("Lower");
    expect(colorRows[0]?.textContent).toContain("Upper");
    expect(colorRows[0]?.textContent).not.toContain("Track color");

    const trackSwitch = container.querySelector<HTMLElement>(
      '[data-toolcraft-control-id="trackEnabled"] [role="switch"]',
    );
    expect(trackSwitch).toBeTruthy();
    fireEvent.click(trackSwitch as HTMLElement);

    await waitFor(() => {
      expect(screen.queryByLabelText("Track color hex")).toBeNull();
      expect(screen.getByLabelText("Lower hex")).toBeTruthy();
      expect(screen.getByLabelText("Upper hex")).toBeTruthy();
    });
  });

  it("keeps visible members of an implicit color bank when a peer is hidden", () => {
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
                  secondaryEnabled: {
                    applicability: { mode: "always" as const },
                    defaultValue: false,
                    label: "Secondary",
                    target: "palette.secondaryEnabled",
                    type: "switch",
                  },
                },
                title: "Palette Options",
              },
              {
                id: "test-section-3",
                controls: {
                  primaryColor: {
                    applicability: { mode: "always" as const },
                    defaultValue: "#F1F1F1",
                    label: "Primary",
                    target: "palette.primary",
                    type: "color",
                  },
                  secondaryColor: {
                    applicability: {
                      all: [
                        { equals: true, target: "palette.secondaryEnabled" },
                      ],
                      mode: "conditional",
                    },
                    defaultValue: "#7A9CBD",
                    label: "Secondary",
                    target: "palette.secondary",
                    type: "color",
                  },
                },
                title: "Palette Roles",
              },
            ],
            title: "Generation Controls",
          },
        },
      },
      modules: [],
    });

    renderControlsPanelWithSchema(schema);

    expect(screen.getByLabelText("Primary hex")).toBeTruthy();
    expect(screen.queryByLabelText("Secondary hex")).toBeNull();
    expect(screen.getByLabelText("Primary hex").closest('[data-slot="field"]')!.classList.contains("w-full")).toBe(true);
  });
});
