"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createStreamCompiler } from "@prototyperco/compose/core";
import type { Spec } from "@prototyperco/compose/core";
import { Renderer } from "@prototyperco/compose/react";
import { prototyperComponents } from "@prototyperco/compose/components";
import { Button } from "@/registry/ui/button";
import { demoSequences, getSequenceById } from "./demo-sequences";
import type { DemoSequence } from "./demo-sequences";

// =============================================================================
// Types
// =============================================================================

type Phase = "idle" | "typing" | "thinking" | "streaming" | "done";

interface ComposeDemoProps {
  /** Sequence ID to auto-play (default: first sequence) */
  sequence?: string;
  /** Auto-play on mount (default: true) */
  autoPlay?: boolean;
}

export function cloneSpecForRender(spec: Spec): Spec {
  if (typeof structuredClone === "function") {
    return structuredClone(spec);
  }

  return JSON.parse(JSON.stringify(spec)) as Spec;
}

// =============================================================================
// ComposeDemo
// =============================================================================

export function ComposeDemo({
  sequence: initialSequenceId,
  autoPlay = true,
}: ComposeDemoProps) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [spec, setSpec] = useState<Spec | null>(null);
  const [displayedPrompt, setDisplayedPrompt] = useState("");
  const [currentSequence, setCurrentSequence] = useState<DemoSequence | null>(
    null,
  );

  const compilerRef = useRef(createStreamCompiler());
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const mountedRef = useRef(true);

  // Cleanup on unmount
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      for (const t of timeoutsRef.current) clearTimeout(t);
      timeoutsRef.current = [];
    };
  }, []);

  const clearTimeouts = useCallback(() => {
    for (const t of timeoutsRef.current) clearTimeout(t);
    timeoutsRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(() => {
      if (mountedRef.current) fn();
    }, ms);
    timeoutsRef.current.push(id);
    return id;
  }, []);

  // ---------------------------------------------------------------------------
  // Play a sequence
  // ---------------------------------------------------------------------------

  const playSequence = useCallback(
    (seq: DemoSequence) => {
      clearTimeouts();

      // Reset state
      compilerRef.current.reset();
      setSpec(null);
      setDisplayedPrompt("");
      setCurrentSequence(seq);
      setPhase("typing");

      // Phase 1: Typing animation — reveal prompt char by char
      const chars = seq.prompt.split("");
      let typingDuration = 0;

      chars.forEach((_, i) => {
        const delay = (i + 1) * 30;
        typingDuration = delay;
        schedule(() => {
          setDisplayedPrompt(seq.prompt.slice(0, i + 1));
        }, delay);
      });

      // Phase 2: Thinking indicator
      const thinkingStart = typingDuration + 200;
      schedule(() => {
        setPhase("thinking");
      }, thinkingStart);

      // Phase 3: Stream patches
      const streamStart = thinkingStart + seq.thinkingMs;
      schedule(() => {
        setPhase("streaming");
      }, streamStart);

      let cumulativeDelay = streamStart;
      seq.patches.forEach((entry, _i) => {
        cumulativeDelay += entry.delayMs;
        schedule(() => {
          // Convert patch to JSONL line and push to compiler
          const line = JSON.stringify(entry.patch) + "\n";
          const result = compilerRef.current.push(line);
          if (result) {
            setSpec(cloneSpecForRender(result));
          }
        }, cumulativeDelay);
      });

      // Phase 4: Done
      schedule(() => {
        setPhase("done");
      }, cumulativeDelay + 300);
    },
    [clearTimeouts, schedule],
  );

  // ---------------------------------------------------------------------------
  // Auto-play on mount
  // ---------------------------------------------------------------------------

  const hasAutoPlayed = useRef(false);
  useEffect(() => {
    if (!autoPlay || hasAutoPlayed.current) return;
    hasAutoPlayed.current = true;

    const seq = initialSequenceId
      ? getSequenceById(initialSequenceId)
      : demoSequences[0];
    if (seq) {
      schedule(() => playSequence(seq), 500);
    }
  }, [autoPlay, initialSequenceId, playSequence, schedule]);

  // ---------------------------------------------------------------------------
  // Handlers
  // ---------------------------------------------------------------------------

  const handlePromptClick = (seq: DemoSequence) => {
    if (phase === "typing" || phase === "thinking" || phase === "streaming")
      return;
    playSequence(seq);
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4 rounded-xl bg-surface p-5 shadow-surface min-h-[720px]">
      {/* Prompt pills */}
      <div className="flex flex-wrap gap-2">
        {demoSequences.map((seq) => {
          const isActive = currentSequence?.id === seq.id;
          const isDisabled =
            phase === "typing" || phase === "thinking" || phase === "streaming";
          return (
            <Button
              key={seq.id}
              variant="outline"
              size="sm"
              disabled={isDisabled}
              onClick={() => handlePromptClick(seq)}
              className={`rounded-full ${
                isActive ? "border-primary/20 bg-primary/5 text-primary" : ""
              }`}
            >
              {seq.prompt}
            </Button>
          );
        })}
      </div>

      {/* Chat area — always rendered to avoid layout shift */}
      <div className="flex flex-1 flex-col gap-3">
        {/* User message bubble */}
        {currentSequence && phase !== "idle" && (
          <div className="flex justify-end">
            <div className="max-w-[80%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm text-primary-foreground">
              {displayedPrompt}
              {phase === "typing" && (
                <span className="ml-0.5 inline-block w-[2px] animate-pulse motion-reduce:animate-none bg-primary-foreground/80">
                  &nbsp;
                </span>
              )}
            </div>
          </div>
        )}

        {/* Thinking indicator */}
        {phase === "thinking" && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              Generating UI
              <span className="inline-flex w-6">
                <ThinkingDots />
              </span>
            </span>
          </div>
        )}

        {/* Rendered UI area */}
        {(phase === "streaming" || phase === "done") && spec && (
          <div className="rounded-xl border border-border bg-surface-secondary p-4">
            <Renderer spec={spec} registry={prototyperComponents} />
          </div>
        )}

        {/* CTA link */}
        {phase === "done" && (
          <div className="flex items-center gap-1.5 text-sm">
            <span className="text-muted-foreground/60">
              Generation complete
            </span>
          </div>
        )}

        {/* Idle state */}
        {phase === "idle" && !currentSequence && (
          <p className="mt-auto text-center text-sm text-muted-foreground/60">
            Select a prompt above to see streaming UI generation
          </p>
        )}
      </div>
    </div>
  );
}

// =============================================================================
// ThinkingDots — animated dots indicator
// =============================================================================

function ThinkingDots() {
  return (
    <span className="inline-flex items-center gap-px" aria-hidden="true">
      <span
        className="inline-block size-1 animate-bounce motion-reduce:animate-none rounded-full bg-muted-foreground"
        style={{ animationDelay: "0ms", animationDuration: "600ms" }}
      />
      <span
        className="inline-block size-1 animate-bounce motion-reduce:animate-none rounded-full bg-muted-foreground"
        style={{ animationDelay: "150ms", animationDuration: "600ms" }}
      />
      <span
        className="inline-block size-1 animate-bounce motion-reduce:animate-none rounded-full bg-muted-foreground"
        style={{ animationDelay: "300ms", animationDuration: "600ms" }}
      />
    </span>
  );
}
