"use client";

import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuLabel,
  ContextMenuShortcut,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface MenuItem {
  label: string;
  value?: string;
  shortcut?: string;
  variant?: "default" | "destructive";
  disabled?: boolean;
  type?: "item" | "separator" | "label";
}

interface ContextMenuProps {
  items: MenuItem[];
}

export function ContextMenuWrapper({
  props,
  children,
  emit,
}: ComponentRenderProps<ContextMenuProps>) {
  const { items = [] } = props;

  return (
    <ContextMenu>
      <ContextMenuTrigger render={<div />}>{children}</ContextMenuTrigger>
      <ContextMenuContent>
        {items.map((item, i) => {
          if (item.type === "separator") {
            return <ContextMenuSeparator key={i} />;
          }
          if (item.type === "label") {
            return <ContextMenuLabel key={i}>{item.label}</ContextMenuLabel>;
          }
          return (
            <ContextMenuItem
              key={i}
              disabled={item.disabled}
              variant={item.variant}
              onClick={(e) =>
                emit("select", e.nativeEvent, {
                  value: item.value ?? item.label,
                })
              }
            >
              {item.label}
              {item.shortcut && (
                <ContextMenuShortcut>{item.shortcut}</ContextMenuShortcut>
              )}
            </ContextMenuItem>
          );
        })}
      </ContextMenuContent>
    </ContextMenu>
  );
}
