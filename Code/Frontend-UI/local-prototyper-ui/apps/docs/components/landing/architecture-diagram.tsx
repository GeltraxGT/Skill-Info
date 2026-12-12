"use client";

import { cn } from "@/lib/utils";
import { DitheredIcon } from "@/components/dithered-icon";
import { Bot, Server, Eye, Layers, Terminal, Component } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Primitives                                                         */
/* ------------------------------------------------------------------ */

function Node({
  icon: Icon,
  label,
  detail,
  accent,
  large,
  className,
}: {
  icon?: React.ElementType;
  label: string;
  detail?: string;
  accent?: boolean;
  large?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-lg border px-4 py-3",
        large
          ? "border-primary/30 bg-primary/[0.06] shadow-[0_0_24px_oklch(var(--primary)/0.06)]"
          : accent
            ? "border-primary/25 bg-primary/[0.04]"
            : "border-border bg-surface",
        className,
      )}
    >
      {Icon && (
        <DitheredIcon
          seed={label}
          grayscale
          size={32}
          className="shrink-0 rounded-lg"
        >
          <Icon
            className="size-3.5 text-white drop-shadow-sm"
            aria-hidden={true}
          />
        </DitheredIcon>
      )}
      <div className={cn("min-w-0", !Icon && "text-center w-full")}>
        <div
          className={cn(
            "font-medium text-foreground",
            large ? "text-sm" : "text-[12px]",
          )}
        >
          {label}
        </div>
        {detail && (
          <div className="text-[10px] text-muted-foreground">{detail}</div>
        )}
      </div>
    </div>
  );
}

function Connector({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "mx-auto flex h-8 w-px items-center justify-center",
        className,
      )}
    >
      <div className="h-full w-px bg-border" />
    </div>
  );
}

function Branch({ cols }: { cols: number }) {
  return (
    <div className="relative mx-auto w-full">
      {/* Horizontal line */}
      <div
        className="absolute top-0 left-[calc(100%/(2*var(--cols)))] right-[calc(100%/(2*var(--cols)))] h-px bg-border"
        style={{ "--cols": cols } as React.CSSProperties}
      />
      {/* Vertical stubs */}
      <div className={cn("grid", `grid-cols-${cols}`)}>
        {Array.from({ length: cols }).map((_, i) => (
          <div key={i} className="flex justify-center">
            <div className="h-6 w-px bg-border" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Diagram                                                            */
/* ------------------------------------------------------------------ */

export default function ArchitectureDiagram() {
  return (
    <div className="mx-auto max-w-3xl">
      {/* Row 1: Agents */}
      <div className="flex justify-center">
        <Node
          icon={Bot}
          label="Agents"
          detail="Claude Code · Codex · Cursor · OpenCode"
        />
      </div>

      <Connector />

      {/* Row 2: MCP Server */}
      <div className="flex justify-center">
        <Node
          icon={Server}
          label="MCP Server"
          detail="24 tools · structured access"
          accent
        />
      </div>

      <Connector />

      {/* Row 3: Three interfaces */}
      <div className="relative mx-auto max-w-lg">
        {/* Top horizontal line with 3 stubs */}
        <div className="relative">
          <div className="absolute inset-x-[16.66%] top-0 h-px bg-border" />
          <div className="grid grid-cols-3">
            <div className="flex justify-center">
              <div className="h-5 w-px bg-border" />
            </div>
            <div className="flex justify-center">
              <div className="h-5 w-px bg-border" />
            </div>
            <div className="flex justify-center">
              <div className="h-5 w-px bg-border" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <Node icon={Eye} label="Live Canvas" detail="Yjs CRDT" accent />
          <Node icon={Layers} label="Compose" detail="Engine" accent />
          <Node icon={Terminal} label="CLI" detail="Bun" accent />
        </div>

        {/* Bottom horizontal line with 3 stubs */}
        <div className="relative">
          <div className="grid grid-cols-3">
            <div className="flex justify-center">
              <div className="h-5 w-px bg-border" />
            </div>
            <div className="flex justify-center">
              <div className="h-5 w-px bg-border" />
            </div>
            <div className="flex justify-center">
              <div className="h-5 w-px bg-border" />
            </div>
          </div>
          <div className="absolute inset-x-[16.66%] bottom-0 h-px bg-border" />
        </div>
      </div>

      <Connector />

      {/* Row 4: Core platform */}
      <div className="flex justify-center">
        <Node
          icon={Component}
          label="Prototyper UI"
          detail="59 Components · OKLCH Tokens · Base UI · Tailwind v4"
          large
          className="w-full max-w-lg"
        />
      </div>

      <Connector />

      {/* Row 5: Component categories */}
      <div className="relative mx-auto max-w-2xl">
        {/* Top horizontal line */}
        <div className="relative">
          <div className="absolute inset-x-[8.33%] top-0 h-px bg-border" />
          <div className="grid grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex justify-center">
                <div className="h-5 w-px bg-border" />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {["Forms", "Overlays", "Layout", "Actions", "Nav", "Feedback"].map(
            (cat) => (
              <div
                key={cat}
                className="rounded-md border border-border bg-surface px-2 py-1.5 text-center text-[10px] font-medium text-foreground"
              >
                {cat}
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
