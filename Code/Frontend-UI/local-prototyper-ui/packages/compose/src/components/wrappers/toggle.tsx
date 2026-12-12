"use client";

import { Toggle } from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useBoundProp } from "../../react";

interface ToggleProps {
  label: string;
  pressed?: boolean;
  variant?: "default" | "outline";
  size?: "default" | "sm" | "lg";
}

export function ToggleWrapper({
  props,
  emit,
  bindings,
}: ComponentRenderProps<ToggleProps>) {
  const { label, variant = "default", size = "default" } = props;
  const [pressed, setPressed] = useBoundProp<boolean>(
    props.pressed,
    bindings?.pressed,
  );

  return (
    <Toggle
      variant={variant}
      size={size}
      pressed={pressed ?? false}
      onPressedChange={(val: boolean) => {
        setPressed(val);
        emit("toggle");
      }}
    >
      {label}
    </Toggle>
  );
}
