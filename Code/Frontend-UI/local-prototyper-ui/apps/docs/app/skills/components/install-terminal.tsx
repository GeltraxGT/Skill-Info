"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SkillInstallMethod } from "../types";

function SyntaxHighlightedCommand({ command }: { command: string }) {
  // curl -fsSL <url> | bash -s <skill>
  if (command.startsWith("curl")) {
    const pipeIdx = command.indexOf("|");
    const beforePipe = command.slice(0, pipeIdx).trim().split(" ");
    const afterPipe =
      pipeIdx >= 0
        ? command
            .slice(pipeIdx + 1)
            .trim()
            .split(" ")
        : [];
    return (
      <span>
        <span className="text-zinc-500">{beforePipe[0]}</span>{" "}
        <span className="text-zinc-500">{beforePipe[1]}</span>{" "}
        <span className="text-sky-400">{beforePipe[2]}</span>{" "}
        <span className="text-zinc-500">|</span>{" "}
        <span className="text-zinc-100">{afterPipe[0]}</span>
        {afterPipe.length > 1 && (
          <>
            {" "}
            <span className="text-zinc-500">{afterPipe[1]}</span>{" "}
            <span className="text-amber-400">
              {afterPipe.slice(2).join(" ")}
            </span>
          </>
        )}
      </span>
    );
  }
  // claude skill add <url> <skill>
  if (command.startsWith("claude")) {
    const parts = command.split(" ");
    return (
      <span>
        <span className="text-zinc-500">{parts[0]}</span>{" "}
        <span className="text-sky-400">{parts[1]}</span>{" "}
        <span className="text-zinc-100">{parts[2]}</span>{" "}
        <span className="text-zinc-500">{parts[3]}</span>
        {parts.length > 4 && (
          <>
            {" "}
            <span className="text-amber-400">{parts.slice(4).join(" ")}</span>
          </>
        )}
      </span>
    );
  }
  if (command.startsWith("npx")) {
    const parts = command.split(" ");
    return (
      <span>
        <span className="text-zinc-500">{parts[0]}</span>{" "}
        <span className="text-sky-400">{parts[1]}</span>{" "}
        <span className="text-zinc-100">{parts.slice(2).join(" ")}</span>
      </span>
    );
  }
  return <span className="text-zinc-200">{command}</span>;
}

export function InstallTerminal({
  methods,
  className,
}: {
  methods: SkillInstallMethod[];
  className?: string;
}) {
  const [activeTab, setActiveTab] = useState(methods[0]?.id ?? "");
  const [copied, setCopied] = useState(false);
  const activeMethod = methods.find((m) => m.id === activeTab) ?? methods[0];

  return (
    <div className={className}>
      <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-zinc-950 text-left shadow-[0_8px_40px_oklch(0%_0_0/0.25),0_0_0_1px_oklch(0%_0_0/0.1)]">
        {/* Header */}
        <div className="flex items-center border-b border-white/[0.06] bg-zinc-900/60 px-4">
          <div className="flex gap-1.5 pr-4">
            <span className="size-2.5 rounded-full bg-[#ec6a5e]/20" />
            <span className="size-2.5 rounded-full bg-[#f4bf4f]/20" />
            <span className="size-2.5 rounded-full bg-[#61c554]/20" />
          </div>
          <nav className="flex" aria-label="Install method">
            {methods.map((method) => (
              <button
                key={method.id}
                type="button"
                onClick={() => setActiveTab(method.id)}
                className={cn(
                  "relative px-3 py-2.5 text-xs font-medium",
                  "transition-[color] duration-150 ease-smooth motion-reduce:transition-none",
                  "motion-safe:active:scale-[0.98] no-highlight",
                  activeTab === method.id
                    ? "text-zinc-200"
                    : "text-zinc-500 hover-only:hover:text-zinc-400",
                )}
              >
                {method.label}
                <span
                  className={cn(
                    "absolute inset-x-1.5 bottom-0 h-px bg-zinc-400 transition-opacity duration-150 ease-smooth motion-reduce:transition-none",
                    activeTab === method.id ? "opacity-100" : "opacity-0",
                  )}
                />
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(activeMethod.command);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className={cn(
              "ml-auto flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs",
              "transition-[color] duration-150 ease-smooth motion-reduce:transition-none",
              "motion-safe:active:scale-[0.97] no-highlight",
              copied
                ? "text-emerald-400"
                : "text-zinc-500 hover-only:hover:text-zinc-300",
            )}
            aria-label="Copy to clipboard"
          >
            {copied ? (
              <Check className="size-3" />
            ) : (
              <Copy className="size-3" />
            )}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>

        {/* Body — grid-stack for cross-fade */}
        <div className="grid font-mono text-[11px] leading-relaxed sm:text-[13px] [&>*]:col-start-1 [&>*]:row-start-1">
          {methods.map((method) => (
            <div
              key={method.id}
              className={cn(
                "overflow-x-auto px-3 py-3 transition-opacity duration-150 ease-smooth sm:px-5 sm:py-4 motion-reduce:transition-none",
                activeTab === method.id
                  ? "opacity-100"
                  : "pointer-events-none opacity-0",
              )}
            >
              <div className="flex items-baseline gap-2 sm:gap-3">
                <span className="select-none text-emerald-500/50">$</span>
                <SyntaxHighlightedCommand command={method.command} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Description below terminal */}
      {activeMethod.description && (
        <p className="mt-3 text-center text-sm text-muted-foreground">
          {activeMethod.description}
        </p>
      )}
    </div>
  );
}
