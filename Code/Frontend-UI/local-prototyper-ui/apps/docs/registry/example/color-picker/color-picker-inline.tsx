"use client";

import { useState } from "react";

import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerEyeDropper,
  ColorPickerInput,
  ColorPickerSlider,
} from "@/registry/ui/color-picker";

export default function ColorPickerInlineDemo() {
  const [color, setColor] = useState("#22c55e");

  return (
    <div className="flex items-start gap-6">
      <ColorPicker value={color} onValueChange={setColor}>
        <div className="flex w-64 flex-col gap-3 rounded-lg border border-border bg-surface p-3">
          <ColorPickerArea />
          <ColorPickerSlider channel="hue" />
          <div className="flex gap-2">
            <ColorPickerEyeDropper />
            <ColorPickerInput />
          </div>
        </div>
      </ColorPicker>
      <div
        className="size-16 rounded-lg border border-border shadow-sm"
        style={{ backgroundColor: color }}
      />
    </div>
  );
}
