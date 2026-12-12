import { Italic } from "lucide-react";

import { Toggle } from "@/registry/ui/toggle";

export default function ToggleLg() {
  return (
    <Toggle size="lg" aria-label="Toggle italic">
      <Italic className="size-4" />
    </Toggle>
  );
}
