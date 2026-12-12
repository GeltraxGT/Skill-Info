import { describe, expect, it } from "vitest";
import {
  defineToolcraft,
  fireEvent,
  renderControlsPanelWithSchema,
  screen,
} from "../testing/controls-panel-test-utils";

const sourceColors = Array.from({ length: 19 }, (_, index) =>
  index === 18 ? "#654321" : "#DFFF1A",
);

describe("ControlsPanel source color bank", () => {
  it("keeps a source-sized badge palette on built-in color controls", () => {
    const schema = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: false },
        panels: {
          controls: {
            sections: [
              {
                id: "test-section-1",
                controls: {
                  sections: {
                    applicability: { mode: "always" as const },
                    defaultValue: sourceColors,
                    itemControl: {
                      label: "Section",
                      type: "color",
                    },
                    label: "Sections",
                    target: "fills.sections",
                    type: "sourceCollection",
                  },
                },
                title: "Fill Sections",
              },
            ],
            title: "Controls",
          },
        },
      },
      modules: [],
    });

    const { container } = renderControlsPanelWithSchema(schema);

    expect(
      screen.getAllByRole("button", { name: /^Pick Section \d+$/u }),
    ).toHaveLength(19);
    expect(
      screen.getByRole("button", { name: "Pick Section 19" }),
    ).toBeTruthy();
    expect(
      screen.queryByRole("button", { name: "Pick Section 20" }),
    ).toBeNull();
    expect(screen.queryByRole("button", { name: /Add/u })).toBeNull();
    expect(screen.queryByRole("button", { name: /Remove/u })).toBeNull();
    expect(
      container.querySelector('[data-slot="source-collection-items-grid"]')
        ?.children,
    ).toHaveLength(19);

    const lastColor = screen.getByRole("textbox", { name: "Section 19 hex" });
    fireEvent.change(lastColor, { target: { value: "#123456" } });
    fireEvent.blur(lastColor);

    const values = JSON.parse(
      screen.getByTestId("values-json").textContent ?? "{}",
    );
    expect(values["fills.sections"]).toEqual([
      ...sourceColors.slice(0, 18),
      "#123456",
    ]);
  });
});
