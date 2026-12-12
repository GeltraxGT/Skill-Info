"use client";

import { Toolbar, ToolbarButton, ToolbarSeparator } from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface ToolbarItem {
  label: string;
  value?: string;
  type?: "button" | "separator";
  disabled?: boolean;
}

interface ToolbarProps {
  items: ToolbarItem[];
  orientation?: "horizontal" | "vertical";
}

export function ToolbarWrapper({
  props,
  emit,
}: ComponentRenderProps<ToolbarProps>) {
  const { items = [], orientation = "horizontal" } = props;

  return (
    <Toolbar orientation={orientation}>
      {items.map((item, i) => {
        if (item.type === "separator") {
          return <ToolbarSeparator key={i} />;
        }
        return (
          <ToolbarButton
            key={i}
            disabled={item.disabled}
            onClick={() => item.value && emit("action")}
          >
            {item.label}
          </ToolbarButton>
        );
      })}
    </Toolbar>
  );
}
