import { Underline } from "lucide-react";

import { Toggle } from "@/registry/ui/toggle";

export default function ToggleDisabled() {
  return (
    <Toggle aria-label="Toggle italic" disabled>
      <Underline className="size-4" />
    </Toggle>
  );
}
