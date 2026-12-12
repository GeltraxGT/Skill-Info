"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Eye,
  Layers,
  Radio,
  Undo2,
  Brain,
  Copy,
  Check,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/ui/button";
import { DitheredIcon } from "@/components/dithered-icon";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const BRIDGE_CARDS = [
  {
    icon: Eye,
    title: "Real-Time Preview",
    description:
      "Watch components appear as the AI generates them. Every change streams to the browser instantly via Yjs.",
  },
  {
    icon: Layers,
    title: "56 Components",
    description:
      "The full Prototyper UI library is available. Build entire pages from buttons to complex forms.",
  },
  {
    icon: Radio,
    title: "Operation Streaming",
    description:
      "Fine-grained operations (add, update, move, remove) stream over the wire. No full-spec re-renders.",
  },
  {
    icon: Undo2,
    title: "Undo & Redo",
    description:
      "Full undo/redo powered by Yjs history. Roll back any AI change with a single keystroke.",
  },
];

const AGENT_CODE = `Install Prototyper UI for me.

Prototyper UI is a component library with a Live Canvas — a shared browser preview powered by Yjs, so we can both see changes instantly. No local servers needed.

Read https://prototyper-ui.com/agent-setup.txt and install Prototyper UI for this agent.
If you cannot fetch that URL, use the inline install below.

Claude Code:
claude mcp add prototyper-ui -- npx -y @prototyperco/mcp@latest

Claude Desktop / Cursor / VS Code / Codex:
Add to your MCP config: { "command": "npx", "args": ["-y", "@prototyperco/mcp@latest"] }

After install, call list_components to verify, then call design_create to open the Live Canvas.

If this workspace needs component setup, run: bunx @prototyperco/cli setup`;

const ASCII_CHARS = " .·:;=+*#%@";
const ASCII_FONT_SIZE = 8;
const ASCII_LINE_HEIGHT = 1.2;

function generateFrame(
  tick: number,
  cols: number,
  rows: number,
  phaseOffset = 0,
): string {
  const lines: string[] = [];

  for (let y = 0; y < rows; y++) {
    let line = "";

    for (let x = 0; x < cols; x++) {
      const cx = x / cols - 0.5;
      const cy = y / rows - 0.5;
      const dist = Math.sqrt(cx * cx + cy * cy);
      const wave = Math.sin(dist * 14 - tick * 0.04 + phaseOffset) * 0.5 + 0.5;
      const ripple =
        Math.sin(cx * 6 + tick * 0.02 + phaseOffset) *
          Math.cos(cy * 6 + tick * 0.025 + phaseOffset * 0.5) *
          0.5 +
        0.5;
      const drift = Math.sin(y * 0.15 + tick * 0.01 + phaseOffset) * 0.15;
      const shimmer =
        Math.sin((x + y) * 0.18 + tick * 0.018 + phaseOffset * 1.7) * 0.08;
      const val = wave * 0.5 + ripple * 0.35 + drift + shimmer + 0.05;
      const clamped = Math.max(0, Math.min(1, val));
      const idx = Math.floor(clamped * (ASCII_CHARS.length - 1));
      line += ASCII_CHARS[idx];
    }

    lines.push(line);
  }

  return lines.join("\n");
}

function measureChar(): { w: number; h: number } {
  const span = document.createElement("span");
  span.style.fontFamily = '"Geist Mono", ui-monospace, monospace';
  span.style.fontSize = `${ASCII_FONT_SIZE}px`;
  span.style.lineHeight = String(ASCII_LINE_HEIGHT);
  span.style.position = "absolute";
  span.style.visibility = "hidden";
  span.style.whiteSpace = "pre";
  span.textContent = "X";
  document.body.appendChild(span);
  const rect = span.getBoundingClientRect();
  document.body.removeChild(span);
  return { w: rect.width || 4.8, h: rect.height || 9.6 };
}

/* ------------------------------------------------------------------ */
/*  Animated ascii background                                          */
/* ------------------------------------------------------------------ */

