"use client";

import {
  Checkbox,
  CheckboxControl,
  CheckboxIndicator,
  Field,
  FieldLabel,
  FieldError,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useBoundProp, useFieldValidation } from "../../react";
import type { ValidationCheck } from "../../core/types";

interface CheckboxProps {
  label?: string;
  checked?: boolean;
  disabled?: boolean;
  checks?: ValidationCheck[];
  validateOn?: "change" | "blur" | "submit";
}

export function CheckboxWrapper({
  props,
  emit,
  bindings,
}: ComponentRenderProps<CheckboxProps>) {
  const { label, disabled = false } = props;
  const [checked, setChecked] = useBoundProp<boolean>(
    props.checked,
    bindings?.checked,
  );
  const { errors, touch } = useFieldValidation(bindings?.checked ?? "", {
    checks: props.checks ?? [],
    validateOn: props.validateOn ?? "blur",
  });

  return (
    <Field data-invalid={errors.length > 0 || undefined}>
      <Checkbox
        checked={checked ?? false}
        onCheckedChange={(val: boolean) => {
          setChecked(val);
          emit("change");
          touch();
        }}
        disabled={disabled}
      >
        <CheckboxControl>
          <CheckboxIndicator />
        </CheckboxControl>
        {label && <span data-slot="checkbox-label">{label}</span>}
      </Checkbox>
      <FieldError>{errors[0]}</FieldError>
    </Field>
  );
}
