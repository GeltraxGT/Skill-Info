"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type { Spec } from "@prototyperco/compose/core";
import { Renderer } from "@prototyperco/compose/react";
import { prototyperComponents } from "@prototyperco/compose/components";
import { simulateStream } from "./streaming-simulator";
import { Button } from "@/registry/ui/button";
import { Play, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Props for the catalog streaming demo component.
 *
 * @param spec - The complete spec to simulate streaming for.
 * @param onOpenInPlayground - Optional callback when the user clicks "Open in Playground".
 */
interface CatalogStreamDemoProps {
  spec: Spec;
  onOpenInPlayground?: () => void;
}

/**
 * A standalone component that simulates streaming a spec from scratch,
 * progressively rendering the UI as patches arrive.
 *
 * Used on the catalog page to demonstrate streaming behavior for each component.
 *
 * @param props - {@link CatalogStreamDemoProps}
 * @returns A preview area with streaming simulation and playback controls.
 *
 * @example
 * ```tsx
 * <CatalogStreamDemo
 *   spec={buttonSpec}
 *   onOpenInPlayground={() => router.push("/compose/playground?example=button")}
 * />
 * ```
 */
export function CatalogStreamDemo({
  spec,
  onOpenInPlayground,
}: CatalogStreamDemoProps) {
  const [streamingSpec, setStreamingSpec] = useState<Spec | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const handlePlay = useCallback(() => {
    // Reset state
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStreamingSpec(null);
    setIsStreaming(true);
    setIsDone(false);

    simulateStream(
      spec,
      (progressiveSpec) => {
        setStreamingSpec(progressiveSpec.spec);
      },
      {
        speed: "normal",
        signal: controller.signal,
        onComplete: () => {
          setIsStreaming(false);
          setIsDone(true);
        },
      },
    );
  }, [spec]);

  return (
    <div data-slot="catalog-stream-demo" className="flex flex-col gap-3">
      {/* Preview area */}
      <div
        className={cn(
          "relative min-h-32 rounded-lg border border-border bg-surface p-4 overflow-hidden",
          isStreaming && "ring-1 ring-primary/30",
        )}
      >
        {streamingSpec ? (
          <Renderer
            spec={streamingSpec}
            registry={prototyperComponents}
            loading={isStreaming}
          />
        ) : isDone ? (
          <Renderer spec={spec} registry={prototyperComponents} />
        ) : (
          <div className="flex items-center justify-center h-full min-h-20 text-sm text-muted-foreground">
            Press play to simulate streaming
          </div>
        )}

        {/* Streaming indicator */}
        {isStreaming && (
          <div className="absolute top-2 right-2 flex items-center gap-1.5 rounded-full bg-surface/80 px-2 py-0.5 text-xs font-medium backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping motion-reduce:animate-none rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            Streaming...
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handlePlay}
          disabled={isStreaming}
        >
          <Play className="size-3.5" />
          {isDone ? "Replay" : "Play"}
        </Button>

        {isDone && onOpenInPlayground && (
          <Button variant="ghost" size="sm" onClick={onOpenInPlayground}>
            <ExternalLink className="size-3.5" />
            Open in Playground
          </Button>
        )}
      </div>
    </div>
  );
}
