"use client";

import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldSteppers,
  Field,
  FieldLabel,
  FieldError,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useBoundProp, useFieldValidation } from "../../react";
import type { ValidationCheck } from "../../core/types";

interface NumberFieldProps {
  label?: string;
  value?: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  checks?: ValidationCheck[];
  validateOn?: "change" | "blur" | "submit";
}

export function NumberFieldWrapper({
  props,
  emit,
  bindings,
}: ComponentRenderProps<NumberFieldProps>) {
  const { label, min, max, step = 1, disabled = false } = props;
  const [value, setValue] = useBoundProp<number>(props.value, bindings?.value);
  const { errors, touch } = useFieldValidation(bindings?.value ?? "", {
    checks: props.checks ?? [],
    validateOn: props.validateOn ?? "blur",
  });

  return (
    <Field data-invalid={errors.length > 0 || undefined}>
      {label && <FieldLabel>{label}</FieldLabel>}
      <NumberField
        value={value ?? 0}
        onValueChange={(val: number | null) => {
          if (val !== null) {
            setValue(val);
            emit("change");
            if (props.validateOn === "change") touch();
          }
        }}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
      >
        <NumberFieldGroup>
          <NumberFieldInput />
          <NumberFieldSteppers />
        </NumberFieldGroup>
      </NumberField>
      <FieldError>{errors[0]}</FieldError>
    </Field>
  );
}
