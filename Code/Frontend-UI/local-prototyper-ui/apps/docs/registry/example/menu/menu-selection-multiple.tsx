"use client";

import React from "react";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/registry/ui/menu";

import { Button } from "@/registry/ui/button";

export default function MenuSelectionMultiple() {
  const [sidebar, setSidebar] = React.useState(true);
  const [searchbar, setSearchbar] = React.useState(false);
  const [tools, setTools] = React.useState(false);
  const [console, setConsole] = React.useState(true);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        View
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuCheckboxItem
          checked={sidebar}
          onCheckedChange={setSidebar}
        >
          Sidebar
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={searchbar}
          onCheckedChange={setSearchbar}
        >
          Searchbar
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={tools} onCheckedChange={setTools}>
          Tools
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={console}
          onCheckedChange={setConsole}
        >
          Console
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
