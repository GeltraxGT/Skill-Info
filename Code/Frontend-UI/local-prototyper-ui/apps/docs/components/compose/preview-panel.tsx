"use client";

import { useMemo } from "react";
import type { Spec, StateModel } from "@prototyperco/compose/core";
import { Renderer } from "@prototyperco/compose/react";
import { prototyperComponents } from "@prototyperco/compose/components";
import { ScrollArea } from "@/registry/ui/scroll-area";
import { cn } from "@/lib/utils";

interface PreviewPanelProps {
  spec: Spec | null;
  error?: string;
  onStateChange?: (state: StateModel) => void;
  onAction?: (entry: {
    timestamp: number;
    event: string;
    action: string;
    params: unknown;
  }) => void;
  isSimulating?: boolean;
}

export function PreviewPanel({
  spec,
  error,
  onStateChange,
  onAction,
  isSimulating,
}: PreviewPanelProps) {
  const handlers = useMemo(() => {
    if (!onAction) return {};

    // Create a proxy handler that logs all actions
    return new Proxy(
      {},
      {
        get(_target, prop: string) {
          return (params: unknown) => {
            onAction({
              timestamp: Date.now(),
              event: "action",
              action: prop,
              params,
            });
          };
        },
      },
    );
  }, [onAction]);

  if (error) {
    return (
      <div
        data-slot="preview-panel"
        role="alert"
        className="flex h-full items-center justify-center p-8"
      >
        <div className="text-center">
          <div className="mb-2 text-sm font-medium text-destructive">
            Invalid Spec
          </div>
          <p className="max-w-sm font-mono text-xs text-muted-foreground">
            {error}
          </p>
        </div>
      </div>
    );
  }

  if (!spec) {
    // Loading skeleton when simulation is starting but spec hasn't arrived yet
    if (isSimulating) {
      return (
        <div
          data-slot="preview-panel"
          aria-busy="true"
          className="flex h-full flex-col gap-3 p-6"
        >
          <div className="h-4 w-3/4 animate-pulse motion-reduce:animate-none rounded bg-muted" />
          <div className="h-4 w-1/2 animate-pulse motion-reduce:animate-none rounded bg-muted" />
          <div className="h-8 w-full animate-pulse motion-reduce:animate-none rounded bg-muted" />
          <div className="h-4 w-2/3 animate-pulse motion-reduce:animate-none rounded bg-muted" />
        </div>
      );
    }
    return (
      <div
        data-slot="preview-panel"
        className="flex h-full items-center justify-center p-8"
      >
        <div className="text-center">
          <div className="mb-1 text-sm text-muted-foreground">
            No spec loaded
          </div>
          <p className="text-xs text-muted-foreground/60">
            Select an example or write a spec in the editor
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      data-slot="preview-panel"
      className={cn(
        "flex h-full flex-col bg-background transition-shadow duration-300 motion-reduce:transition-none",
        isSimulating &&
          "shadow-[inset_0_0_0_1px_oklch(var(--primary)/0.3)] motion-safe:animate-pulse motion-reduce:animate-none",
      )}
    >
      {isSimulating && (
        <div className="h-0.5 w-full bg-primary/50 motion-safe:animate-pulse motion-reduce:animate-none" />
      )}
      <div
        data-slot="preview-panel-header"
        className="flex h-10 items-center bg-surface-secondary px-4"
      >
        <span className="text-xs font-medium text-muted-foreground">
          Preview
        </span>
        {isSimulating && (
          <div
            data-slot="preview-panel-streaming"
            aria-live="polite"
            className="flex items-center gap-1.5 text-xs text-success"
          >
            <span className="h-1.5 w-1.5 animate-pulse motion-reduce:animate-none rounded-full bg-success" />
            Streaming...
          </div>
        )}
      </div>
      <ScrollArea className="flex-1">
        <div className="p-6">
          <Renderer
            spec={spec}
            registry={prototyperComponents}
            handlers={handlers}
            onStateChange={onStateChange}
          />
        </div>
      </ScrollArea>
    </div>
  );
}
