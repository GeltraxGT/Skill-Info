"use client";

import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
  MenubarLabel,
  MenubarShortcut,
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

interface Menu {
  label: string;
  items: MenuItem[];
}

interface MenubarProps {
  menus: Menu[];
}

export function MenubarWrapper({
  props,
  emit,
}: ComponentRenderProps<MenubarProps>) {
  const { menus = [] } = props;

  return (
    <Menubar>
      {menus.map((menu, mi) => (
        <MenubarMenu key={mi}>
          <MenubarTrigger>{menu.label}</MenubarTrigger>
          <MenubarContent>
            {menu.items.map((item, ii) => {
              if (item.type === "separator") {
                return <MenubarSeparator key={ii} />;
              }
              if (item.type === "label") {
                return <MenubarLabel key={ii}>{item.label}</MenubarLabel>;
              }
              return (
                <MenubarItem
                  key={ii}
                  disabled={item.disabled}
                  variant={item.variant}
                  onClick={() => emit("select")}
                >
                  {item.label}
                  {item.shortcut && (
                    <MenubarShortcut>{item.shortcut}</MenubarShortcut>
                  )}
                </MenubarItem>
              );
            })}
          </MenubarContent>
        </MenubarMenu>
      ))}
    </Menubar>
  );
}
