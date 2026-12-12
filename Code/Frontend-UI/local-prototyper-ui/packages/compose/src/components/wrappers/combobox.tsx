"use client";

import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
  useComboboxFilter,
  Field,
  FieldLabel,
  FieldError,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useBoundProp, useFieldValidation } from "../../react";
import type { ValidationCheck } from "../../core/types";

interface ComboboxOption {
  label: string;
  value: string;
}

interface ComboboxProps {
  options: ComboboxOption[];
  value?: string;
  placeholder?: string;
  label?: string;
  multiple?: boolean;
  disabled?: boolean;
  checks?: ValidationCheck[];
  validateOn?: "change" | "blur" | "submit";
}

export function ComboboxWrapper({
  props,
  emit,
  bindings,
}: ComponentRenderProps<ComboboxProps>) {
  const {
    label,
    options = [],
    placeholder,
    multiple = false,
    disabled = false,
  } = props;
  const [value, setValue] = useBoundProp<string>(props.value, bindings?.value);
  const { errors, touch } = useFieldValidation(bindings?.value ?? "", {
    checks: props.checks ?? [],
    validateOn: props.validateOn ?? "blur",
  });

  const filterOptions = useComboboxFilter();

  return (
    <Field data-invalid={errors.length > 0 || undefined}>
      {label && <FieldLabel>{label}</FieldLabel>}
      <Combobox
        value={value ?? ""}
        onValueChange={(val: string | string[] | null) => {
          const resolved = Array.isArray(val) ? (val[0] ?? "") : (val ?? "");
          setValue(resolved);
          emit("change");
          if (props.validateOn === "change") touch();
        }}
        disabled={disabled}
        multiple={multiple as any}
      >
        <ComboboxInput
          placeholder={placeholder}
          onBlur={() => {
            emit("blur");
            touch();
          }}
        />
        <ComboboxContent>
          <ComboboxList>
            <ComboboxEmpty>No results found</ComboboxEmpty>
            {options.map((opt) => (
              <ComboboxItem key={opt.value} value={opt.value}>
                {opt.label}
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <FieldError>{errors[0]}</FieldError>
    </Field>
  );
}
