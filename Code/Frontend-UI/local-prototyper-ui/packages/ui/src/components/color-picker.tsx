"use client";

import * as React from "react";
import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { Pipette } from "lucide-react";

import { cn } from "../lib/utils";
import {
  type OklchColor,
  type ColorFormat,
  parseColor,
  formatColor,
  oklchToRgb,
  clamp,
  renderAreaGradient,
  maxChromaForLH,
  gamutMapChroma,
} from "../lib/color-utils";

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface ColorPickerContextValue {
  color: OklchColor;
  setChannel: (channel: "l" | "c" | "h" | "a", value: number) => void;
  setColor: (color: OklchColor) => void;
  setColorFromString: (css: string) => void;
  cssValue: string;
  outputFormat: ColorFormat;
  disabled: boolean;
  enableAlpha: boolean;
  isDragging: boolean;
  setIsDragging: (v: boolean) => void;
  onInteractionEnd: () => void;
}

const ColorPickerCtx = React.createContext<ColorPickerContextValue | null>(
  null,
);

function useColorPicker() {
  const ctx = React.useContext(ColorPickerCtx);
  if (!ctx)
    throw new Error(
      "ColorPicker sub-components must be used within <ColorPicker>",
    );
  return ctx;
}

// ---------------------------------------------------------------------------
// Root — <ColorPicker>
// ---------------------------------------------------------------------------

interface ColorPickerProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onValueCommit?: (value: string) => void;
  outputFormat?: ColorFormat;
  name?: string;
  disabled?: boolean;
  enableAlpha?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
  className?: string;
}

function ColorPicker({
  value: controlledValue,
  defaultValue = "#6366f1",
  onValueChange,
  onValueCommit,
  outputFormat = "hex",
  name,
  disabled = false,
  enableAlpha = false,
  open,
  onOpenChange,
  children,
  className,
}: ColorPickerProps) {
  const [internal, setInternal] = React.useState<OklchColor>(
    () =>
      parseColor(controlledValue ?? defaultValue) ?? {
        l: 0.55,
        c: 0.25,
        h: 264,
        a: 1,
      },
  );
  const [isDragging, setIsDragging] = React.useState(false);

  // Update internal when controlled value changes
  const prevControlled = React.useRef(controlledValue);
  React.useEffect(() => {
    if (
      controlledValue !== undefined &&
      controlledValue !== prevControlled.current
    ) {
      prevControlled.current = controlledValue;
      const parsed = parseColor(controlledValue);
      if (parsed) setInternal(parsed);
    }
  }, [controlledValue]);

  const color = React.useMemo(() => {
    if (controlledValue !== undefined) {
      return parseColor(controlledValue) ?? internal;
    }
    return internal;
  }, [controlledValue, internal]);

  const cssValue = React.useMemo(
    () => formatColor(color, outputFormat),
    [color, outputFormat],
  );

  const updateColor = React.useCallback(
    (next: OklchColor) => {
      setInternal(next);
      const formatted = formatColor(next, outputFormat);
      onValueChange?.(formatted);
    },
    [outputFormat, onValueChange],
  );

  const setChannel = React.useCallback(
    (channel: "l" | "c" | "h" | "a", value: number) => {
      updateColor({ ...color, [channel]: value });
    },
    [color, updateColor],
  );

  const setColor = React.useCallback(
    (next: OklchColor) => {
      updateColor(next);
    },
    [updateColor],
  );

  const setColorFromString = React.useCallback(
    (css: string) => {
      const parsed = parseColor(css);
      if (parsed) updateColor(parsed);
    },
    [updateColor],
  );

  const onInteractionEnd = React.useCallback(() => {
    const formatted = formatColor(color, outputFormat);
    onValueCommit?.(formatted);
  }, [color, outputFormat, onValueCommit]);

  const ctx = React.useMemo<ColorPickerContextValue>(
    () => ({
      color,
      setChannel,
      setColor,
      setColorFromString,
      cssValue,
      outputFormat,
      disabled,
      enableAlpha,
      isDragging,
      setIsDragging,
      onInteractionEnd,
    }),
    [
      color,
      setChannel,
      setColor,
      setColorFromString,
      cssValue,
      outputFormat,
      disabled,
      enableAlpha,
      isDragging,
      setIsDragging,
      onInteractionEnd,
    ],
  );

  return (
    <ColorPickerCtx value={ctx}>
      <PopoverPrimitive.Root open={open} onOpenChange={onOpenChange}>
        <div data-slot="color-picker" className={cn("inline-flex", className)}>
          {children}
          {name && <input type="hidden" name={name} value={cssValue} />}
        </div>
      </PopoverPrimitive.Root>
    </ColorPickerCtx>
  );
}

