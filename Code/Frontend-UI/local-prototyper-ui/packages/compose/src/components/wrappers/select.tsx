"use client";

import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
  Field,
  FieldLabel,
  FieldError,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useBoundProp, useFieldValidation } from "../../react";
import type { ValidationCheck } from "../../core/types";

interface SelectOption {
  label: string;
  value: string;
}

interface SelectProps {
  label?: string;
  placeholder?: string;
  options: SelectOption[];
  value?: string;
  disabled?: boolean;
  checks?: ValidationCheck[];
  validateOn?: "change" | "blur" | "submit";
}

export function SelectWrapper({
  props,
  emit,
  bindings,
}: ComponentRenderProps<SelectProps>) {
  const { label, placeholder, options = [], disabled = false } = props;
  const [value, setValue] = useBoundProp<string>(props.value, bindings?.value);
  const { errors, touch } = useFieldValidation(bindings?.value ?? "", {
    checks: props.checks ?? [],
    validateOn: props.validateOn ?? "blur",
  });

  return (
    <Field data-invalid={errors.length > 0 || undefined}>
      {label && <FieldLabel>{label}</FieldLabel>}
      <Select
        value={value ?? ""}
        onValueChange={(val: string) => {
          setValue(val);
          emit("change");
          if (props.validateOn === "change") touch();
        }}
        onOpenChange={(open: boolean) => {
          if (!open) touch();
        }}
        disabled={disabled}
      >
        <SelectTrigger>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FieldError>{errors[0]}</FieldError>
    </Field>
  );
}
