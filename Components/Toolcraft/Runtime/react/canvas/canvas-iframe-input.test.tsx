import { cleanup, fireEvent, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { CanvasStateProbe, mockCanvasRect, renderCanvasShell } from "./canvas-shell-test-utils";
afterEach(() => {
  cleanup();
  localStorage.clear();
});
it("retargeted frame wheel pans only full-height documents while pinch always zooms canvas", () => {
  renderCanvasShell({ afterCanvas: <CanvasStateProbe /> });
  const canvas = screen.getByRole("application", { name: "Canvas viewport" });
  mockCanvasRect(canvas);
  const frame = document.createElement("iframe");
  canvas.append(frame);
  frame.dataset.toolcraftDocumentScroll = "native";
  const wheel = (zoom = false) =>
    fireEvent(
      frame,
      new WheelEvent("wheel", {
        bubbles: true,
        cancelable: true,
        clientX: 400,
        clientY: 300,
        deltaX: 10,
        deltaY: -20,
        ctrlKey: zoom,
      }),
    );
  expect(wheel()).toBe(false);
  expect(screen.getByTestId("canvas-offset").textContent).toBe("0,0");
  expect(wheel(true)).toBe(false);
  expect(screen.getByTestId("canvas-zoom").textContent).toBe("110");
  frame.dataset.toolcraftDocumentScroll = "canvas";
  expect(wheel()).toBe(false);
  expect(screen.getByTestId("canvas-offset").textContent).toBe("-10,20");
});
