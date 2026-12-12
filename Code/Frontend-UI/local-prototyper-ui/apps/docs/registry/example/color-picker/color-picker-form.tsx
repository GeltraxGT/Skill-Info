"use client";

import { useState } from "react";

import { Button } from "@/registry/ui/button";
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerContent,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerTrigger,
} from "@/registry/ui/color-picker";
import { FieldLabel } from "@/registry/ui/field";

export default function ColorPickerFormDemo() {
  const [submitted, setSubmitted] = useState<string | null>(null);

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        setSubmitted(data.get("accent-color") as string);
      }}
    >
      <div className="flex flex-col gap-1.5">
        <FieldLabel>Accent Color</FieldLabel>
        <ColorPicker defaultValue="#6366f1" name="accent-color">
          <ColorPickerTrigger />
          <ColorPickerContent>
            <ColorPickerArea />
            <ColorPickerSlider channel="hue" />
            <ColorPickerInput />
          </ColorPickerContent>
        </ColorPicker>
      </div>
      <Button type="submit" className="w-fit">
        Submit
      </Button>
      {submitted && (
        <p className="text-sm text-muted-foreground">
          Submitted:{" "}
          <code className="font-mono text-foreground">{submitted}</code>
        </p>
      )}
    </form>
  );
}
