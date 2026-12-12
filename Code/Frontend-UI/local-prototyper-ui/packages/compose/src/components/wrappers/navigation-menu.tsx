"use client";

import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
  NavigationMenuContent,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface NavChild {
  label: string;
  href?: string;
  description?: string;
}

interface NavItem {
  label: string;
  href?: string;
  active?: boolean;
  children?: NavChild[];
}

interface NavigationMenuProps {
  items: NavItem[];
}

export function NavigationMenuWrapper({
  props,
  emit,
}: ComponentRenderProps<NavigationMenuProps>) {
  const { items = [] } = props;

  return (
    <NavigationMenu>
      <NavigationMenuList>
        {items.map((item, i) => (
          <NavigationMenuItem key={i}>
            {item.children?.length ? (
              <>
                <NavigationMenuTrigger>{item.label}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid gap-3 p-4 w-[400px]">
                    {item.children.map((child, ci) => (
                      <li key={ci}>
                        <NavigationMenuLink
                          href={child.href ?? "#"}
                          onClick={(e) => {
                            e.preventDefault();
                            emit("navigate");
                          }}
                          className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent"
                        >
                          <div className="text-sm font-medium">
                            {child.label}
                          </div>
                          {child.description && (
                            <p className="text-sm text-muted-foreground mt-1">
                              {child.description}
                            </p>
                          )}
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </>
            ) : (
              <NavigationMenuLink
                href={item.href ?? "#"}
                onClick={(e) => {
                  e.preventDefault();
                  emit("navigate");
                }}
                data-active={item.active || undefined}
              >
                {item.label}
              </NavigationMenuLink>
            )}
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
