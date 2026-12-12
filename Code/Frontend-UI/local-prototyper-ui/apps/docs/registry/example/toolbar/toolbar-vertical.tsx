"use client";

import { MousePointer, Move, PenLine, Pencil, Wand2 } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Toolbar, ToolbarSeparator } from "@/registry/ui/toolbar";

export default function ToolbarVerticalDemo() {
  return (
    <Toolbar aria-label="Tools" orientation="vertical">
      <div role="group" aria-label="Select" className="flex flex-col gap-2">
        <Button variant="outline" size="icon" aria-label="Move">
          <Move className="size-4" />
        </Button>
        <Button variant="outline" size="icon" aria-label="Rectangle">
          <MousePointer className="size-4" />
        </Button>
        <Button variant="outline" size="icon" aria-label="Polygon">
          <Wand2 className="size-4" />
        </Button>
      </div>
      <ToolbarSeparator orientation="horizontal" />
      <div role="group" aria-label="Draw" className={"flex flex-col gap-2"}>
        <Button variant="outline" size="icon" aria-label="Brush">
          <PenLine className="size-4" />
        </Button>
        <Button variant="outline" size="icon" aria-label="Pencil">
          <Pencil className="size-4" />
        </Button>
      </div>
    </Toolbar>
  );
}