// ---------------------------------------------------------------------------
// Trigger — <ColorPickerTrigger>
// ---------------------------------------------------------------------------

function ColorPickerTrigger({
  className,
  children,
  ...props
}: PopoverPrimitive.Trigger.Props) {
  const { cssValue, disabled } = useColorPicker();

  return (
    <PopoverPrimitive.Trigger
      data-slot="color-picker-trigger"
      disabled={disabled}
      className={cn(
        "inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-2 text-sm",
        "focus-visible:focus-ring",
        "disabled:status-disabled",
        "transition-colors duration-150 motion-reduce:transition-none",
        className,
      )}
      {...props}
    >
      <span
        className="size-5 shrink-0 rounded-sm border border-border/50 shadow-sm"
        style={{ backgroundColor: cssValue }}
      />
      {children ?? (
        <span className="font-mono text-xs uppercase">{cssValue}</span>
      )}
    </PopoverPrimitive.Trigger>
  );
}

// ---------------------------------------------------------------------------
// Content — <ColorPickerContent>
// ---------------------------------------------------------------------------

function ColorPickerContent({
  className,
  sideOffset = 8,
  align = "start",
  ...props
}: PopoverPrimitive.Popup.Props &
  Pick<PopoverPrimitive.Positioner.Props, "sideOffset" | "align">) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
        sideOffset={sideOffset}
        align={align}
        className="isolate z-50"
      >
        <PopoverPrimitive.Popup
          data-slot="color-picker-content"
          className={cn(
            "flex w-64 flex-col gap-3 rounded-lg bg-overlay p-3 shadow-overlay outline-none",
            "origin-(--transform-origin)",
            "data-open:animate-in data-open:duration-150 data-open:[animation-timing-function:var(--ease-out-fluid)]",
            "data-closed:animate-out data-closed:duration-100 data-closed:[animation-timing-function:var(--ease-in-quart)]",
            "data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95",
            "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
            "data-entering:will-change-[opacity,transform] data-exiting:will-change-[opacity,transform]",
            "motion-reduce:animate-none motion-reduce:transition-none",
            className,
          )}
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}

// ---------------------------------------------------------------------------
// Area — <ColorPickerArea> + <ColorPickerAreaThumb>
// ---------------------------------------------------------------------------

