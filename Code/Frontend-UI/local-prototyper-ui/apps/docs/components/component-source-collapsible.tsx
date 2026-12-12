"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { Button } from "@/registry/ui/button";

interface ComponentSourceCollapsibleProps {
  children: React.ReactNode;
}

export function ComponentSourceCollapsible({
  children,
}: ComponentSourceCollapsibleProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="relative my-4">
      <div className={cn("overflow-hidden", !open && "max-h-[200px]")}>
        {children}
      </div>
      {!open && (
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-center rounded-b-lg bg-gradient-to-t from-background via-background/90 to-transparent p-4 pt-16">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setOpen(true)}
            className="gap-1.5 text-xs"
          >
            View source
            <ChevronDown className="size-3.5" />
          </Button>
        </div>
      )}
      {open && (
        <div className="flex justify-center pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setOpen(false)}
            className="gap-1.5 text-xs"
          >
            Collapse
            <ChevronDown className="size-3.5 rotate-180" />
          </Button>
        </div>
      )}
    </div>
  );
}
