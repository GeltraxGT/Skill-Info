"use client";

import {
  CommandPalette,
  CommandPaletteContent,
  CommandInput,
  CommandList,
  CommandGroup,
  CommandItem,
  CommandEmpty,
  CommandSeparator,
} from "@/registry/ui/command-palette";

export interface PlaygroundAction {
  id: string;
  label: string;
  shortcut?: string;
  action: () => void;
  group: string;
}

interface PlaygroundCommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  actions: PlaygroundAction[];
}

export function PlaygroundCommandPalette({
  open,
  onOpenChange,
  actions,
}: PlaygroundCommandPaletteProps) {
  // Group actions
  const groups = actions.reduce<Record<string, PlaygroundAction[]>>(
    (acc, action) => {
      if (!acc[action.group]) acc[action.group] = [];
      acc[action.group].push(action);
      return acc;
    },
    {},
  );

  return (
    <CommandPalette open={open} onOpenChange={onOpenChange}>
      <CommandPaletteContent>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {Object.entries(groups).map(([group, items], groupIndex) => (
            <div key={group}>
              {groupIndex > 0 && <CommandSeparator />}
              <CommandGroup heading={group}>
                {items.map((item) => (
                  <CommandItem
                    key={item.id}
                    value={item.label}
                    shortcut={item.shortcut}
                    onSelect={() => {
                      item.action();
                      onOpenChange(false);
                    }}
                  >
                    {item.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </div>
          ))}
        </CommandList>
      </CommandPaletteContent>
    </CommandPalette>
  );
}