function ColorPickerArea({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const { color, setColor, disabled, setIsDragging, onInteractionEnd } =
    useColorPicker();
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const prevHue = React.useRef<number>(color.h);

  // Re-render canvas when hue changes
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const w = 128;
    const h = 128;
    canvas.width = w;
    canvas.height = h;

    const imageData = renderAreaGradient(w, h, color.h);
    ctx.putImageData(imageData, 0, 0);
    prevHue.current = color.h;
  }, [color.h]);

  const computeFromPointer = React.useCallback(
    (clientX: number, clientY: number) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = clamp((clientX - rect.left) / rect.width, 0, 1);
      const y = clamp((clientY - rect.top) / rect.height, 0, 1);
      const c = x * 0.4;
      const l = 1 - y;
      const clamped = gamutMapChroma(l, c, color.h);
      setColor({ ...color, l, c: Math.min(c, clamped) });
    },
    [color, setColor],
  );

  const handlePointerDown = React.useCallback(
    (e: React.PointerEvent) => {
      if (disabled) return;
      e.preventDefault();
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      setIsDragging(true);
      computeFromPointer(e.clientX, e.clientY);
    },
    [disabled, setIsDragging, computeFromPointer],
  );

  const handlePointerMove = React.useCallback(
    (e: React.PointerEvent) => {
      if (!(e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId))
        return;
      computeFromPointer(e.clientX, e.clientY);
    },
    [computeFromPointer],
  );

  const handlePointerUp = React.useCallback(() => {
    setIsDragging(false);
    onInteractionEnd();
  }, [setIsDragging, onInteractionEnd]);

  // Keyboard nav for area
  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent) => {
      if (disabled) return;
      const step = e.shiftKey ? 0.005 : 0.02;
      let { l, c } = color;
      let handled = true;

      switch (e.key) {
        case "ArrowRight":
          c = Math.min(c + step, 0.4);
          break;
        case "ArrowLeft":
          c = Math.max(c - step, 0);
          break;
        case "ArrowUp":
          l = Math.min(l + step, 1);
          break;
        case "ArrowDown":
          l = Math.max(l - step, 0);
          break;
        case "Home":
          c = 0;
          break;
        case "End":
          c = 0.4;
          break;
        case "PageUp":
          l = 1;
          break;
        case "PageDown":
          l = 0;
          break;
        default:
          handled = false;
      }

      if (handled) {
        e.preventDefault();
        const clamped = gamutMapChroma(l, c, color.h);
        setColor({ ...color, l, c: Math.min(c, clamped) });
        onInteractionEnd();
      }
    },
    [color, setColor, disabled, onInteractionEnd],
  );

  // Thumb position
  const thumbX = clamp(color.c / 0.4, 0, 1) * 100;
  const thumbY = (1 - color.l) * 100;

  return (
    <div
      ref={containerRef}
      data-slot="color-picker-area"
      role="slider"
      aria-label="Color area"
      aria-valuetext={`Lightness ${Math.round(color.l * 100)}%, Chroma ${Math.round((color.c / 0.4) * 100)}%`}
      tabIndex={disabled ? -1 : 0}
      className={cn(
        "relative aspect-square w-full cursor-crosshair overflow-hidden rounded-md touch-none select-none",
        "focus-visible:focus-ring",
        disabled && "pointer-events-none opacity-50",
        className,
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onKeyDown={handleKeyDown}
      {...props}
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 size-full"
        style={{ imageRendering: "auto" }}
      />
      {children ?? (
        <ColorPickerAreaThumb
          style={{ left: `${thumbX}%`, top: `${thumbY}%` }}
        />
      )}
    </div>
  );
}

function ColorPickerAreaThumb({
  className,
  style,
  ...props
}: React.ComponentProps<"div">) {
  const { color, isDragging } = useColorPicker();
  const [r, g, b] = oklchToRgb(color.l, color.c, color.h);

  return (
    <div
      data-slot="color-picker-area-thumb"
      className={cn(
        "pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-md",
        "transition-transform duration-150 ease-smooth motion-reduce:transition-none",
        isDragging && "scale-110 shadow-lg",
        className,
      )}
      style={{
        backgroundColor: `rgb(${r}, ${g}, ${b})`,
        ...style,
      }}
      {...props}
    />
  );
}

// ---------------------------------------------------------------------------
// Slider — <ColorPickerSlider> + <ColorPickerSliderThumb>
// ---------------------------------------------------------------------------

interface ColorPickerSliderProps extends Omit<
  React.ComponentProps<"div">,
  "onChange"
> {
  channel: "hue" | "alpha";
}

function ColorPickerSlider({
  channel,
  className,
  children,
  ...props
}: ColorPickerSliderProps) {
  const {
    color,
    setChannel,
    disabled,
    setIsDragging,
    onInteractionEnd,
    enableAlpha,
  } = useColorPicker();
  const trackRef = React.useRef<HTMLDivElement>(null);

  if (channel === "alpha" && !enableAlpha) return null;

  const isHue = channel === "hue";
  const value = isHue ? color.h : color.a;
  const min = 0;
  const max = isHue ? 360 : 1;

  const pct = ((value - min) / (max - min)) * 100;

  const computeValue = React.useCallback(
    (clientX: number) => {
      const el = trackRef.current;
      if (!el) return value;
      const rect = el.getBoundingClientRect();
      const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
      return min + ratio * (max - min);
    },
    [min, max, value],
  );

  const handlePointerDown = React.useCallback(
    (e: React.PointerEvent) => {
      if (disabled) return;
      e.preventDefault();
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      setIsDragging(true);
      const v = computeValue(e.clientX);
      setChannel(isHue ? "h" : "a", v);
    },
    [disabled, setIsDragging, computeValue, setChannel, isHue],
  );

  const handlePointerMove = React.useCallback(
    (e: React.PointerEvent) => {
      if (!(e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId))
        return;
      const v = computeValue(e.clientX);
      setChannel(isHue ? "h" : "a", v);
    },
    [computeValue, setChannel, isHue],
  );

  const handlePointerUp = React.useCallback(() => {
    setIsDragging(false);
    onInteractionEnd();
  }, [setIsDragging, onInteractionEnd]);

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent) => {
      if (disabled) return;
      const coarseStep = isHue ? 10 : 0.05;
      const fineStep = isHue ? 1 : 0.01;
      const step = e.shiftKey ? fineStep : coarseStep;
      let v = value;
      let handled = true;

      switch (e.key) {
        case "ArrowRight":
        case "ArrowUp":
          v = Math.min(v + step, max);
          break;
        case "ArrowLeft":
        case "ArrowDown":
          v = Math.max(v - step, min);
          break;
        case "Home":
          v = min;
          break;
        case "End":
          v = max;
          break;
        default:
          handled = false;
      }

      if (handled) {
        e.preventDefault();
        setChannel(isHue ? "h" : "a", v);
        onInteractionEnd();
      }
    },
    [disabled, isHue, value, min, max, setChannel, onInteractionEnd],
  );

  // Build gradient
  const gradient = isHue
    ? `linear-gradient(to right, ${Array.from({ length: 13 }, (_, i) => {
        const h = (i / 12) * 360;
        const [r, g, b] = oklchToRgb(0.7, 0.15, h);
        return `rgb(${r},${g},${b})`;
      }).join(",")})`
    : (() => {
        const [r, g, b] = oklchToRgb(color.l, color.c, color.h);
        return `linear-gradient(to right, transparent, rgb(${r},${g},${b}))`;
      })();

  return (
    <div
      ref={trackRef}
      data-slot="color-picker-slider"
      data-channel={channel}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={isHue ? "Hue" : "Alpha"}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={Math.round(isHue ? value : value * 100)}
      className={cn(
        "group relative h-3 w-full cursor-pointer rounded-full touch-none select-none",
        "focus-visible:focus-ring",
        disabled && "pointer-events-none opacity-50",
        !isHue && "checkerboard",
        className,
      )}
      style={isHue ? { background: gradient } : undefined}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {/* Alpha: gradient overlay on top of checkerboard */}
      {!isHue && (
        <div
          className="absolute inset-0 rounded-full"
          style={{ background: gradient }}
        />
      )}
      {children ?? <ColorPickerSliderThumb style={{ left: `${pct}%` }} />}
    </div>
  );
}

