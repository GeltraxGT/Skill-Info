import { Italic } from "lucide-react";

import { Toggle } from "@/registry/ui/toggle";

export default function ToggleOutline() {
  return (
    <Toggle variant="outline" aria-label="Toggle italic">
      <Italic className="size-4" />
    </Toggle>
  );
}
