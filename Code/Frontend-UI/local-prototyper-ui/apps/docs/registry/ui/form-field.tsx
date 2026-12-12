"use client";

import * as React from "react";
import {
  Controller,
  useFormContext,
  type FieldValues,
  type Path,
  type FieldError as RHFFieldError,
} from "react-hook-form";

import { cn } from "@/lib/utils";
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/registry/ui/field";

interface FormFieldProps<T extends FieldValues = FieldValues> {
  name: Path<T>;
  label: string;
  description?: string;
  required?: boolean;
  className?: string;
  children: React.ReactElement;
}

function FormField<T extends FieldValues = FieldValues>({
  name,
  label,
  description,
  required,
  className,
  children,
}: FormFieldProps<T>) {
  const { control } = useFormContext<T>();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const error = fieldState.error as RHFFieldError | undefined;
        return (
          <Field
            data-slot="form-field"
            data-invalid={error ? true : undefined}
            className={cn(className)}
          >
            <FieldLabel required={required}>{label}</FieldLabel>
            {description && <FieldDescription>{description}</FieldDescription>}
            {React.cloneElement(children, { ...field })}
            <FieldError>{error?.message}</FieldError>
          </Field>
        );
      }}
    />
  );
}

export { FormField };

export type { FormFieldProps };
