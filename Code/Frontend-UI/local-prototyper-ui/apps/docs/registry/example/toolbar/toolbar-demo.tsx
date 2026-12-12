"use client";

import { Bold, Italic, Underline } from "lucide-react";
import { Button } from "@/registry/ui/button";
import {
  Checkbox,
  CheckboxControl,
  CheckboxIndicator,
} from "@/registry/ui/checkbox";
import { Toggle } from "@/registry/ui/toggle";
import { Toolbar, ToolbarSeparator } from "@/registry/ui/toolbar";

export default function ToolbarDemo() {
  return (
    <Toolbar aria-label="Text formatting">
      <div role="group" aria-label="Style" className="space-x-2">
        <Toggle className="w-10" variant="outline" aria-label="Bold">
          <Bold className="size-4" />
        </Toggle>
        <Toggle className="w-10" variant="outline" aria-label="Italic">
          <Italic className="size-4" />
        </Toggle>
        <Toggle className="w-10" variant="outline" aria-label="Underline">
          <Underline className="size-4" />
        </Toggle>
      </div>
      <ToolbarSeparator orientation="vertical" />
      <div role="group" aria-label="Clipboard" className={"space-x-2"}>
        <Button variant="outline">Copy</Button>
        <Button variant="outline">Paste</Button>
        <Button variant="outline">Cut</Button>
      </div>
      <ToolbarSeparator orientation="vertical" />
      <Checkbox>
        <CheckboxControl>
          <CheckboxIndicator />
        </CheckboxControl>
        Night Mode
      </Checkbox>
    </Toolbar>
  );
}
