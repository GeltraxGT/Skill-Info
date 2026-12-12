"use client";

import { useEffect, useRef, memo, useMemo } from "react";
import { Button } from "@/registry/ui/button";
import { ScrollArea } from "@/registry/ui/scroll-area";
import { highlightJSON } from "./highlight-json";

export interface ActionLogEntry {
  timestamp: number;
  event: string;
  action: string;
  params: unknown;
}

interface ActionLogProps {
  entries: ActionLogEntry[];
  onClear: () => void;
}

function formatTime(ts: number): string {
  const d = new Date(ts);
  return d.toLocaleTimeString("en-US", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

const ActionLogEntryRow = memo(function ActionLogEntryRow({
  entry,
}: {
  entry: ActionLogEntry;
}) {
  const highlightedParams = useMemo(
    () =>
      entry.params != null
        ? highlightJSON(JSON.stringify(entry.params, null, 2))
        : null,
    [entry.params],
  );

  return (
    <div data-slot="action-log-entry" className="px-4 py-2 font-mono text-xs">
      <div className="flex items-center gap-2">
        <span className="text-muted-foreground">
          {formatTime(entry.timestamp)}
        </span>
        <span className="font-medium text-primary">{entry.action}</span>
        <span className="text-muted-foreground/60">({entry.event})</span>
      </div>
      {highlightedParams && <pre className="mt-1">{highlightedParams}</pre>}
    </div>
  );
});

export function ActionLog({ entries, onClear }: ActionLogProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest entry
  useEffect(() => {
    if (bottomRef.current) {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      bottomRef.current.scrollIntoView({
        behavior: prefersReducedMotion ? "instant" : "smooth",
      });
    }
  }, [entries.length]);

  return (
    <div data-slot="action-log" className="flex h-full flex-col">
      {entries.length > 0 && (
        <div className="flex items-center justify-end border-b border-border px-3 py-1">
          <Button variant="ghost" size="xs" onClick={onClear}>
            Clear
          </Button>
        </div>
      )}
      <ScrollArea className="flex-1">
        {entries.length === 0 ? (
          <div
            data-slot="action-log-empty"
            className="flex h-full items-center justify-center p-4"
          >
            <p className="text-xs text-muted-foreground/60">
              No actions fired yet. Interact with the preview to see events.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border" aria-live="polite">
            {entries.map((entry, i) => (
              <ActionLogEntryRow key={i} entry={entry} />
            ))}
            <div ref={bottomRef} />
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
