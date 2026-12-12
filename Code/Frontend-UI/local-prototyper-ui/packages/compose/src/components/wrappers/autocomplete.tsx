"use client";

import {
  Autocomplete,
  AutocompleteInput,
  AutocompleteContent,
  AutocompleteList,
  AutocompleteItem,
  AutocompleteEmpty,
  useAutocompleteFilter,
  Field,
  FieldLabel,
  FieldError,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useBoundProp, useFieldValidation } from "../../react";
import type { ValidationCheck } from "../../core/types";

interface AutocompleteOption {
  label: string;
  value: string;
}

interface AutocompleteProps {
  options: AutocompleteOption[];
  value?: string;
  placeholder?: string;
  label?: string;
  disabled?: boolean;
  checks?: ValidationCheck[];
  validateOn?: "change" | "blur" | "submit";
}

export function AutocompleteWrapper({
  props,
  emit,
  bindings,
}: ComponentRenderProps<AutocompleteProps>) {
  const { label, options = [], placeholder, disabled = false } = props;
  const [value, setValue] = useBoundProp<string>(props.value, bindings?.value);
  const { errors, touch } = useFieldValidation(bindings?.value ?? "", {
    checks: props.checks ?? [],
    validateOn: props.validateOn ?? "blur",
  });

  const filterOptions = useAutocompleteFilter();

  const selectedOption = options.find((o) => o.value === value);

  return (
    <Field data-invalid={errors.length > 0 || undefined}>
      {label && <FieldLabel>{label}</FieldLabel>}
      <Autocomplete
        value={value ?? ""}
        onValueChange={(val: string | null) => {
          setValue(val ?? "");
          emit("change");
          if (props.validateOn === "change") touch();
        }}
        disabled={disabled}
      >
        <AutocompleteInput
          placeholder={placeholder}
          onFocus={() => emit("focus")}
          onBlur={() => {
            emit("blur");
            touch();
          }}
        />
        <AutocompleteContent>
          <AutocompleteList>
            <AutocompleteEmpty>No results found</AutocompleteEmpty>
            {options.map((opt) => (
              <AutocompleteItem key={opt.value} value={opt.value}>
                {opt.label}
              </AutocompleteItem>
            ))}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
      <FieldError>{errors[0]}</FieldError>
    </Field>
  );
}
