import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/registry/ui/menu";

import { Button } from "@/registry/ui/button";

export default function MenuTextSlots() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Actions
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem className="flex gap-2">
          <span className="flex flex-col items-start gap-1">
            <span>Copy</span>
            <span className="text-sm text-muted-foreground">
              Copy the selected text
            </span>
          </span>
          <DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span className="flex flex-col items-start gap-1">
            <span>Cut</span>
            <span className="text-sm text-muted-foreground">
              Cut the selected text
            </span>
          </span>
          <DropdownMenuShortcut>⌘X</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span className="flex flex-col items-start gap-1">
            <span>Paste</span>
            <span className="text-sm text-muted-foreground">
              Paste the copied text
            </span>
          </span>
          <DropdownMenuShortcut>⌘V</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
