import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { encodeToolcraftModelDocument } from "../../model-import/canonical/model-document-codec";
import { createValidModelDocument } from "../../model-import/canonical/model-document-test-support";
import { model3dModule } from "../../modules/built-ins/model-3d/model-3d-module";
import { defineToolcraft } from "../../schema/define-toolcraft";
import type { ToolcraftControlSchema } from "../../schema/types";
import { ToolcraftRoot } from "../app-shell/toolcraft-root";
import { createModelCanvasLayerTestBinding as createBinding } from "./model-canvas-layer.test-support";
import {
  ToolcraftModelCanvasLayer,
  ToolcraftModelCanvasLayers,
} from "./model-canvas-layer";
import { ToolcraftModelRenderProvider } from "./model-render-provider";

afterEach(() => {
  cleanup();
});

function createUploadSchema(
  controls: Record<string, import("../../schema/types").ToolcraftControlSchema>,
) {
  return defineToolcraft({
    base: {
      identity: { id: "runtime-test", title: "Toolcraft App" },
      canvas: { enabled: true },
      panels: {
        controls: {
          sections: [{ id: "test-section-1", controls, title: "Source" }],
          title: "Controls",
        },
      },
    },
    modules: [model3dModule()],
  });
}

const asset = {
  activeDocumentRef: "document:a",
  fileName: "cube.glb",
  id: "model-1",
  layerId: "layer-1",
  lifecycle: "clean" as const,
  sourceTarget: "source.model",
};

