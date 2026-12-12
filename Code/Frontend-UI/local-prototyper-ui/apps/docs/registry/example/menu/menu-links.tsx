import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/ui/menu";

import { Button } from "@/registry/ui/button";

export default function MenuLinks() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Links
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <a
            href="https://adobe.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Adobe
          </a>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <a
            href="https://apple.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Apple
          </a>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <a
            href="https://google.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google
          </a>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <a
            href="https://microsoft.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Microsoft
          </a>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
