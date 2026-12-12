"use client";

import { Field as FieldPrimitive } from "@base-ui/react/field";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../lib/utils";

import { FieldError, FieldDescription, FieldLabel } from "./field";

function TextField({ className, ...props }: FieldPrimitive.Root.Props) {
  return (
    <FieldPrimitive.Root
      data-slot="text-field"
      className={cn("group flex flex-col gap-2", className)}
      {...props}
    />
  );
}

const inputVariants = cva(
  [
    "flex w-full rounded-md border border-field-border bg-field-background shadow-field",
    "file:border-0 file:bg-transparent file:text-sm file:font-medium",
    "placeholder:text-muted-foreground",
    /* Focus */
    "outline-none focus-visible:border-field-border-focus focus-visible:focus-field-ring",
    /* Disabled */
    "data-[disabled]:status-disabled",
    /* Hover */
    "hover-only:hover:border-field-border-hover",
    /* Invalid */
    "data-invalid:border-field-border-invalid data-invalid:ring-1 data-invalid:ring-destructive/30 data-invalid:focus-visible:invalid-field-ring data-invalid:focus-visible:ring-0",
    /* Transition */
    "transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-smooth",
    /* Motion reduce */
    "motion-reduce:transition-none",
  ],
  {
    variants: {
      size: {
        sm: "h-8 px-2 text-xs",
        default: "h-9 px-3 py-1 text-base md:text-sm",
        lg: "h-10 px-4 text-base md:text-sm",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

function Input({
  className,
  size,
  ...props
}: Omit<InputPrimitive.Props, "size"> & VariantProps<typeof inputVariants>) {
  return (
    <InputPrimitive
      data-slot="input"
      className={cn(inputVariants({ size }), className)}
      {...props}
    />
  );
}

function TextArea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-[80px] w-full rounded-md border border-field-border bg-field-background px-3 py-2 text-base shadow-field md:text-sm",
        "placeholder:text-muted-foreground",
        /* Focus */
        "outline-none focus-visible:focus-field-ring",
        /* Disabled */
        "disabled:status-disabled",
        /* Hover */
        "hover-only:hover:border-field-border-hover",
        /* Invalid */
        "data-invalid:border-field-border-invalid data-invalid:ring-1 data-invalid:ring-destructive/30 data-invalid:focus-visible:invalid-field-ring data-invalid:focus-visible:ring-0",
        /* Transition */
        "transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-smooth",
        /* Motion reduce */
        "motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}

interface ProtoTextFieldProps extends FieldPrimitive.Root.Props {
  label?: string;
  description?: string;
  errorMessage?: string;
  textArea?: boolean;
  inputProps?: Omit<InputPrimitive.Props, "size"> &
    VariantProps<typeof inputVariants>;
  textAreaProps?: React.ComponentProps<"textarea">;
}

function ProtoTextField({
  label,
  description,
  errorMessage,
  textArea,
  inputProps,
  textAreaProps,
  className,
  children,
  ...props
}: ProtoTextFieldProps) {
  return (
    <TextField className={cn(className)} {...props}>
      {label && <FieldLabel>{label}</FieldLabel>}
      {children}
      {!children &&
        (textArea ? (
          <TextArea {...textAreaProps} />
        ) : (
          <Input {...inputProps} />
        ))}
      {description && <FieldDescription>{description}</FieldDescription>}
      {errorMessage && <FieldError>{errorMessage}</FieldError>}
    </TextField>
  );
}

export { Input, inputVariants, TextField, ProtoTextField, TextArea };

export type TextFieldProps = React.ComponentProps<typeof TextField>;
export type { ProtoTextFieldProps };
export type TextFieldInputProps = React.ComponentProps<typeof Input>;
