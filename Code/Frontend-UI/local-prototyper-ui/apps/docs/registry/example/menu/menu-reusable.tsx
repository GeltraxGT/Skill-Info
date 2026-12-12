import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/ui/menu";

import { Button } from "@/registry/ui/button";

function ProtoMenu({
  label,
  variant = "outline",
  children,
}: {
  label: string;
  variant?:
    | "outline"
    | "default"
    | "ghost"
    | "secondary"
    | "destructive"
    | "link";
  children: React.ReactNode;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant={variant} />}>
        {label}
      </DropdownMenuTrigger>
      <DropdownMenuContent>{children}</DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function MenuReusable() {
  return (
    <ProtoMenu variant="outline" label="Edit">
      <DropdownMenuItem>Cut</DropdownMenuItem>
      <DropdownMenuItem>Copy</DropdownMenuItem>
      <DropdownMenuItem>Paste</DropdownMenuItem>
      <DropdownMenuItem>Delete Item</DropdownMenuItem>
    </ProtoMenu>
  );
}
