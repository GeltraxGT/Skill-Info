import { describe, expect, it } from "vitest";
import {
  defineToolcraft,
  fireEvent,
  renderControlsPanel,
  renderControlsPanelWithSchema,
  screen,
  waitFor,
} from "../testing/controls-panel-test-utils";

describe("ControlsPanel color layout controls", () => {
  it("fills an existing inline column without halving the color a second time", () => {
    const schema = defineToolcraft({
      base: {
        identity: { id: "color-inline", title: "Color inline" },
        canvas: { enabled: false },
        panels: { controls: { title: "Controls", sections: [{
          id: "mask", title: "Mask",
          controls: {
            size: { applicability: { mode: "always" }, type: "text", label: "Size", target: "mask.size", defaultValue: "12" },
            color: { applicability: { mode: "always" }, type: "color", label: "Tint", target: "mask.tint", defaultValue: "#8979FF" },
          },
        }] } },
      },
      modules: [],
    });
    renderControlsPanelWithSchema(schema);
    const field = screen.getByLabelText("Tint hex").closest('[data-slot="field"]')!;
    expect(field.closest('[data-control-layout-columns="2"]')).toBeTruthy();
    expect(field.classList.contains("w-full")).toBe(true);
  });

  it("stores real Color edits in the canonical string shape", async () => {
    renderControlsPanel();
    const input = screen.getByLabelText("Fill hex") as HTMLInputElement;

    fireEvent.change(input, { target: { value: "#E02067" } });
    fireEvent.keyDown(input, { key: "Enter" });

    await waitFor(() => {
      const values = JSON.parse(
        screen.getByTestId("values-json").textContent ?? "{}",
      );
      expect(values["style.fill"]).toBe("#E02067");
    });
  });

  it("renders paired color controls as one compound color grid item", () => {
    renderControlsPanel();

    const fillInput = screen.getByLabelText("Fill hex");
    const colorControlList = fillInput.closest("[data-control-list]");
    const colorSection = fillInput.closest("section");

    expect(colorSection?.textContent).toContain("Fill & Stroke");
    expect(screen.getByLabelText("Stroke hex")).toBeTruthy();
    expect(colorControlList?.children).toHaveLength(1);
  });

  it("keeps an odd trailing plain color half-width in a color bank", () => {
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
                  accent1: {
                    applicability: { mode: "always" as const },
                    defaultValue: "#9CE6FF",
                    label: "Accent 1",
                    target: "accent.shade1",
                    type: "color",
                  },
                  accent2: {
                    applicability: { mode: "always" as const },
                    defaultValue: "#FF7A90",
                    label: "Accent 2",
                    target: "accent.shade2",
                    type: "color",
                  },
                  accent3: {
                    applicability: { mode: "always" as const },
                    defaultValue: "#FFD166",
                    label: "Accent 3",
                    target: "accent.shade3",
                    type: "color",
                  },
                  accent4: {
                    applicability: { mode: "always" as const },
                    defaultValue: "#8BF38B",
                    label: "Accent 4",
                    target: "accent.shade4",
                    type: "color",
                  },
                  accent5: {
                    applicability: { mode: "always" as const },
                    defaultValue: "#BDA8FF",
                    label: "Accent 5",
                    target: "accent.shade5",
                    type: "color",
                  },
                },
                title: "Accent Shades",
              },
            ],
            title: "Generation Controls",
          },
        },
      },
      modules: [],
    });

    const { container } = renderControlsPanelWithSchema(schema);
    const pairedColorRows = container.querySelectorAll(
      '[data-slot="color-control-grid"]',
    );
    const trailingColorButtonGroup = screen
      .getByLabelText("Accent 5 hex")
      .closest('[data-slot="button-group"]');
    const trailingColorWidthContainer = trailingColorButtonGroup?.closest('[data-slot="field"]');

    expect(pairedColorRows).toHaveLength(2);
    expect(trailingColorWidthContainer?.className).toContain("w-[calc((100%-10px)/2)]");
    expect(trailingColorWidthContainer?.classList.contains("w-full")).toBe(false);
  });

  it.each([
    { types: ["color"], half: [false], title: "one plain color" },
    { types: ["color", "colorOpacity"], half: [false, false], title: "plain then opacity" },
    { types: ["colorOpacity", "color"], half: [false, false], title: "opacity then plain" },
    { types: ["color", "color", "colorOpacity"], half: [true, true, false], title: "plain pair then opacity" },
    { types: ["color", "color", "color", "colorOpacity"], half: [true, true, false, false], title: "plain pair with a stacked remainder" },
  ] as const)("allocates widths for $title", ({ types, half }) => {
    const names = ["Fill", "Stroke", "Shadow", "Glow"];
    const schema = defineToolcraft({
      base: {
        identity: { id: "color-widths", title: "Color widths" },
        canvas: { enabled: false },
        panels: { controls: { title: "Controls", sections: [{
          id: "appearance",
          title: "Appearance",
          controls: Object.fromEntries(types.map((type, index) => [
            `tone${index}`,
            {
              applicability: { mode: "always" as const },
              type,
              label: names[index],
              target: `appearance.tone${index}`,
              defaultValue: type === "color" ? "#8979FF" : { hex: "#FFB85C", opacity: 65 },
            },
          ])),
        }] } },
      },
      modules: [],
    });
    renderControlsPanelWithSchema(schema);
    for (const [index, expectedHalf] of half.entries()) {
      const field = screen.getByLabelText(`${names[index]} hex`).closest('[data-slot="field"]')!;
      const inPairedRow = Boolean(field.closest('[data-slot="color-control-grid"]'));
      const hasHalfWidth = field.className.includes("w-[calc((100%-10px)/2)]");
      expect(inPairedRow || hasHalfWidth).toBe(expectedHalf);
    }
  });

  it("shows authored color field labels inside color-only sections", () => {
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
                  fillColor: {
                    applicability: { mode: "always" as const },
                    defaultValue: "#C1FF00",
                    label: "Fill",
                    target: "shape.fill",
                    type: "color",
                  },
                  strokeColor: {
                    applicability: { mode: "always" as const },
                    defaultValue: "#FF6A00",
                    label: "Stroke",
                    target: "shape.stroke",
                    type: "color",
                  },
                  shadowColor: {
                    applicability: { mode: "always" as const },
                    defaultValue: { hex: "#000000", opacity: 45 },
                    label: "Shadow",
                    target: "shape.shadow",
                    type: "colorOpacity",
                  },
                },
                title: "Appearance",
              },
            ],
            title: "Generation Controls",
          },
        },
      },
      modules: [],
    });

    const { container } = renderControlsPanelWithSchema(schema);
    const labels = [
      ...container.querySelectorAll("[data-control-field-label]"),
    ].map((label) => label.textContent);

    expect(labels).toContain("Fill");
    expect(labels).toContain("Stroke");
    expect(labels).toContain("Shadow");
    expect(screen.getByLabelText("Fill hex")).toBeTruthy();
    expect(screen.getByLabelText("Shadow opacity")).toBeTruthy();
  });

  it.each([
    { label: false, visible: false, title: "explicitly hidden" },
    { label: undefined, visible: false, title: "omitted" },
    { label: true, visible: true, title: "explicitly enabled" },
  ] as const)("keeps $title color-bank labels consistent across paired and single fields", ({ label, visible }) => {
    const schema = defineToolcraft({
      base: {
        identity: { id: "color-labels", title: "Color labels" },
        canvas: { enabled: false },
        panels: { controls: { title: "Controls", sections: [{
          id: "palette", title: "Palette",
          controls: Object.fromEntries([1, 2, 3].map((index) => [
            `Color ${index}`,
            { applicability: { mode: "always" as const }, type: "color" as const,
              ...(label === undefined ? {} : { label }),
              target: `palette.color${index}`, defaultValue: "#8979FF" },
          ])),
        }] } },
      },
      modules: [],
    });
    const { container } = renderControlsPanelWithSchema(schema);
    expect(container.querySelectorAll("[data-control-field-label]")).toHaveLength(visible ? 3 : 0);
    for (const index of [1, 2, 3]) {
      expect(screen.getByLabelText(`Color ${index} hex`)).toBeTruthy();
    }
  });

  it("shows color field labels inside mixed semantic sections", () => {
    const schema = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {
          controls: {
            sections: [
              {
                id: "test-section-3",
                controls: {
                  maskSize: {
                    applicability: { mode: "always" as const },
                    defaultValue: "180",
                    label: "Mask size",
                    target: "mask.size",
                    type: "text",
                  },
                  maskColor: {
                    applicability: { mode: "always" as const },
                    defaultValue: "#0EA5E9",
                    label: "Color",
                    target: "mask.color",
                    type: "color",
                  },
                  glowColor: {
                    applicability: { mode: "always" as const },
                    defaultValue: { hex: "#C1FF00", opacity: 72 },
                    label: "Glow",
                    target: "mask.glow",
                    type: "colorOpacity",
                  },
                },
                title: "Mask",
              },
            ],
            title: "Generation Controls",
          },
        },
      },
      modules: [],
    });

    const { container } = renderControlsPanelWithSchema(schema);
    const labels = [
      ...container.querySelectorAll("[data-control-field-label]"),
    ].map((label) => label.textContent);

    expect(labels).toContain("Color");
    expect(labels).toContain("Glow");
    expect(screen.getByLabelText("Color hex")).toBeTruthy();
    expect(screen.getByLabelText("Glow opacity")).toBeTruthy();
  });

  it("renders color opacity as one compound color and opacity control", async () => {
    const schema = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {
          controls: {
            sections: [
              {
                id: "test-section-4",
                controls: {
                  textColor: {
                    applicability: { mode: "always" as const },
                    defaultValue: { hex: "#C1FF00", opacity: 72 },
                    label: "Text color",
                    target: "text.color",
                    type: "colorOpacity",
                  },
                },
                title: "Typography",
              },
            ],
            title: "Generation Controls",
          },
        },
      },
      modules: [],
    });

    renderControlsPanelWithSchema(schema);

    expect(screen.getByLabelText("Text color hex")).toBeTruthy();
    expect(screen.getByLabelText("Text color opacity")).toBeTruthy();
    expect(
      (screen.getByLabelText("Text color opacity") as HTMLInputElement).value,
    ).toBe("72");

    const textColorOpacityInput = screen.getByLabelText(
      "Text color opacity",
    ) as HTMLInputElement;

    fireEvent.change(textColorOpacityInput, {
      target: { value: "55" },
    });
    fireEvent.blur(textColorOpacityInput);

    await waitFor(() => {
      expect(
        JSON.parse(screen.getByTestId("text-color-value").textContent ?? "{}"),
      ).toEqual({
        hex: "#C1FF00",
        opacity: 55,
      });
    });
  });

  it("keeps two color opacity controls stacked even when an inline row is requested", () => {
    const schema = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {
          controls: {
            sections: [
              {
                id: "test-section-5",
                controls: {
                  fillColor: {
                    applicability: { mode: "always" as const },
                    defaultValue: { hex: "#0EA5E9", opacity: 82 },
                    label: "Fill",
                    target: "shape.fill",
                    type: "colorOpacity",
                  },
                  strokeColor: {
                    applicability: { mode: "always" as const },
                    defaultValue: { hex: "#111827", opacity: 100 },
                    label: "Stroke",
                    target: "shape.stroke",
                    type: "colorOpacity",
                  },
                },
                layoutGroups: [
                  {
                    columns: 2,
                    controls: ["fillColor", "strokeColor"],
                    layout: "inline",
                  },
                ],
                title: "Shape",
              },
            ],
            title: "Generation Controls",
          },
        },
      },
      modules: [],
    });

    const { container } = renderControlsPanelWithSchema(schema);
    const inlineGroup = container.querySelector<HTMLElement>(
      '[data-control-layout="inline"][data-control-layout-columns="2"]',
    );
    const fillOpacityInput = screen.getByLabelText("Fill opacity");
    const strokeOpacityInput = screen.getByLabelText("Stroke opacity");

    expect(inlineGroup).toBeNull();
    expect(fillOpacityInput).toBeTruthy();
    expect(strokeOpacityInput).toBeTruthy();
  });

  it("keeps mixed plain color and color opacity controls stacked when opacity is present", () => {
    const schema = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {
          controls: {
            sections: [
              {
                id: "test-section-6",
                controls: {
                  backgroundColor: {
                    applicability: { mode: "always" as const },
                    defaultValue: "#0E0E0E",
                    label: "Background",
                    target: "background.color",
                    type: "color",
                  },
                  textColor: {
                    applicability: { mode: "always" as const },
                    defaultValue: { hex: "#FFFFFF", opacity: 88 },
                    label: "Text",
                    target: "text.color",
                    type: "colorOpacity",
                  },
                },
                layoutGroups: [
                  {
                    columns: 2,
                    controls: ["backgroundColor", "textColor"],
                    layout: "inline",
                  },
                ],
                title: "Colors",
              },
            ],
            title: "Generation Controls",
          },
        },
      },
      modules: [],
    });

    const { container } = renderControlsPanelWithSchema(schema);
    const inlineGroup = container.querySelector<HTMLElement>(
      '[data-control-layout="inline"][data-control-layout-columns="2"]',
    );

    expect(inlineGroup).toBeNull();
    expect(screen.getByLabelText("Background hex")).toBeTruthy();
    expect(screen.getByLabelText("Text opacity")).toBeTruthy();
  });

  it("keeps mixed numeric and color opacity controls stacked even when an inline row is requested", () => {
    const schema = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {
          controls: {
            sections: [
              {
                id: "test-section-7",
                controls: {
                  maskSize: {
                    applicability: { mode: "always" as const },
                    defaultValue: "180",
                    label: "Mask size",
                    target: "mask.size",
                    type: "text",
                  },
                  maskColor: {
                    applicability: { mode: "always" as const },
                    defaultValue: { hex: "#0EA5E9", opacity: 82 },
                    label: "Color",
                    target: "mask.color",
                    type: "colorOpacity",
                  },
                },
                layoutGroups: [
                  {
                    columns: 2,
                    controls: ["maskSize", "maskColor"],
                    layout: "inline",
                  },
                ],
                title: "Mask",
              },
            ],
            title: "Generation Controls",
          },
        },
      },
      modules: [],
    });

    const { container } = renderControlsPanelWithSchema(schema);
    const inlineGroup = container.querySelector<HTMLElement>(
      '[data-control-layout="inline"][data-control-layout-columns="2"]',
    );

    expect(inlineGroup).toBeNull();
    expect(container.textContent).toContain("Mask size");
    expect(screen.getByLabelText("Color hex")).toBeTruthy();
    expect(
      (screen.getByLabelText("Color opacity") as HTMLInputElement).value,
    ).toBe("82");
  });
});
