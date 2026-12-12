"use client";

import {
  RadioGroup,
  RadioGroupItem,
  Field,
  FieldLabel,
  FieldError,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useBoundProp, useFieldValidation } from "../../react";
import type { ValidationCheck } from "../../core/types";

interface RadioGroupProps {
  label?: string;
  options: { label: string; value: string }[];
  value?: string;
  orientation?: "vertical" | "horizontal";
  disabled?: boolean;
  checks?: ValidationCheck[];
  validateOn?: "change" | "blur" | "submit";
}

export function RadioGroupWrapper({
  props,
  emit,
  bindings,
}: ComponentRenderProps<RadioGroupProps>) {
  const {
    label,
    options = [],
    orientation = "vertical",
    disabled = false,
  } = props;
  const [value, setValue] = useBoundProp<string>(props.value, bindings?.value);
  const { errors, touch } = useFieldValidation(bindings?.value ?? "", {
    checks: props.checks ?? [],
    validateOn: props.validateOn ?? "blur",
  });

  return (
    <Field data-invalid={errors.length > 0 || undefined}>
      {label && <FieldLabel>{label}</FieldLabel>}
      <RadioGroup
        value={value ?? ""}
        onValueChange={(val: string) => {
          setValue(val);
          emit("change");
          touch();
        }}
        disabled={disabled}
        className={orientation === "horizontal" ? "flex-row gap-4" : undefined}
      >
        {options.map((opt) => (
          <label key={opt.value} className="flex items-center gap-2 text-sm">
            <RadioGroupItem value={opt.value} />
            {opt.label}
          </label>
        ))}
      </RadioGroup>
      <FieldError>{errors[0]}</FieldError>
    </Field>
  );
}
