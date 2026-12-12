"use client";

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/registry/ui/preview-card";

export default function PreviewCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger href="https://base-ui.com">
        <span className="text-sm font-medium underline decoration-foreground/30 underline-offset-4 hover-only:hover:decoration-foreground">
          @base-ui
        </span>
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="flex flex-col gap-2">
          <h4 className="text-sm font-semibold">Base UI</h4>
          <p className="text-sm text-muted-foreground">
            Unstyled React components for building accessible UIs. Created and
            maintained by MUI.
          </p>
          <div className="flex items-center gap-4 pt-1">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <span className="size-2 rounded-full bg-blue-500" />
              TypeScript
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
