import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/ui/menu";

import { Button } from "@/registry/ui/button";

export default function MenuLongPress() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            onClick={() => alert("crop")}
            onContextMenu={(e: React.MouseEvent) => e.preventDefault()}
          />
        }
      >
        Crop
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Rotate</DropdownMenuItem>
        <DropdownMenuItem>Slice</DropdownMenuItem>
        <DropdownMenuItem>Clone stamp</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
