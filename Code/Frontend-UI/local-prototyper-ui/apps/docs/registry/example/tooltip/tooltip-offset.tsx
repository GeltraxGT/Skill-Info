import { ArrowUpIcon } from "lucide-react";

import { Button } from "@/registry/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/ui/tooltip";

export default function TooltipOffset() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={<Button variant="outline" size="icon" aria-label="Edit" />}
      >
        <ArrowUpIcon className="size-4" />
      </TooltipTrigger>
      <TooltipContent side="top" sideOffset={50}>
        This will shift up.
      </TooltipContent>
    </Tooltip>
  );
}