describe("ToolcraftModelCanvasLayer", () => {
  it("renders through the target binding and preserves layer selection semantics", async () => {
    const binding = createBinding();
    const dispatch = vi.fn();
    const interactionHandlers = {
      onLostPointerCapture: vi.fn(),
      onPointerCancel: vi.fn(),
      onPointerDown: vi.fn(),
      onPointerMove: vi.fn(),
      onPointerUp: vi.fn(),
    };
    const bytes = encodeToolcraftModelDocument(createValidModelDocument());
    const resolveResource = vi.fn(async () => bytes);
    const bindings = { "source.model": binding };
    const standardBinding = createBinding();
    const view = render(
      <ToolcraftModelRenderProvider
        bindings={bindings}
        resolveResource={resolveResource}
        standardBinding={standardBinding}
      >
        <ToolcraftModelCanvasLayer
          asset={asset}
          dispatch={dispatch}
          interactionHandlers={interactionHandlers}
          orientation={{ position: [0, 0, 5], up: [0, 1, 0] }}
          phase="analyzing"
          presentationRect={{ height: 200, width: 300, x: 0, y: 0 }}
          selected={false}
          target="source.model"
          viewport={{ height: 200, width: 300 }}
        />
      </ToolcraftModelRenderProvider>,
    );

    await waitFor(() => expect(binding.renderPreview).toHaveBeenCalledTimes(1));
    await waitFor(() =>
      expect(
        screen
          .getByRole("button", { name: "Select cube.glb" })
          .getAttribute("data-canvas-model-render-status"),
      ).toBe("ready"),
    );
    expect(
      screen
        .getByRole("button", { name: "Select cube.glb" })
        .getAttribute("data-canvas-model-phase"),
    ).toBe("analyzing");
    expect(
      screen
        .getByRole("button", { name: "Select cube.glb" })
        .getAttribute("data-canvas-model-target"),
    ).toBe("source.model");
    expect(
      screen
        .getByRole("button", { name: "Select cube.glb" })
        .getAttribute("data-toolcraft-model-orbit-surface"),
    ).toBe("true");
    expect(
      screen
        .getByRole("button", { name: "Select cube.glb" })
        .getAttribute("data-canvas-model-orientation"),
    ).toBe('{"position":[0,0,5],"up":[0,1,0]}');
    expect(binding.create).toHaveBeenCalledWith(
      expect.objectContaining({ presentationOpacity: 0.4 }),
      expect.objectContaining({ acquirePresentation: expect.any(Function) }),
    );

    fireEvent.click(screen.getByRole("button", { name: "Select cube.glb" }));
    expect(dispatch).toHaveBeenCalledWith({
      layerId: "layer-1",
      type: "layers.select",
    });

    view.rerender(
      <ToolcraftModelRenderProvider
        bindings={bindings}
        resolveResource={resolveResource}
        standardBinding={standardBinding}
      >
        <ToolcraftModelCanvasLayer
          asset={asset}
          dispatch={dispatch}
          interactionHandlers={interactionHandlers}
          orientation={{ position: [5, 0, 0], up: [0, 1, 0] }}
          phase="clean"
          presentationRect={{ height: 200, width: 300, x: 0, y: 0 }}
          selected
          target="source.model"
          viewport={{ height: 200, width: 300 }}
        />
      </ToolcraftModelRenderProvider>,
    );

    await waitFor(() => {
      expect(
        screen
          .getByRole("button", { name: "Select cube.glb" })
          .getAttribute("data-selected"),
      ).toBe("true");
      expect(
        screen
          .getByRole("button", { name: "Select cube.glb" })
          .getAttribute("data-canvas-model-phase"),
      ).toBe("clean");
      expect(
        screen
          .getByRole("button", { name: "Select cube.glb" })
          .getAttribute("data-canvas-model-orientation"),
      ).toBe('{"position":[5,0,0],"up":[0,1,0]}');
      expect(binding.update).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ presentationOpacity: 1 }),
        expect.anything(),
      );
    });

    act(() => view.unmount());
    expect(binding.dispose).toHaveBeenCalledTimes(1);
  });

  it("never exposes stale render readiness while a changed request is pending", async () => {
    let resolveUpdate: (() => void) | undefined;
    const updatePending = new Promise<void>((resolve) => {
      resolveUpdate = resolve;
    });
    const binding = createBinding();
    binding.update = vi.fn(() => updatePending);
    const bytes = encodeToolcraftModelDocument(createValidModelDocument());
    const bindings = { "source.model": binding };
    const resolveResource = async () => bytes;
    const standardBinding = createBinding();
    const view = render(
      <ToolcraftModelRenderProvider
        bindings={bindings}
        resolveResource={resolveResource}
        standardBinding={standardBinding}
      >
        <ToolcraftModelCanvasLayer
          asset={asset}
          dispatch={vi.fn()}
          phase="clean"
          presentationRect={{ height: 200, width: 300, x: 0, y: 0 }}
          selected={false}
          target="source.model"
          viewport={{ height: 200, width: 300 }}
        />
      </ToolcraftModelRenderProvider>,
    );
    const layer = screen.getByRole("button", { name: "Select cube.glb" });
    await waitFor(() =>
      expect(layer.getAttribute("data-canvas-model-render-status")).toBe(
        "ready",
      ),
    );

    view.rerender(
      <ToolcraftModelRenderProvider
        bindings={bindings}
        resolveResource={resolveResource}
        standardBinding={standardBinding}
      >
        <ToolcraftModelCanvasLayer
          asset={asset}
          dispatch={vi.fn()}
          phase="repairing"
          presentationRect={{ height: 200, width: 300, x: 0, y: 0 }}
          selected={false}
          target="source.model"
          viewport={{ height: 200, width: 300 }}
        />
      </ToolcraftModelRenderProvider>,
    );

    expect(layer.getAttribute("data-canvas-model-render-status")).toBe(
      "pending",
    );
    resolveUpdate?.();
    await waitFor(() =>
      expect(layer.getAttribute("data-canvas-model-render-status")).toBe(
        "ready",
      ),
    );
  });

  it("renders a first staged direct-canvas document before an asset is committed", async () => {
    const binding = createBinding();
    const bytes = encodeToolcraftModelDocument(createValidModelDocument());
    const operation = Object.freeze({
      phase: "analyzing" as const,
      stagedDocumentRef: "document:staged",
      target: "canvas.direct",
    });
    const schema = defineToolcraft({
      base: {
        identity: { id: "runtime-test", title: "Toolcraft App" },
        canvas: { enabled: true },
        panels: {},
      },
      modules: [],
    });

    const view = render(
      <ToolcraftRoot schema={schema}>
        <ToolcraftModelRenderProvider
          bindings={{ "canvas.direct": binding }}
          resolveResource={async () => bytes}
          standardBinding={createBinding()}
        >
          <ToolcraftModelCanvasLayers
            dispatch={vi.fn()}
            operationSource={{
              getOperation: () => operation,
              subscribe: () => () => {},
            }}
            operationTargets={["canvas.direct"]}
          />
        </ToolcraftModelRenderProvider>
      </ToolcraftRoot>,
    );

    await waitFor(() => expect(binding.renderPreview).toHaveBeenCalledTimes(1));
    expect(binding.create).toHaveBeenCalledWith(
      expect.objectContaining({
        canonicalDocumentRef: "document:staged",
        presentationOpacity: 0.4,
      }),
      expect.anything(),
    );
    const modelLayer = document.querySelector(
      '[data-canvas-model-target="canvas.direct"]',
    );
    expect(modelLayer?.getAttribute("role")).toBeNull();
    expect(modelLayer?.getAttribute("data-canvas-model-phase")).toBe(
      "analyzing",
    );
    await waitFor(() =>
      expect(modelLayer?.getAttribute("data-canvas-model-render-status")).toBe(
        "ready",
      ),
    );
  });

  it("prewarms only configured model controls and ignores generic upload operation targets", async () => {
    const imageBinding = createBinding();
    const modelBinding = createBinding();
    const schema = createUploadSchema({
      image: {
        applicability: { mode: "always" as const },
        assetKind: "image",
        target: "source.image",
        type: "fileDrop",
      },
      model: {
        applicability: { mode: "always" as const },
        assetKind: "model",
        target: "source.model",
        type: "fileDrop",
      },
    });

    const view = render(
      <ToolcraftRoot schema={schema}>
        <ToolcraftModelRenderProvider
          bindings={{
            "source.image": imageBinding,
            "source.model": modelBinding,
          }}
          resolveResource={async () => null}
          standardBinding={createBinding()}
        >
          <ToolcraftModelCanvasLayers
            dispatch={vi.fn()}
            operationTargets={["source.image"]}
          />
        </ToolcraftModelRenderProvider>
      </ToolcraftRoot>,
    );

    const modelPrewarm = await waitFor(() => {
      const element = view.container.querySelector(
        '[data-canvas-model-prewarm-target="source.model"]',
      );
      expect(element?.getAttribute("data-canvas-model-render-status")).toBe(
        "ready",
      );
      return element;
    });
    expect(modelPrewarm).not.toBeNull();
    expect(
      modelPrewarm?.hasAttribute("data-toolcraft-model-orbit-surface"),
    ).toBe(false);
    expect(modelBinding.preparePreview).toHaveBeenCalledTimes(1);
    expect(imageBinding.preparePreview).not.toHaveBeenCalled();
    expect(
      view.container.querySelector(
        '[data-canvas-model-prewarm-target="source.image"]',
      ),
    ).toBeNull();
  });

  it("prepares an isolated renderer for every configured model target", async () => {
    const primaryBinding = createBinding();
    const secondaryBinding = createBinding();
    const schema = createUploadSchema({
      primary: {
        applicability: { mode: "always" as const },
        assetKind: "model",
        target: "models.primary",
        type: "fileDrop",
      },
      secondary: {
        applicability: { mode: "always" as const },
        assetKind: "model",
        target: "models.secondary",
        type: "fileDrop",
      },
    });

    const view = render(
      <ToolcraftRoot schema={schema}>
        <ToolcraftModelRenderProvider
          bindings={{
            "models.primary": primaryBinding,
            "models.secondary": secondaryBinding,
          }}
          resolveResource={async () => null}
          standardBinding={createBinding()}
        >
          <ToolcraftModelCanvasLayers dispatch={vi.fn()} />
        </ToolcraftModelRenderProvider>
      </ToolcraftRoot>,
    );

    await waitFor(() => {
      expect(
        view.container.querySelectorAll(
          '[data-canvas-model-prewarm-target][data-canvas-model-render-status="ready"]',
        ),
      ).toHaveLength(2);
    });
    expect(primaryBinding.preparePreview).toHaveBeenCalledTimes(1);
    expect(secondaryBinding.preparePreview).toHaveBeenCalledTimes(1);
  });
});
