import { render } from "@testing-library/react";
import type * as React from "react";
import { vi } from "vitest";

import { mediaSourceModule } from "../../modules/built-ins/media-source/media-source-module";
import { defineToolcraft } from "../../schema/define-toolcraft";
import type { ToolcraftProductSceneBoundsProvider } from "../../scene";
import type { ToolcraftInitialState } from "../../state/types";
import { ToolcraftRoot } from "../app-shell/toolcraft-root";
import { ToolcraftMediaPresentationProvider } from "../app-shell/toolcraft-media-presentation";
import { createTestMediaBootstrapUrls } from "../app-shell/toolcraft-source-asset-test-support";
import { useToolcraft } from "../app-shell/use-toolcraft";
import { CanvasShell } from "./canvas-shell";
import { ToolcraftProductSceneBoundsBoundary } from "./product-scene-surface";

export function createSchema() {
  return defineToolcraft({
    base: {
      identity: { id: "runtime-test", title: "Toolcraft App" },
      canvas: {
        enabled: true,
        size: { width: 300, height: 200, unit: "px" },
        upload: true,
      },
      panels: {},
    },
    modules: [mediaSourceModule()],
  });
}

export function createIntrinsicMediaSchema() {
  return defineToolcraft({
    base: {
      identity: { id: "runtime-test", title: "Toolcraft App" },
      canvas: {
        enabled: true,
        sizing: { mode: "intrinsic-media" },
        upload: true,
      },
      panels: {},
    },
    modules: [mediaSourceModule()],
  });
}

export function createBackgroundSchema() {
  return defineToolcraft({
    base: {
      identity: { id: "runtime-test", title: "Toolcraft App" },
      canvas: {
        enabled: true,
        size: { width: 300, height: 200, unit: "px" },
        sizing: { mode: "editable-output" },
        upload: true,
      },
      panels: {
        controls: {
          sections: [
            {
              id: "test-section-1",
              controls: {
                includeBackground: {
                  applicability: { mode: "always" as const },
                  defaultValue: true,
                  target: "export.includeBackground",
                  type: "switch",
                },
                background: {
                  applicability: { mode: "always" as const },
                  defaultValue: "#D4CECA",
                  target: "appearance.background",
                  type: "color",
                },
              },
              title: "Background",
            },
          ],
          title: "Controls",
        },
      },
    },
    modules: [mediaSourceModule()],
  });
}

export function createUploadDefaultSchema() {
  return defineToolcraft({
    base: {
      identity: { id: "runtime-test", title: "Toolcraft App" },
      canvas: {
        enabled: true,
        upload: true,
      },
      panels: {},
    },
    modules: [mediaSourceModule()],
  });
}

export function CanvasStateProbe() {
  const { state } = useToolcraft();
  const firstImage = state.mediaAssets.find(
    (asset) => asset.assetKind === "image",
  );

  return (
    <>
      <span data-testid="canvas-offset">
        {state.canvas.offset.x},{state.canvas.offset.y}
      </span>
      <span data-testid="canvas-zoom">{state.canvas.zoom}</span>
      <span data-testid="media-count">{state.mediaAssets.length}</span>
      <span data-testid="media-size">
        {firstImage?.size?.width ?? 0},{firstImage?.size?.height ?? 0}
      </span>
      <span data-testid="media-targets">
        {state.mediaAssets
          .map((asset) => asset.sourceTarget ?? "none")
          .join(",")}
      </span>
      <span data-testid="media-kinds">
        {state.mediaAssets.map((asset) => asset.assetKind).join(",")}
      </span>
    </>
  );
}

export function mockCanvasRect(canvas: HTMLElement): void {
  vi.spyOn(canvas, "getBoundingClientRect").mockReturnValue({
    bottom: 600,
    height: 600,
    left: 0,
    right: 800,
    toJSON: () => ({}),
    top: 0,
    width: 800,
    x: 0,
    y: 0,
  });
}

type RenderCanvasShellOptions = {
  afterCanvas?: React.ReactNode;
  children?: React.ReactNode;
  frameProps?: React.HTMLAttributes<HTMLDivElement>;
  infiniteCanvasContent?: React.ReactNode;
  initialState?: ToolcraftInitialState;
  productSceneBoundsProvider?: ToolcraftProductSceneBoundsProvider;
  schema?: ReturnType<typeof defineToolcraft>;
};

export function renderCanvasShell({
  afterCanvas,
  children,
  frameProps,
  infiniteCanvasContent,
  initialState,
  productSceneBoundsProvider,
  schema = createSchema(),
}: RenderCanvasShellOptions = {}) {
  const { style, ...restFrameProps } = frameProps ?? {};

  return render(
    <ToolcraftRoot initialState={initialState} schema={schema}>
      <ToolcraftMediaPresentationProvider
        bootstrapUrls={createTestMediaBootstrapUrls(schema, initialState)}
        resources={null}
      >
        <div
          {...restFrameProps}
          style={{ height: 640, position: "relative", width: 640, ...style }}
        >
          <ToolcraftProductSceneBoundsBoundary
            boundsProvider={productSceneBoundsProvider}
          >
            <CanvasShell infiniteCanvasContent={infiniteCanvasContent}>
              {children}
            </CanvasShell>
          </ToolcraftProductSceneBoundsBoundary>
          {afterCanvas}
        </div>
      </ToolcraftMediaPresentationProvider>
    </ToolcraftRoot>,
  );
}
