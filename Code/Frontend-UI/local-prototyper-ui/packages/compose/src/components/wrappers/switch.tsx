"use client";

import {
  Switch,
  SwitchTrack,
  SwitchThumb,
  Field,
  FieldLabel,
  FieldError,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useBoundProp, useFieldValidation } from "../../react";
import type { ValidationCheck } from "../../core/types";

type SwitchSize = "sm" | "md" | "lg";

interface SwitchProps {
  label?: string;
  checked?: boolean;
  disabled?: boolean;
  size?: SwitchSize;
  checks?: ValidationCheck[];
  validateOn?: "change" | "blur" | "submit";
}

export function SwitchWrapper({
  props,
  emit,
  bindings,
}: ComponentRenderProps<SwitchProps>) {
  const { label, disabled = false, size = "md" } = props;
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
      <Switch
        checked={checked ?? false}
        onCheckedChange={(val: boolean) => {
          setChecked(val);
          emit("change");
          touch();
        }}
        disabled={disabled}
        size={size}
      >
        <SwitchTrack>
          <SwitchThumb />
        </SwitchTrack>
        {label && <span data-slot="switch-label">{label}</span>}
      </Switch>
      <FieldError>{errors[0]}</FieldError>
    </Field>
  );
}
