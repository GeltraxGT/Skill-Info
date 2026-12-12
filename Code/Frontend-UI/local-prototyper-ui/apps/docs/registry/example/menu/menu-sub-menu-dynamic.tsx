import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/registry/ui/menu";

import { Button } from "@/registry/ui/button";

type MenuItem = {
  id: string;
  name: string;
  children?: MenuItem[];
};

export default function MenuSubMenuDynamic() {
  const items: MenuItem[] = [
    { id: "cut", name: "Cut" },
    { id: "copy", name: "Copy" },
    { id: "delete", name: "Delete" },
    {
      id: "share",
      name: "Share",
      children: [
        { id: "sms", name: "SMS" },
        { id: "twitter", name: "Twitter" },
        {
          id: "email",
          name: "Email",
          children: [
            { id: "work", name: "Work" },
            { id: "personal", name: "Personal" },
          ],
        },
      ],
    },
  ];

  function renderSubmenu(item: MenuItem) {
    if (item.children) {
      return (
        <DropdownMenuSub key={item.id}>
          <DropdownMenuSubTrigger>{item.name}</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            {item.children.map((child) => renderSubmenu(child))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      );
    } else {
      return <DropdownMenuItem key={item.id}>{item.name}</DropdownMenuItem>;
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Actions
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {items.map((item) => renderSubmenu(item))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
