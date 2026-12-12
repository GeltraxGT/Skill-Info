"use client";

import { useState } from "react";
import type { Spec } from "@prototyperco/compose/core";
import { Renderer } from "@prototyperco/compose/react";
import { prototyperComponents } from "@prototyperco/compose/components";
import { Button } from "@/registry/ui/button";

interface ComposePreviewProps {
  spec: Spec;
}

export function ComposePreview({ spec }: ComposePreviewProps) {
  const [showJson, setShowJson] = useState(false);

  return (
    <div
      data-slot="compose-preview"
      className="my-4 rounded-lg bg-surface shadow-surface"
    >
      <div
        data-slot="compose-preview-header"
        className="flex items-center justify-between border-b border-border/50 px-4 py-2"
      >
        <span className="text-xs font-medium text-muted-foreground">
          Compose Preview
        </span>
        <Button
          variant="ghost"
          size="xs"
          onClick={() => setShowJson(!showJson)}
          className="text-muted-foreground hover-only:hover:text-foreground transition-colors"
        >
          {showJson ? "Hide JSON" : "Show JSON"}
        </Button>
      </div>
      <div data-slot="compose-preview-content" className="p-4">
        <Renderer spec={spec} registry={prototyperComponents} />
      </div>
      {showJson && (
        <div
          data-slot="compose-preview-json"
          className="border-t border-border/50"
        >
          <pre className="overflow-x-auto p-4 text-xs text-foreground/80">
            {JSON.stringify(spec, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
