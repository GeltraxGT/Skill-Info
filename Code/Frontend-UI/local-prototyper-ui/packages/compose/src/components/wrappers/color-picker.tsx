"use client";

import {
  ColorPicker,
  ColorPickerTrigger,
  ColorPickerContent,
  ColorPickerArea,
  ColorPickerAreaThumb,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerInput,
  Field,
  FieldLabel,
  FieldError,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useBoundProp, useFieldValidation } from "../../react";
import type { ValidationCheck } from "../../core/types";

interface ColorPickerProps {
  value?: string;
  label?: string;
  showAlpha?: boolean;
  showInput?: boolean;
  checks?: ValidationCheck[];
  validateOn?: "change" | "blur" | "submit";
}

export function ColorPickerWrapper({
  props,
  emit,
  bindings,
}: ComponentRenderProps<ColorPickerProps>) {
  const { label, showAlpha = false, showInput = true } = props;
  const [value, setValue] = useBoundProp<string>(props.value, bindings?.value);
  const { errors, touch } = useFieldValidation(bindings?.value ?? "", {
    checks: props.checks ?? [],
    validateOn: props.validateOn ?? "blur",
  });

  return (
    <Field data-invalid={errors.length > 0 || undefined}>
      {label && <FieldLabel>{label}</FieldLabel>}
      <ColorPicker
        value={value ?? "#6366f1"}
        onValueChange={(val: string) => {
          setValue(val);
          emit("change");
          if (props.validateOn === "change") touch();
        }}
        onValueCommit={() => {
          touch();
        }}
        enableAlpha={showAlpha}
      >
        <ColorPickerTrigger />
        <ColorPickerContent>
          <ColorPickerArea>
            <ColorPickerAreaThumb />
          </ColorPickerArea>
          <ColorPickerSlider channel="hue">
            <ColorPickerSliderThumb />
          </ColorPickerSlider>
          {showAlpha && (
            <ColorPickerSlider channel="alpha">
              <ColorPickerSliderThumb />
            </ColorPickerSlider>
          )}
          {showInput && <ColorPickerInput />}
        </ColorPickerContent>
      </ColorPicker>
      <FieldError>{errors[0]}</FieldError>
    </Field>
  );
}
