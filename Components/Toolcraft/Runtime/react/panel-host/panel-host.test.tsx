import { fireEvent, render, screen } from "@testing-library/react";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";

import { defineToolcraft } from "../../schema/define-toolcraft";
import { ToolcraftRoot } from "../app-shell/toolcraft-root";
import { ToolcraftPanelHost, PanelHost } from "./panel-host";
import { useToolcraft } from "../app-shell/use-toolcraft";

function PanelOffsetReader() {
  const { dispatch, state } = useToolcraft();

  return (
    <>
      <button
        onClick={() =>
          dispatch({
            offset: { x: 40, y: 80 },
            panelId: "toolbar",
            type: "panels.setOffset",
          })
        }
        type="button"
      >
        Move toolbar
      </button>
      <span data-testid="toolbar-offset">
        {state.panels.toolbar.offset.x},{state.panels.toolbar.offset.y}
      </span>
      <ToolcraftPanelHost panelType="toolbar">
        <div>Toolbar</div>
      </ToolcraftPanelHost>
    </>
  );
}

describe("PanelHost", () => {
  it("renders default placement attributes for a panel type", () => {
    const { container } = render(
      <PanelHost panelType="toolbar">
        <div>Toolbar</div>
      </PanelHost>,
    );

    const host = container.querySelector(
      "[data-slot='toolcraft-runtime-panel-host']",
    );

    expect(host?.getAttribute("data-panel-type")).toBe("toolbar");
    expect(host?.getAttribute("data-drag-mode")).toBe("panel");
    expect(host?.getAttribute("data-snap-edges")).toBe("top bottom");
  });

  it("anchors the timeline above and toolbar below by default", () => {
    const { container } = render(
      <>
        <PanelHost panelType="timeline">
          <div>Timeline</div>
        </PanelHost>
        <PanelHost panelType="toolbar">
          <div>Toolbar</div>
        </PanelHost>
      </>,
    );

    const timelineWrapper = container.querySelector(
      "[data-slot='toolcraft-runtime-panel-host'][data-panel-type='timeline']",
    )?.parentElement;
    const toolbarWrapper = container.querySelector(
      "[data-slot='toolcraft-runtime-panel-host'][data-panel-type='toolbar']",
    )?.parentElement;

    expect(timelineWrapper?.classList.contains("top-2.5")).toBe(true);
    expect(timelineWrapper?.classList.contains("bottom-2.5")).toBe(false);
    expect(toolbarWrapper?.classList.contains("bottom-2.5")).toBe(true);
    expect(toolbarWrapper?.classList.contains("top-2.5")).toBe(false);
  });

  it("resets a panel on double click", () => {
    const handleReset = vi.fn();
    const handlePlacementChange = vi.fn();
    const handlePositionChange = vi.fn();
    const { container } = render(
      <PanelHost
        onPlacementChange={handlePlacementChange}
        onPositionChange={handlePositionChange}
        onResetPosition={handleReset}
        panelType="toolbar"
      >
        <div>Toolbar</div>
      </PanelHost>,
    );

    const host = container.querySelector(
      "[data-slot='toolcraft-runtime-panel-host']",
    );

    expect(host).not.toBeNull();
    fireEvent.doubleClick(host as Element);

    expect(handleReset).toHaveBeenCalledTimes(1);
    expect(handlePlacementChange).toHaveBeenCalledWith({
      offset: { x: 0, y: 0 },
      snapEdge: undefined,
    });
    expect(handlePositionChange).toHaveBeenCalledWith({ x: 0, y: 0 });
  });

  it("does not reset when double clicking an ignored child control", () => {
    const handleReset = vi.fn();
    render(
      <PanelHost onResetPosition={handleReset} panelType="toolbar">
        <button type="button">Zoom</button>
      </PanelHost>,
    );

    fireEvent.doubleClick(screen.getByRole("button", { name: "Zoom" }));

    expect(handleReset).not.toHaveBeenCalled();
  });

  it("lets the runtime reset stored panel offsets", () => {
    const schema = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {},
      },
      modules: [],
    });
    const { container } = render(
      <ToolcraftRoot schema={schema}>
        <PanelOffsetReader />
      </ToolcraftRoot>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Move toolbar" }));
    expect(screen.getByTestId("toolbar-offset").textContent).toBe("40,80");

    const host = container.querySelector(
      "[data-slot='toolcraft-runtime-panel-host']",
    );

    expect(host).not.toBeNull();
    fireEvent.doubleClick(host as Element);

    expect(screen.getByTestId("toolbar-offset").textContent).toBe("0,0");
  });
});
