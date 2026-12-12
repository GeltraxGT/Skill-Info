import { PencilIcon } from "lucide-react";

import { Button } from "@/registry/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/ui/tooltip";

export default function TooltipDisabled() {
  return (
    <Tooltip disabled>
      <TooltipTrigger
        render={<Button variant="outline" size="icon" aria-label="Edit" />}
      >
        <PencilIcon className="size-4" />
      </TooltipTrigger>
      <TooltipContent>Edit</TooltipContent>
    </Tooltip>
  );
}
