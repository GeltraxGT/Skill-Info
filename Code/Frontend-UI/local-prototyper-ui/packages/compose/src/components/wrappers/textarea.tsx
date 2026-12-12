"use client";

import {
  Textarea as UITextarea,
  Field,
  FieldLabel,
  FieldError,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useBoundProp, useFieldValidation } from "../../react";
import type { ValidationCheck } from "../../core/types";

interface TextareaProps {
  label?: string;
  placeholder?: string;
  value?: string;
  rows?: number;
  disabled?: boolean;
  checks?: ValidationCheck[];
  validateOn?: "change" | "blur" | "submit";
}

export function TextareaWrapper({
  props,
  emit,
  bindings,
}: ComponentRenderProps<TextareaProps>) {
  const { label, placeholder, rows = 3, disabled = false } = props;
  const [value, setValue] = useBoundProp<string>(props.value, bindings?.value);
  const { errors, touch } = useFieldValidation(bindings?.value ?? "", {
    checks: props.checks ?? [],
    validateOn: props.validateOn ?? "blur",
  });

  return (
    <Field data-invalid={errors.length > 0 || undefined}>
      {label && <FieldLabel>{label}</FieldLabel>}
      <UITextarea
        placeholder={placeholder}
        value={value ?? ""}
        rows={rows}
        disabled={disabled}
        aria-invalid={errors.length > 0 || undefined}
        onChange={(e) => {
          setValue(e.target.value);
          emit("change");
          if (props.validateOn === "change") touch();
        }}
        onBlur={() => {
          touch();
          emit("blur");
        }}
        onFocus={() => emit("focus")}
      />
      <FieldError>{errors[0]}</FieldError>
    </Field>
  );
}
