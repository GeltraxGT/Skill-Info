"use client";

import * as React from "react";
import {
  CommandPalette,
  CommandPaletteContent,
  CommandInput,
  CommandGroup,
  CommandItem,
  CommandEmpty,
  CommandSeparator,
  CommandList,
} from "@/registry/ui/command-palette";
import { Button } from "@/registry/ui/button";

export default function CommandPaletteDemo() {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open Command Palette
      </Button>
      <CommandPalette open={open} onOpenChange={setOpen}>
        <CommandPaletteContent>
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Suggestions">
              <CommandItem value="Calendar" onSelect={() => setOpen(false)}>
                Calendar
              </CommandItem>
              <CommandItem value="Search" onSelect={() => setOpen(false)}>
                Search
              </CommandItem>
              <CommandItem value="Settings" onSelect={() => setOpen(false)}>
                Settings
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Actions">
              <CommandItem
                value="New File"
                shortcut="Ctrl+N"
                onSelect={() => setOpen(false)}
              >
                New File
              </CommandItem>
              <CommandItem
                value="New Window"
                shortcut="Ctrl+Shift+N"
                onSelect={() => setOpen(false)}
              >
                New Window
              </CommandItem>
              <CommandItem value="Quit" shortcut="Ctrl+Q" disabled>
                Quit
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </CommandPaletteContent>
      </CommandPalette>
    </>
  );
}
