"use client";

import {
  Button,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuShortcut,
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

interface MenuProps {
  trigger: string;
  items: MenuItem[];
}

export function MenuWrapper({ props, emit }: ComponentRenderProps<MenuProps>) {
  const { trigger, items = [] } = props;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        {trigger}
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {items.map((item, i) => {
          if (item.type === "separator") {
            return <DropdownMenuSeparator key={i} />;
          }
          if (item.type === "label") {
            return <DropdownMenuLabel key={i}>{item.label}</DropdownMenuLabel>;
          }
          return (
            <DropdownMenuItem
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
                <DropdownMenuShortcut>{item.shortcut}</DropdownMenuShortcut>
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