function ColorPickerSliderThumb({
  className,
  style,
  ...props
}: React.ComponentProps<"div">) {
  const { isDragging } = useColorPicker();

  return (
    <div
      data-slot="color-picker-slider-thumb"
      className={cn(
        "pointer-events-none absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-white shadow-md",
        "transition-transform duration-150 ease-smooth motion-reduce:transition-none",
        isDragging && "scale-110 shadow-lg",
        className,
      )}
      style={style}
      {...props}
    />
  );
}

// ---------------------------------------------------------------------------
// Input — <ColorPickerInput>
// ---------------------------------------------------------------------------

function ColorPickerInput({
  className,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "onChange">) {
  const { cssValue, setColorFromString, disabled, onInteractionEnd } =
    useColorPicker();
  const [local, setLocal] = React.useState(cssValue);
  const [focused, setFocused] = React.useState(false);

  // Sync local with ctx when not focused
  React.useEffect(() => {
    if (!focused) setLocal(cssValue);
  }, [cssValue, focused]);

  const handleChange = React.useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const v = e.target.value;
      setLocal(v);
      setColorFromString(v);
    },
    [setColorFromString],
  );

  const handleBlur = React.useCallback(() => {
    setFocused(false);
    setLocal(cssValue);
    onInteractionEnd();
  }, [cssValue, onInteractionEnd]);

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        setColorFromString(local);
        onInteractionEnd();
        (e.target as HTMLInputElement).blur();
      }
    },
    [local, setColorFromString, onInteractionEnd],
  );

  return (
    <input
      data-slot="color-picker-input"
      type="text"
      value={local}
      disabled={disabled}
      className={cn(
        "h-8 w-full min-w-0 flex-1 rounded-md border border-field-border bg-field-background shadow-field px-2 font-mono text-xs",
        "hover-only:hover:border-field-border-hover",
        "focus-visible:focus-field-ring",
        "disabled:status-disabled",
        className,
      )}
      onChange={handleChange}
      onFocus={() => setFocused(true)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      {...props}
    />
  );
}

