"use client";

import React from "react";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/registry/ui/menu";

import { Button } from "@/registry/ui/button";

export default function MenuSectionsDynamic() {
  const [selected, setSelected] = React.useState<Record<number, boolean>>({
    1: true,
    3: true,
  });

  const openWindows = [
    {
      name: "Left Panel",
      id: "left",
      children: [{ id: 1, name: "Final Copy (1)" }],
    },
    {
      name: "Right Panel",
      id: "right",
      children: [
        { id: 2, name: "index.ts" },
        { id: 3, name: "package.json" },
        { id: 4, name: "license.txt" },
      ],
    },
  ];

  const handleCheckedChange = (id: number, checked: boolean) => {
    setSelected((prev) => ({ ...prev, [id]: checked }));
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Window
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {openWindows.map((section) => (
          <DropdownMenuGroup key={section.id}>
            <DropdownMenuLabel>{section.name}</DropdownMenuLabel>
            {section.children.map((item) => (
              <DropdownMenuCheckboxItem
                key={item.id}
                checked={selected[item.id] || false}
                onCheckedChange={(checked) =>
                  handleCheckedChange(item.id, checked)
                }
              >
                {item.name}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuGroup>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
