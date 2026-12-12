"use client";

import { useState } from "react";
import {
  CommandPalette,
  CommandPaletteContent,
  CommandInput,
  CommandGroup,
  CommandItem,
  CommandEmpty,
  CommandList,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface CommandItemDef {
  label: string;
  value: string;
  shortcut?: string;
}

interface CommandGroupDef {
  heading: string;
  items: CommandItemDef[];
}

interface CommandPaletteProps {
  groups: CommandGroupDef[];
  placeholder?: string;
}

export function CommandPaletteWrapper({
  props,
  emit,
}: ComponentRenderProps<CommandPaletteProps>) {
  const { groups = [], placeholder } = props;
  const [open, setOpen] = useState(true);

  return (
    <CommandPalette open={open} onOpenChange={setOpen}>
      <CommandPaletteContent>
        <CommandInput placeholder={placeholder} />
        <CommandList>
          <CommandEmpty>No results found</CommandEmpty>
          {groups.map((group) => (
            <CommandGroup key={group.heading} heading={group.heading}>
              {group.items.map((item) => (
                <CommandItem
                  key={item.value}
                  value={item.value}
                  onSelect={() => {
                    emit("select");
                  }}
                >
                  <span>{item.label}</span>
                  {item.shortcut && (
                    <kbd className="ml-auto text-xs text-muted-foreground">
                      {item.shortcut}
                    </kbd>
                  )}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandPaletteContent>
    </CommandPalette>
  );
}