function AnimatedAsciiBackground() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState("");
  const [glowFrame, setGlowFrame] = useState("");
  const [visible, setVisible] = useState(false);

  const getSize = useCallback(() => {
    if (!containerRef.current) return null;

    const { w, h } = measureChar();
    const rect = containerRef.current.getBoundingClientRect();

    return {
      cols: Math.ceil(rect.width / w) + 2,
      rows: Math.ceil(rect.height / h) + 2,
    };
  }, []);

  useEffect(() => {
    setVisible(true);

    let tick = 0;
    let size = getSize();
    if (!size) return;

    const updateFrames = () => {
      if (!size) return;
      setFrame(generateFrame(tick, size.cols, size.rows, 0));
      setGlowFrame(generateFrame(tick, size.cols, size.rows, 1.7));
    };

    updateFrames();

    const resizeObserver = new ResizeObserver(() => {
      size = getSize();
      updateFrames();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    if (shouldReduceMotion) {
      return () => resizeObserver.disconnect();
    }

    const interval = window.setInterval(() => {
      tick += 1;
      updateFrames();
    }, 50);

    return () => {
      window.clearInterval(interval);
      resizeObserver.disconnect();
    };
  }, [getSize, shouldReduceMotion]);

  return (
    <div ref={containerRef} className="absolute inset-0">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-surface"
        style={{
          backgroundImage: `
            radial-gradient(circle at top left, color-mix(in oklab, oklch(var(--foreground)) 6%, transparent), transparent 32%),
            radial-gradient(circle at bottom right, color-mix(in oklab, oklch(var(--primary)) 12%, transparent), transparent 30%),
            linear-gradient(
              160deg,
              oklch(var(--surface)) 0%,
              color-mix(in oklab, oklch(var(--surface)) 55%, oklch(var(--surface-foreground)) 6%) 45%,
              oklch(var(--surface-tertiary)) 100%
            )
          `,
        }}
        animate={
          shouldReduceMotion
            ? { opacity: 1, scale: 1 }
            : { opacity: [0.9, 1, 0.92], scale: [1, 1.03, 1] }
        }
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        aria-hidden="true"
        className="absolute inset-y-0 -left-1/4 w-1/2 opacity-0"
        style={{
          background:
            "linear-gradient(90deg, transparent, color-mix(in oklab, oklch(var(--foreground)) 6%, transparent), transparent)",
        }}
        animate={
          shouldReduceMotion
            ? { opacity: 0 }
            : { x: ["0%", "220%"], opacity: [0, 0.12, 0] }
        }
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "linear",
          repeatDelay: 1.2,
        }}
      />

      <AnimatePresence>
        {visible ? (
          <>
            <motion.pre
              key="ascii-primary"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.38 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="pointer-events-none absolute inset-0 overflow-hidden whitespace-pre font-mono text-[8px] leading-[1.2] text-foreground/20 select-none"
            >
              {frame}
            </motion.pre>

            <motion.pre
              key="ascii-secondary"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{
                opacity: shouldReduceMotion ? 0.16 : [0.12, 0.2, 0.12],
                x: shouldReduceMotion ? 0 : [0, -6, 0],
                y: shouldReduceMotion ? 0 : [0, 6, 0],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 8,
                repeat: shouldReduceMotion ? 0 : Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute inset-0 overflow-hidden whitespace-pre font-mono text-[8px] leading-[1.2] text-muted-foreground/14 blur-[0.35px] select-none"
            >
              {glowFrame}
            </motion.pre>
          </>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function DesignBridgeSection() {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    void navigator.clipboard.writeText(AGENT_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* Feature cards */}
      <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-4">
        {BRIDGE_CARDS.map((card) => (
          <div
            key={card.title}
            className="flex select-none flex-col gap-3 rounded-lg bg-surface p-5"
          >
            <div className="flex items-center gap-3">
              <DitheredIcon
                seed={card.title}
                grayscale
                size={32}
                className="rounded-lg"
              >
                <card.icon
                  className="size-3.5 text-white drop-shadow-sm"
                  aria-hidden={true}
                />
              </DitheredIcon>
              <h3 className="font-semibold text-foreground">{card.title}</h3>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {card.description}
            </p>
          </div>
        ))}
      </div>

      {/* Agent onboarding */}
      <div className="mx-auto mt-12 grid w-full gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
        {/* Left — context + CTA */}
        <div className="max-w-md">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-secondary px-3 py-1 font-mono text-[11px] tracking-[-0.02em] text-muted-foreground">
            <Brain className="size-3.5" />
            Install once
          </span>
          <h3 className="mt-5 text-2xl font-semibold text-foreground md:text-3xl">
            Connect your agent
          </h3>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Paste this into Claude Code, Cursor, Codex, VS Code, or another
            local coding agent once.
          </p>
          <Button size="lg" className="mt-6" onClick={copyCode}>
            {copied ? (
              <Check className="mr-2 size-4" />
            ) : (
              <Copy className="mr-2 size-4" />
            )}
            {copied ? "Copied for your agent" : "Copy for your agent"}
          </Button>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              It installs the Prototyper UI MCP server, runs{" "}
              <code className="text-foreground">setup</code> when the workspace
              needs it, and then moves straight into the first live{" "}
              <code className="text-foreground">design_create</code> flow from
              one prompt.
            </p>
            <p>
              The bridge auto-starts on the first design tool call, so this is
              usually a one-time machine setup.
            </p>
            <p>
              Full docs:{" "}
              <Link
                href="/docs/for-agents/mcp-server"
                className="text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 ease-smooth hover-only:hover:decoration-foreground"
              >
                MCP setup
              </Link>{" "}
              ·{" "}
              <Link
                href="/docs/design-bridge/getting-started"
                className="text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 ease-smooth hover-only:hover:decoration-foreground"
              >
                Live Canvas docs
              </Link>
            </p>
          </div>
        </div>

        {/* Right — ASCII background + floating code card */}
        <div className="relative overflow-hidden rounded-[28px] border border-border bg-surface text-foreground shadow-surface">
          <AnimatedAsciiBackground />

          <div className="relative flex min-h-[520px] items-center justify-center p-4 sm:p-6 lg:justify-end lg:p-8">
            <div className="w-full max-w-[430px] rounded-[24px] bg-background/92 p-4 shadow-[0_20px_60px_oklch(0%_0_0_/_0.14)] backdrop-blur-sm sm:p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] tracking-[-0.02em] text-muted-foreground">
                    Install once
                  </span>
                  <h4 className="mt-2 max-w-sm text-lg font-medium text-foreground sm:text-xl">
                    Paste this into your agent, then let it handle the rest
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={copyCode}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-surface-secondary px-3 py-1.5 text-xs font-medium transition-[color,background-color,border-color] duration-150 ease-smooth no-highlight",
                    copied
                      ? "border-success/40 text-success"
                      : "text-muted-foreground hover-only:hover:border-foreground/20 hover-only:hover:text-foreground",
                  )}
                >
                  {copied ? (
                    <Check className="size-3.5" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="mt-4 max-h-[280px] overflow-y-auto rounded-[20px] border border-border bg-surface-secondary/80 p-4">
                <pre className="whitespace-pre-wrap font-mono text-[13px] leading-6 text-foreground">
                  {AGENT_CODE}
                </pre>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Works with Claude Code, Codex, Cursor, OpenCode, and any
                MCP-compatible agent. Once wired up,{" "}
                <code className="text-foreground">design_create</code> opens the
                canvas and returns a preview URL.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTAs */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Button size="lg" render={<Link href="/design" />}>
          Open Live Canvas
          <ArrowRight className="ml-2 size-4" />
        </Button>
        <Button
          variant="outline"
          size="lg"
          render={<Link href="/docs/design-bridge" />}
        >
          Read the Docs
        </Button>
      </div>
    </>
  );
}
