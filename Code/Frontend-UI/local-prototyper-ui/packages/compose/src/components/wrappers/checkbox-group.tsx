"use client";

import {
  CheckboxGroup,
  Checkbox,
  CheckboxControl,
  CheckboxIndicator,
  FieldLabel,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useBoundProp } from "../../react";

interface CheckboxGroupProps {
  label?: string;
  options: { label: string; value: string }[];
  value?: string[];
  orientation?: "vertical" | "horizontal";
  disabled?: boolean;
}

export function CheckboxGroupWrapper({
  props,
  emit,
  bindings,
}: ComponentRenderProps<CheckboxGroupProps>) {
  const {
    label,
    options = [],
    orientation = "vertical",
    disabled = false,
  } = props;
  const [value, setValue] = useBoundProp<string[]>(
    props.value,
    bindings?.value,
  );
  const selected = value ?? [];

  return (
    <CheckboxGroup
      data-slot="checkbox-group"
      allValues={options.map((o) => o.value)}
      value={selected}
      onValueChange={(val: string[]) => {
        setValue(val);
        emit("change");
      }}
      disabled={disabled}
    >
      {label && <FieldLabel>{label}</FieldLabel>}
      <div
        data-slot="checkbox-group-items"
        className={
          orientation === "horizontal"
            ? "flex flex-row gap-4"
            : "flex flex-col gap-2"
        }
      >
        {options.map((opt) => (
          <Checkbox key={opt.value} value={opt.value} disabled={disabled}>
            <CheckboxControl>
              <CheckboxIndicator />
            </CheckboxControl>
            <span data-slot="checkbox-label">{opt.label}</span>
          </Checkbox>
        ))}
      </div>
    </CheckboxGroup>
  );
}