// ---------------------------------------------------------------------------
// EyeDropper — <ColorPickerEyeDropper>
// ---------------------------------------------------------------------------

function ColorPickerEyeDropper({
  className,
  ...props
}: React.ComponentProps<"button">) {
  const { setColorFromString, disabled, onInteractionEnd } = useColorPicker();
  const [supported, setSupported] = React.useState(false);

  React.useEffect(() => {
    setSupported("EyeDropper" in window);
  }, []);

  const handleClick = React.useCallback(async () => {
    try {
      const dropper = new (window as any).EyeDropper();
      const result = await dropper.open();
      if (result?.sRGBHex) {
        setColorFromString(result.sRGBHex);
        onInteractionEnd();
      }
    } catch {
      // User cancelled
    }
  }, [setColorFromString, onInteractionEnd]);

  if (!supported) return null;

  return (
    <button
      type="button"
      data-slot="color-picker-eye-dropper"
      aria-label="Pick color from screen"
      disabled={disabled}
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-muted-foreground",
        "hover-only:hover:bg-surface-secondary hover-only:hover:text-foreground",
        "focus-visible:focus-ring",
        "disabled:status-disabled",
        "transition-colors duration-150 motion-reduce:transition-none",
        className,
      )}
      onClick={handleClick}
      {...props}
    >
      <Pipette className="size-3.5" />
    </button>
  );
}

// ---------------------------------------------------------------------------
// Swatches — <ColorPickerSwatches> + <ColorPickerSwatch>
// ---------------------------------------------------------------------------

function ColorPickerSwatches({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="color-picker-swatches"
      className={cn("flex flex-wrap gap-1", className)}
      {...props}
    />
  );
}

interface ColorPickerSwatchProps extends React.ComponentProps<"button"> {
  value: string;
}

function ColorPickerSwatch({
  value,
  className,
  ...props
}: ColorPickerSwatchProps) {
  const { setColorFromString, disabled, onInteractionEnd, cssValue } =
    useColorPicker();

  // Parse the swatch value to compare
  const parsed = React.useMemo(() => parseColor(value), [value]);
  const swatchCss = React.useMemo(
    () => (parsed ? formatColor(parsed, "hex") : value),
    [parsed, value],
  );

  const handleClick = React.useCallback(() => {
    setColorFromString(value);
    onInteractionEnd();
  }, [value, setColorFromString, onInteractionEnd]);

  // Simple active check
  const isActive = cssValue.toLowerCase() === swatchCss.toLowerCase();

  return (
    <button
      type="button"
      data-slot="color-picker-swatch"
      data-active={isActive || undefined}
      disabled={disabled}
      className={cn(
        "size-6 rounded-sm border border-border/50 shadow-sm",
        "motion-safe:hover-only:hover:scale-110 focus-visible:focus-ring",
        "disabled:status-disabled",
        "transition-transform duration-150 ease-smooth motion-reduce:transition-none",
        "data-active:ring-2 data-active:ring-ring data-active:ring-offset-1 data-active:ring-offset-overlay",
        className,
      )}
      style={{ backgroundColor: value }}
      onClick={handleClick}
      title={value}
      {...props}
    />
  );
}

// ---------------------------------------------------------------------------
// Inline wrapper — use <ColorPicker> + <ColorPickerContent> without popover
// ---------------------------------------------------------------------------
// Users can just not use Trigger/Content and render sub-components directly.
// The Popover primitives are only activated when Trigger + Content are used.

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

export {
  ColorPicker,
  ColorPickerTrigger,
  ColorPickerContent,
  ColorPickerArea,
  ColorPickerAreaThumb,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerInput,
  ColorPickerEyeDropper,
  ColorPickerSwatches,
  ColorPickerSwatch,
};

export type { ColorPickerProps };
export type ColorPickerTriggerProps = React.ComponentProps<
  typeof ColorPickerTrigger
>;
export type ColorPickerContentProps = React.ComponentProps<
  typeof ColorPickerContent
>;
