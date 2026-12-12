"use client";

import {
  ToggleGroup,
  ToggleGroupItem,
  Field,
  FieldLabel,
  FieldError,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useBoundProp, useFieldValidation } from "../../react";
import type { ValidationCheck } from "../../core/types";

interface ToggleGroupProps {
  label?: string;
  items: { label: string; value: string }[];
  value?: string | string[];
  type?: "single" | "multiple";
  variant?: "default" | "outline";
  size?: "default" | "sm" | "lg";
  checks?: ValidationCheck[];
  validateOn?: "change" | "blur" | "submit";
}

export function ToggleGroupWrapper({
  props,
  emit,
  bindings,
}: ComponentRenderProps<ToggleGroupProps>) {
  const {
    label,
    items = [],
    type = "single",
    variant = "default",
    size = "default",
  } = props;
  const [value, setValue] = useBoundProp<string[]>(
    props.value as string[] | undefined,
    bindings?.value,
  );
  const { errors, touch } = useFieldValidation(bindings?.value ?? "", {
    checks: props.checks ?? [],
    validateOn: props.validateOn ?? "change",
  });

  const currentValue: string[] = Array.isArray(value)
    ? value
    : value
      ? [value]
      : [];

  return (
    <Field data-invalid={errors.length > 0 || undefined}>
      {label && <FieldLabel>{label}</FieldLabel>}
      <ToggleGroup
        variant={variant}
        size={size}
        value={currentValue}
        onValueChange={(val: readonly string[]) => {
          setValue([...val]);
          emit("change");
          touch();
        }}
      >
        {items.map((item) => (
          <ToggleGroupItem key={item.value} value={item.value}>
            {item.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <FieldError>{errors[0]}</FieldError>
    </Field>
  );
}
