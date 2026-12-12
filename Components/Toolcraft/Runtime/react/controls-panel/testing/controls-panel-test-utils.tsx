import {
  act,
  cleanup,
  createEvent,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { FileDrop, Panel } from "@repo/ui";
import {
  DEFAULT_COLOR_FORMAT_MODE,
  getColorSurfaceModel,
  getColorSurfaceSliderConfig,
  getColorSurfaceStyle,
  getColorSurfaceThumbPosition,
  getSurfaceHsvColor,
  StyleGuideColorPicker,
} from "@repo/ui/controls";
import * as React from "react";
import { afterEach, beforeAll, vi } from "vitest";

import { timelineModule } from "../../../modules/built-ins/timeline/timeline-module";
import { defineToolcraft } from "../../../schema/define-toolcraft";
import type { ResolvedToolcraftAppSchema } from "../../../schema/resolved-app-schema";
import type { ToolcraftInitialState } from "../../../state/types";
import { CanvasShell } from "../../canvas/canvas-shell";
import { ControlsPanel } from "../controls-panel";
import { ToolcraftRoot } from "../../app-shell/toolcraft-root";
import { ToolcraftMediaPresentationProvider } from "../../app-shell/toolcraft-media-presentation";
import { createTestMediaBootstrapUrls } from "../../app-shell/toolcraft-source-asset-test-support";
import { useToolcraft } from "../../app-shell/use-toolcraft";

export {
  act,
  CanvasShell,
  cleanup,
  ControlsPanel,
  createEvent,
  DEFAULT_COLOR_FORMAT_MODE,
  defineToolcraft,
  FileDrop,
  fireEvent,
  getColorSurfaceModel,
  getColorSurfaceSliderConfig,
  getColorSurfaceStyle,
  getColorSurfaceThumbPosition,
  getSurfaceHsvColor,
  Panel,
  React,
  render,
  screen,
  StyleGuideColorPicker,
  ToolcraftRoot,
  vi,
  waitFor,
};

beforeAll(() => {
  Object.defineProperty(window, "matchMedia", {
    value: (query: string) => ({
      addEventListener: () => undefined,
      addListener: () => undefined,
      dispatchEvent: () => false,
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      onchange: null,
      removeEventListener: () => undefined,
      removeListener: () => undefined,
    }),
    writable: true,
  });

  window.requestAnimationFrame ??= ((callback: FrameRequestCallback) =>
    window.setTimeout(
      () => callback(performance.now()),
      0,
    )) as typeof window.requestAnimationFrame;
  window.cancelAnimationFrame ??= ((handle: number) =>
    window.clearTimeout(handle)) as typeof window.cancelAnimationFrame;
});

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

export function createSchema() {
  return defineToolcraft({
    base: {
      identity: { id: "runtime-test", title: "Toolcraft App" },
      canvas: { enabled: true, size: { height: 180, unit: "px", width: 320 } },
      panels: {
        controls: {
          sections: [
            {
              id: "test-section-1",
              controls: {
                prompt: {
                  applicability: { mode: "always" as const },
                  defaultValue: "Initial prompt",
                  description: "Describe the generated result.",
                  label: "Prompt",
                  target: "generation.prompt",
                  type: "text",
                },
                opacity: {
                  applicability: { mode: "always" as const },
                  defaultValue: 75,
                  label: "Opacity",
                  max: 100,
                  min: 0,
                  target: "selectedLayer.opacity",
                  type: "slider",
                  unit: "%",
                },
                staticOpacity: {
                  applicability: { mode: "always" as const },
                  defaultValue: 40,
                  keyframeable: false,
                  label: "Static opacity",
                  max: 100,
                  min: 0,
                  target: "style.staticOpacity",
                  type: "slider",
                  unit: "%",
                },
                blend: {
                  applicability: { mode: "always" as const },
                  defaultValue: "normal",
                  label: "Blend",
                  options: [
                    { label: "Normal", value: "normal" },
                    { label: "Screen", value: "screen" },
                  ],
                  target: "style.blend",
                  type: "segmented",
                },
                enabled: {
                  applicability: { mode: "always" as const },
                  defaultValue: true,
                  label: "Enabled",
                  target: "generation.enabled",
                  type: "switch",
                },
              },
              title: "Basic",
            },
            {
              id: "test-section-2",
              controls: {
                anchor: {
                  applicability: { mode: "always" as const },
                  defaultValue: "center",
                  label: "Anchor",
                  target: "generation.anchor",
                  type: "anchorGrid",
                },
              },
              layout: "standalone",
            },
            {
              id: "test-section-3",
              controls: {
                image: {
                  applicability: { mode: "always" as const },
                  defaultValue: "image-1",
                  items: [
                    {
                      alt: "Image 1",
                      src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'/%3E",
                      value: "image-1",
                    },
                    {
                      alt: "Image 2",
                      src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'/%3E",
                      value: "image-2",
                    },
                  ],
                  label: "Image",
                  target: "input.image",
                  type: "imagePicker",
                },
              },
              layout: "standalone",
            },
            {
              id: "test-section-4",
              controls: {
                outputMix: {
                  applicability: { mode: "always" as const },
                  label: "Output Mix",
                  target: "style.outputMix",
                  type: "channelMixer",
                },
              },
              layout: "standalone",
              title: "Output Mix",
            },
            {
              id: "test-section-5",
              controls: {
                curves: {
                  applicability: { mode: "always" as const },
                  label: false,
                  target: "style.curves",
                  type: "curves",
                },
              },
              layout: "standalone",
            },
            {
              id: "test-section-6",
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
            {
              id: "test-section-7",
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
          ],
          title: "Generation Controls",
        },
      },
    },
    modules: [timelineModule({ mode: "keyframes" })],
  });
}

export function StateProbe() {
  const { dispatch, state } = useToolcraft();

  return (
    <>
      <button
        onClick={() =>
          dispatch({ expanded: true, type: "timeline.setExpanded" })
        }
        type="button"
      >
        Expand timeline
      </button>
      <span data-testid="prompt-value">
        {String(state.values["generation.prompt"])}
      </span>
      <span data-testid="enabled-value">
        {String(state.values["generation.enabled"])}
      </span>
      <span data-testid="image-value">
        {String(state.values["input.image"])}
      </span>
      <span data-testid="font-value">
        {JSON.stringify(state.values["typography.font"])}
      </span>
      <span data-testid="text-color-value">
        {JSON.stringify(state.values["text.color"])}
      </span>
      <span data-testid="gradient-value">
        {JSON.stringify(state.values["style.gradient"])}
      </span>
      <span data-testid="canvas-size">
        {state.canvas.size.width},{state.canvas.size.height}
      </span>
      <span data-testid="media-count">{state.mediaAssets.length}</span>
      <span data-testid="media-ids">
        {state.mediaAssets.map((asset) => asset.id).join(",")}
      </span>
      <span data-testid="media-sizes">
        {state.mediaAssets
          .map((asset) =>
            asset.assetKind === "image" && asset.size
              ? `${asset.size.width}x${asset.size.height}`
              : "none",
          )
          .join(",")}
      </span>
      <span data-testid="media-transforms">
        {JSON.stringify(
          state.mediaAssets.map((asset) =>
            asset.assetKind === "image" ? (asset.transform ?? null) : null,
          ),
        )}
      </span>
      <span data-testid="timeline-expanded">
        {String(state.timeline.expanded)}
      </span>
      <span data-testid="timeline-panel-extended">
        {String(state.panels.timeline.extended)}
      </span>
      <span data-testid="timeline-panel-hidden">
        {String(state.panels.timeline.hidden)}
      </span>
      <span data-testid="timeline-keyframes">
        {JSON.stringify(state.timeline.keyframeGroups)}
      </span>
      <span data-testid="values-json">{JSON.stringify(state.values)}</span>
    </>
  );
}

export function renderControlsPanel(
  props: Partial<React.ComponentProps<typeof ControlsPanel>> = {},
  initialState?: ToolcraftInitialState,
) {
  return renderControlsPanelWithSchema(createSchema(), props, initialState);
}

export function renderControlsPanelWithSchema(
  schema: ResolvedToolcraftAppSchema,
  props: Partial<React.ComponentProps<typeof ControlsPanel>> = {},
  initialState?: ToolcraftInitialState,
) {
  return render(
    <ToolcraftRoot initialState={initialState} schema={schema}>
      <ToolcraftMediaPresentationProvider
        bootstrapUrls={createTestMediaBootstrapUrls(schema, initialState)}
        resources={null}
      >
        <ControlsPanel framed={false} {...props} />
        <StateProbe />
      </ToolcraftMediaPresentationProvider>
    </ToolcraftRoot>,
  );
}
