"use client";

import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldContent,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface FieldProps {
  label?: string;
  description?: string;
  error?: string;
  invalid?: boolean;
}

export function FieldWrapper({
  props,
  children,
}: ComponentRenderProps<FieldProps>) {
  const { label, description, error, invalid = false } = props;

  return (
    <Field data-invalid={invalid || !!error || undefined}>
      {label && <FieldLabel>{label}</FieldLabel>}
      {description && <FieldDescription>{description}</FieldDescription>}
      <FieldContent>{children}</FieldContent>
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
