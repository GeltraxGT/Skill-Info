import { describe, expect, it } from "vitest";
import {
  DEFAULT_COLOR_FORMAT_MODE,
  fireEvent,
  getColorSurfaceModel,
  getColorSurfaceSliderConfig,
  getColorSurfaceStyle,
  getColorSurfaceThumbPosition,
  getSurfaceHsvColor,
  render,
  screen,
  StyleGuideColorPicker,
  vi,
  waitFor
} from "../testing/controls-panel-test-utils";

describe("ControlsPanel color picker surface models", () => {
  it("applies color picker slider changes while dragging", async () => {
    const onChange = vi.fn();

    render(<StyleGuideColorPicker value="#C1FF00" onChange={onChange} />);

    const hueInput = screen.getByLabelText("Color hue");
    const hueSlider = hueInput.closest<HTMLElement>(
      "[data-base-ui-slider-control]",
    );
    if (!hueSlider) {
      throw new Error("Expected the public Slider control surface.");
    }
    Object.defineProperties(hueSlider, {
      getBoundingClientRect: {
        configurable: true,
        value: () => ({
          bottom: 18,
          height: 18,
          left: 0,
          right: 360,
          top: 0,
          width: 360,
          x: 0,
          y: 0,
          toJSON: () => ({}),
        }),
      },
      hasPointerCapture: {
        configurable: true,
        value: () => true,
      },
      releasePointerCapture: {
        configurable: true,
        value: vi.fn(),
      },
      setPointerCapture: {
        configurable: true,
        value: vi.fn(),
      },
    });

    fireEvent.pointerDown(hueSlider, { buttons: 1, clientX: 0, pointerId: 1 });
    fireEvent.pointerMove(document, {
      buttons: 1,
      clientX: 180,
      pointerId: 1,
    });
    await waitFor(() => {
      expect(onChange).toHaveBeenLastCalledWith("#00ffff");
    });
    fireEvent.pointerUp(hueSlider, { clientX: 180, pointerId: 1 });
  });

  it("uses HSL as the default color field format with the Figma-style HSL surface", () => {
    const defaultModel = getColorSurfaceModel(DEFAULT_COLOR_FORMAT_MODE);

    expect(DEFAULT_COLOR_FORMAT_MODE).toBe("hsl");
    expect(defaultModel).toBe("hsl");
    expect(
      getColorSurfaceSliderConfig({
        colorModel: defaultModel,
        currentColorHex: "#336699",
        hueLabel: "Color hue",
        optimisticColor: { h: 210, s: 0.67, v: 0.6 },
      }),
    ).toEqual({
      label: "Color hue",
      max: 360,
      railBackground:
        "linear-gradient(90deg, #ff0000 0%, #ffff00 16.67%, #00ff00 33.33%, #00ffff 50%, #0000ff 66.67%, #ff00ff 83.33%, #ff0000 100%)",
      value: 210,
    });
  });

  it("matches Figma color surface models for editable color formats", () => {
    expect(getColorSurfaceModel("rgb")).toBe("hsb");
    expect(getColorSurfaceModel("hsl")).toBe("hsl");
    expect(getColorSurfaceModel("hsb")).toBe("hsb");
    expect(getColorSurfaceModel("hex")).toBe("hsb");

    const rgbStyle = getColorSurfaceStyle({
      colorModel: getColorSurfaceModel("rgb"),
      currentColorHex: "#336699",
      hueColor: "#0088FF",
    });
    const hslStyle = getColorSurfaceStyle({
      colorModel: getColorSurfaceModel("hsl"),
      currentColorHex: "#336699",
      hueColor: "#0088FF",
    });
    const hsbStyle = getColorSurfaceStyle({
      colorModel: "hsb",
      currentColorHex: "#336699",
      hueColor: "#0088FF",
    });

    expect(rgbStyle.backgroundColor).toBe("#0088FF");
    expect(String(hslStyle.backgroundImage)).toContain("hsl(210 100% 50%)");
    expect(hsbStyle.backgroundColor).toBe("#0088FF");

    expect(
      getColorSurfaceSliderConfig({
        colorModel: getColorSurfaceModel("rgb"),
        currentColorHex: "#336699",
        hueLabel: "Color hue",
        optimisticColor: { h: 210, s: 0.67, v: 0.6 },
      }),
    ).toEqual({
      label: "Color hue",
      max: 360,
      railBackground:
        "linear-gradient(90deg, #ff0000 0%, #ffff00 16.67%, #00ff00 33.33%, #00ffff 50%, #0000ff 66.67%, #ff00ff 83.33%, #ff0000 100%)",
      value: 210,
    });
    expect(
      getColorSurfaceSliderConfig({
        colorModel: getColorSurfaceModel("hsl"),
        currentColorHex: "#336699",
        hueLabel: "Color hue",
        optimisticColor: { h: 210, s: 0.67, v: 0.6 },
      }),
    ).toEqual({
      label: "Color hue",
      max: 360,
      railBackground:
        "linear-gradient(90deg, #ff0000 0%, #ffff00 16.67%, #00ff00 33.33%, #00ffff 50%, #0000ff 66.67%, #ff00ff 83.33%, #ff0000 100%)",
      value: 210,
    });

    expect(
      getColorSurfaceThumbPosition({
        colorModel: getColorSurfaceModel("rgb"),
        currentColorHex: "#336699",
        optimisticColor: { h: 210, s: 0.67, v: 0.6 },
      }),
    ).toEqual({ left: "67%", top: "40%" });
    expect(
      getColorSurfaceThumbPosition({
        colorModel: getColorSurfaceModel("hsl"),
        currentColorHex: "#336699",
        optimisticColor: { h: 210, s: 0.67, v: 0.6 },
      }),
    ).toEqual({ left: "50%", top: "60%" });
    expect(
      getColorSurfaceThumbPosition({
        colorModel: getColorSurfaceModel("hsl"),
        currentColorHex: "#000000",
        optimisticColor: { h: 210, s: 0.67, v: 0 },
        surfacePosition: { x: 0.72, y: 1 },
      }),
    ).toEqual({ left: "72%", top: "100%" });
  });

  it("keeps hue fixed while dragging inside HSB and HSL color surfaces", () => {
    const surfaceBounds = { height: 100, left: 0, top: 0, width: 100 };

    expect(
      getSurfaceHsvColor({
        clientX: 5,
        clientY: 95,
        currentColor: { h: 133, s: 0.85, v: 0.85 },
        surfaceBounds,
        surfaceModel: "hsb",
      }).h,
    ).toBe(133);
    expect(
      getSurfaceHsvColor({
        clientX: 5,
        clientY: 95,
        currentColor: { h: 133, s: 0.85, v: 0.85 },
        surfaceBounds,
        surfaceModel: "hsl",
      }).h,
    ).toBe(133);
  });
});
