"use client";

import { ChevronsUpDown } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/ui/collapsible";

export default function CollapsibleDisabled() {
  return (
    <Collapsible disabled className="w-[340px] space-y-2">
      <div className="flex items-center justify-between gap-4">
        <h4 className="text-sm font-semibold">3 items tagged</h4>
        <CollapsibleTrigger className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-transparent hover-only:hover:bg-surface-secondary disabled:pointer-events-none disabled:opacity-50">
          <ChevronsUpDown className="size-4" />
          <span className="sr-only">Toggle</span>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border border-border px-4 py-3 text-sm">
        @prototyperco/ui
      </div>
      <CollapsibleContent className="space-y-2">
        <div className="rounded-md border border-border px-4 py-3 text-sm">
          @prototyperco/cli
        </div>
        <div className="rounded-md border border-border px-4 py-3 text-sm">
          @prototyperco/mcp
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
