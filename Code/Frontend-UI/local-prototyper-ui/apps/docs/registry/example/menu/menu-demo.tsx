import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/ui/menu";

import { Button } from "@/registry/ui/button";

export default function MenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button aria-label="Menu" size="icon" variant="outline" />}
      >
        ☰
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onClick={() => alert("open")}>Open</DropdownMenuItem>
        <DropdownMenuItem onClick={() => alert("rename")}>
          Rename…
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => alert("duplicate")}>
          Duplicate
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => alert("share")}>
          Share…
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => alert("delete")}>
          Delete…
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
