"use client";

import { InputGroup, InputGroupAddon, InputGroupInput } from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useBoundProp } from "../../react";

interface InputGroupProps {
  value?: string;
  placeholder?: string;
  prefix?: string;
  suffix?: string;
  type?: "text" | "email" | "password" | "number" | "search" | "tel" | "url";
  disabled?: boolean;
}

export function InputGroupWrapper({
  props,
  emit,
  bindings,
}: ComponentRenderProps<InputGroupProps>) {
  const {
    placeholder,
    prefix,
    suffix,
    type = "text",
    disabled = false,
  } = props;
  const [value, setValue] = useBoundProp<string>(props.value, bindings?.value);

  return (
    <InputGroup data-disabled={disabled || undefined}>
      {prefix && (
        <InputGroupAddon align="inline-start">{prefix}</InputGroupAddon>
      )}
      <InputGroupInput
        type={type}
        placeholder={placeholder}
        value={value ?? ""}
        disabled={disabled}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          setValue(e.target.value);
          emit("change");
        }}
        onBlur={() => emit("blur")}
        onFocus={() => emit("focus")}
      />
      {suffix && <InputGroupAddon align="inline-end">{suffix}</InputGroupAddon>}
    </InputGroup>
  );
}
