import { ArrowRightIcon } from "lucide-react";

import { Button } from "@/registry/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/ui/tooltip";

export default function TooltipOffset() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={<Button variant="outline" size="icon" aria-label="Edit" />}
      >
        <ArrowRightIcon className="size-4" />
      </TooltipTrigger>
      <TooltipContent side="bottom" alignOffset={60}>
        This will shift over to the right.
      </TooltipContent>
    </Tooltip>
  );
}
