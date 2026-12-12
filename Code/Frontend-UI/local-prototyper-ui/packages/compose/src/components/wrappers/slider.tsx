"use client";

import {
  Slider,
  SliderControl,
  SliderTrack,
  SliderIndicator,
  SliderThumb,
  SliderOutput,
  Field,
  FieldLabel,
  FieldError,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useBoundProp, useFieldValidation } from "../../react";
import type { ValidationCheck } from "../../core/types";

interface SliderProps {
  label?: string;
  min?: number;
  max?: number;
  step?: number;
  value?: number;
  disabled?: boolean;
  checks?: ValidationCheck[];
  validateOn?: "change" | "blur" | "submit";
}

export function SliderWrapper({
  props,
  emit,
  bindings,
}: ComponentRenderProps<SliderProps>) {
  const { label, min = 0, max = 100, step = 1, disabled = false } = props;
  const [value, setValue] = useBoundProp<number>(props.value, bindings?.value);
  const { errors, touch } = useFieldValidation(bindings?.value ?? "", {
    checks: props.checks ?? [],
    validateOn: props.validateOn ?? "blur",
  });

  return (
    <Field data-invalid={errors.length > 0 || undefined}>
      <Slider
        value={value ?? min}
        onValueChange={(val: number | readonly number[]) => {
          const num = Array.isArray(val) ? val[0] : (val as number);
          setValue(num);
          emit("change");
        }}
        onValueCommitted={() => {
          touch();
          emit("blur");
        }}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
      >
        {label && <FieldLabel>{label}</FieldLabel>}
        <SliderOutput />
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb />
          </SliderTrack>
        </SliderControl>
      </Slider>
      <FieldError>{errors[0]}</FieldError>
    </Field>
  );
}
