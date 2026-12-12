"use client";

import {
  Input as UIInput,
  Field,
  FieldLabel,
  FieldError,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useBoundProp, useFieldValidation } from "../../react";

interface InputProps {
  label?: string;
  name?: string;
  placeholder?: string;
  type?: "text" | "email" | "password" | "number" | "search" | "tel" | "url";
  value?: string;
  disabled?: boolean;
  readOnly?: boolean;
}

export function InputWrapper({
  props,
  emit,
  bindings,
}: ComponentRenderProps<InputProps>) {
  const {
    label,
    name,
    placeholder,
    type = "text",
    disabled = false,
    readOnly = false,
  } = props;
  const [value, setValue] = useBoundProp<string>(props.value, bindings?.value);
  const { errors, touch } = useFieldValidation(bindings?.value ?? name ?? "", {
    checks: [],
    validateOn: "blur",
  });

  return (
    <Field data-invalid={errors.length > 0 || undefined}>
      {label && <FieldLabel>{label}</FieldLabel>}
      <UIInput
        type={type}
        name={name}
        placeholder={placeholder}
        value={value ?? ""}
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={errors.length > 0 || undefined}
        onChange={(e) => {
          setValue(e.target.value);
          emit("change");
        }}
        onBlur={() => {
          touch();
          emit("blur");
        }}
        onFocus={() => emit("focus")}
        onKeyDown={(e) => {
          if (e.key === "Enter") emit("submit");
        }}
      />
      <FieldError>{errors[0]}</FieldError>
    </Field>
  );
}
