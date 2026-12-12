"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const TERMINAL_TABS = [
  {
    id: "cli" as const,
    label: "CLI",
    code: "bunx @prototyperco/cli init\nbunx @prototyperco/cli add button",
    lines: [
      <span key="cli-0">
        <span className="text-zinc-500">bunx</span>{" "}
        <span className="text-sky-400">@prototyperco/cli</span>{" "}
        <span className="text-zinc-100">init</span>
      </span>,
      <span key="cli-1">
        <span className="text-zinc-500">bunx</span>{" "}
        <span className="text-sky-400">@prototyperco/cli</span>{" "}
        <span className="text-zinc-100">add</span>{" "}
        <span className="text-amber-300/90">button</span>
      </span>,
    ],
  },
  {
    id: "shadcn" as const,
    label: "shadcn",
    code: "npx shadcn@latest add https://prototyper-ui.com/r/button.json",
    lines: [
      <span key="shadcn-0">
        <span className="text-zinc-500">npx</span>{" "}
        <span className="text-sky-400">shadcn@latest</span>{" "}
        <span className="text-zinc-100">add</span>{" "}
        <span className="text-zinc-500">
          https://prototyper-ui.com/r/button.json
        </span>
      </span>,
    ],
  },
];

export default function TerminalBlock() {
  const [activeTab, setActiveTab] = useState<"cli" | "shadcn">("cli");
  const [copied, setCopied] = useState(false);
  const activeCode = TERMINAL_TABS.find((t) => t.id === activeTab)!.code;

  return (
    <div className="relative mx-auto mt-8 w-full max-w-xl">
      {/* Glow */}
      <div
        className="pointer-events-none absolute -inset-x-20 -inset-y-12 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(60% 0.12 264 / 0.10), transparent 70%)",
        }}
      />

      {/* Terminal */}
      <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-zinc-950 text-left shadow-[0_8px_40px_oklch(0%_0_0/0.25),0_0_0_1px_oklch(0%_0_0/0.1)]">
        {/* Header */}
        <div className="flex items-center border-b border-white/[0.06] bg-zinc-900/60 px-4">
          <div className="flex gap-1.5 pr-4">
            <span className="size-2.5 rounded-full bg-[#ec6a5e]/20" />
            <span className="size-2.5 rounded-full bg-[#f4bf4f]/20" />
            <span className="size-2.5 rounded-full bg-[#61c554]/20" />
          </div>
          <nav className="flex" aria-label="Install method">
            {TERMINAL_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={cn(
                  "relative px-3 py-2.5 text-xs font-medium",
                  "transition-[color] duration-150 ease-smooth motion-reduce:transition-none",
                  "motion-safe:active:scale-[0.98] no-highlight",
                  activeTab === t.id
                    ? "text-zinc-200"
                    : "text-zinc-500 hover-only:hover:text-zinc-400",
                )}
              >
                {t.label}
                <span
                  className={cn(
                    "absolute inset-x-1.5 bottom-0 h-px bg-zinc-400 transition-opacity duration-150 ease-smooth motion-reduce:transition-none",
                    activeTab === t.id ? "opacity-100" : "opacity-0",
                  )}
                />
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(activeCode);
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

        {/* Body */}
        <div className="grid font-mono text-[13px] leading-relaxed [&>*]:col-start-1 [&>*]:row-start-1">
          {TERMINAL_TABS.map((t) => (
            <div
              key={t.id}
              className={cn(
                "space-y-0.5 px-5 py-4 transition-opacity duration-150 ease-smooth motion-reduce:transition-none",
                activeTab === t.id
                  ? "opacity-100"
                  : "pointer-events-none opacity-0",
              )}
            >
              {t.lines.map((line, i) => (
                <div key={i} className="flex items-baseline gap-3">
                  <span className="select-none text-emerald-500/50">$</span>
                  {line}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
