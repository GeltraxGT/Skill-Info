"use client";

import { SegmentedControl, SegmentedControlItem } from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useBoundProp } from "../../react";

interface SegmentedControlProps {
  items: { label: string; value: string }[];
  value?: string;
  size?: "sm" | "md";
}

export function SegmentedControlWrapper({
  props,
  emit,
  bindings,
}: ComponentRenderProps<SegmentedControlProps>) {
  const { items = [], size = "md" } = props;
  const [value, setValue] = useBoundProp<string>(props.value, bindings?.value);

  return (
    <SegmentedControl
      size={size}
      value={value ?? items[0]?.value}
      onValueChange={(val: string) => {
        setValue(val);
        emit("change");
      }}
    >
      {items.map((item) => (
        <SegmentedControlItem key={item.value} value={item.value}>
          {item.label}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  );
}
