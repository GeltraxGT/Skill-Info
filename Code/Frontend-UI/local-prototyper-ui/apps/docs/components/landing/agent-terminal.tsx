"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  ORA spinner frames                                                 */
/* ------------------------------------------------------------------ */

const ORA_FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

/* ------------------------------------------------------------------ */
/*  Tab & phase definitions                                            */
/* ------------------------------------------------------------------ */

const TABS = ["Home", "Browse", "Add", "Health"] as const;
type Tab = (typeof TABS)[number];

const TAB_SEQUENCES: Record<Tab, string[]> = {
  Home: ["cmd", "render-1", "render-2", "done"],
  Browse: ["render-1", "render-2", "done"],
  Add: ["render-1", "render-2", "render-3", "done"],
  Health: ["render-1", "render-2", "done"],
};

const PHASE_DURATIONS: Record<Tab, Record<string, number>> = {
  Home: { cmd: 0, "render-1": 1500, "render-2": 2500, done: 3500 },
  Browse: { "render-1": 1800, "render-2": 2500, done: 3500 },
  Add: { "render-1": 1200, "render-2": 1400, "render-3": 2000, done: 3500 },
  Health: { "render-1": 1500, "render-2": 2000, done: 3500 },
};

const CMD_TEXT = "~ $ bunx @prototyperco/cli";
const TYPING_SPEED = 40; // ms per char
const TYPING_PAUSE = 300; // ms after typing before advancing
const TAB_CYCLE_DELAY = 2000; // ms to wait on "done" before cycling

/* ------------------------------------------------------------------ */
/*  ScreenProps – shared interface for screen sub-components           */
/* ------------------------------------------------------------------ */

export interface ScreenProps {
  /** Returns true if the given phase has already been reached or passed */
  past: (phase: string) => boolean;
  /** Current ORA spinner frame index */
  frame: number;
  /** Whether reduced motion is preferred */
  shouldReduceMotion: boolean;
  /** Typed command text (Home tab only) */
  typed: string;
  /** Whether the blinking cursor is currently visible */
  cursorOn: boolean;
}

/* ------------------------------------------------------------------ */
/*  Tiny animation helpers                                             */
/* ------------------------------------------------------------------ */

function FadeIn({
  show,
  reduceMotion,
  className,
  children,
}: {
  show: boolean;
  reduceMotion: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "transition-opacity duration-300 ease-smooth motion-reduce:transition-none",
        show ? "opacity-100" : "opacity-0",
        !show && "pointer-events-none",
        className,
      )}
    >
      {children}
    </div>
  );
}

function StaggerRow({
  children,
  delay,
  reduceMotion,
  className,
}: {
  children: React.ReactNode;
  delay: number;
  reduceMotion: boolean;
  className?: string;
}) {
  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }
  return (
    <div
      className={cn("animate-[fadeInRow_0.25s_ease-out_both]", className)}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  1. HomeContent                                                     */
/* ------------------------------------------------------------------ */

function HomeContent({
  past,
  shouldReduceMotion,
  typed,
  cursorOn,
}: ScreenProps) {
  return (
    <div className="flex flex-1 flex-col text-[12px]">
      {!past("render-1") && (
        <div className="py-8">
          <span className="select-none text-muted-foreground">~ $&nbsp;</span>
          {typed}
          {cursorOn && (
            <span className="ml-px inline-block h-[15px] w-[7px] align-middle bg-primary" />
          )}
        </div>
      )}

      {past("render-1") && (
        <FadeIn
          show={past("render-1")}
          reduceMotion={shouldReduceMotion}
          className="flex flex-col items-center gap-0.5 pt-4 pb-3"
        >
          <pre className="overflow-x-auto text-[4px] leading-[1.15] text-primary sm:text-[5px] md:text-[5.5px]">
            {`░▒▓███████▓▒░░▒▓███████▓▒░ ░▒▓██████▓▒░▒▓████████▓▒░▒▓██████▓▒░▒▓████████▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓███████▓▒░░▒▓████████▓▒░▒▓███████▓▒░
░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░ ░▒▓█▓▒░  ░▒▓█▓▒░░▒▓█▓▒░ ░▒▓█▓▒░   ░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░      ░▒▓█▓▒░░▒▓█▓▒░
░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░ ░▒▓█▓▒░  ░▒▓█▓▒░░▒▓█▓▒░ ░▒▓█▓▒░   ░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░      ░▒▓█▓▒░░▒▓█▓▒░
░▒▓███████▓▒░░▒▓███████▓▒░░▒▓█▓▒░░▒▓█▓▒░ ░▒▓█▓▒░  ░▒▓█▓▒░░▒▓█▓▒░ ░▒▓█▓▒░    ░▒▓██████▓▒░░▒▓███████▓▒░░▒▓██████▓▒░ ░▒▓███████▓▒░
░▒▓█▓▒░      ░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░ ░▒▓█▓▒░  ░▒▓█▓▒░░▒▓█▓▒░ ░▒▓█▓▒░      ░▒▓█▓▒░   ░▒▓█▓▒░      ░▒▓█▓▒░      ░▒▓█▓▒░░▒▓█▓▒░
░▒▓█▓▒░      ░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░ ░▒▓█▓▒░  ░▒▓█▓▒░░▒▓█▓▒░ ░▒▓█▓▒░      ░▒▓█▓▒░   ░▒▓█▓▒░      ░▒▓█▓▒░      ░▒▓█▓▒░░▒▓█▓▒░
░▒▓█▓▒░      ░▒▓█▓▒░░▒▓█▓▒░░▒▓██████▓▒░  ░▒▓█▓▒░   ░▒▓██████▓▒░  ░▒▓█▓▒░      ░▒▓█▓▒░   ░▒▓█▓▒░      ░▒▓████████▓▒░▒▓█▓▒░░▒▓█▓▒░`}
          </pre>
          <div className="text-[10px] text-muted-foreground">v0.5.0</div>
          <div className="mt-1 text-[10px] text-muted-foreground">
            Design-first React components. Terminal-first workflow.
          </div>
        </FadeIn>
      )}

      {past("render-2") && (
        <FadeIn
          show={past("render-2")}
          reduceMotion={shouldReduceMotion}
          className="mt-4 flex flex-col gap-1.5 px-4"
        >
          <div className="mb-1 text-[10px] uppercase tracking-wide text-muted-foreground">
            Quick start:
          </div>
          {[
            { key: "b", label: "Browse components", desc: "56 components" },
            { key: "h", label: "Health check", desc: "18+ diagnostics" },
            { key: "t", label: "Theme builder", desc: "OKLCH color system" },
            { key: "c", label: "Compose", desc: "AI-powered UI" },
          ].map((item) => (
            <div
              key={item.key}
              className="flex items-baseline gap-2 text-[11px]"
            >
              <span className="rounded border border-border/40 px-1 text-[10px] text-primary">
                {item.key}
              </span>
              <span className="text-foreground">{item.label}</span>
              <span className="text-muted-foreground">— {item.desc}</span>
            </div>
          ))}
          <div className="mt-3 text-[10px] text-muted-foreground">
            56 components available
          </div>
        </FadeIn>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  2. BrowseContent                                                   */
/* ------------------------------------------------------------------ */

const BROWSE_CATEGORIES = [
  {
    name: "FORMS",
    items: [
      { name: "button", installed: true, highlight: true },
      { name: "checkbox", installed: true, highlight: false },
      { name: "input", installed: true, highlight: false },
      { name: "number-field", installed: false, highlight: false },
      { name: "select", installed: true, highlight: false },
      { name: "slider", installed: true, highlight: false },
    ],
  },
  {
    name: "OVERLAYS",
    items: [
      { name: "dialog", installed: false, highlight: false },
      { name: "drawer", installed: false, highlight: false },
      { name: "popover", installed: true, highlight: false },
      { name: "tooltip", installed: true, highlight: false },
    ],
  },
];

const BUTTON_VARIANTS = [
  "default",
  "outline",
  "secondary",
  "ghost",
  "link",
  "destructive",
];
const BUTTON_SIZES = ["xs", "sm", "default", "lg", "icon"];

function BrowseContent({ past, shouldReduceMotion }: ScreenProps) {
  return (
    <div className="flex flex-1 text-[11px]">
      {past("render-1") && (
        <FadeIn
          show={past("render-1")}
          reduceMotion={shouldReduceMotion}
          className="flex w-[38%] shrink-0 flex-col border-r border-border/20 pr-2"
        >
          <div className="mb-2 rounded border border-border/40 px-2 py-1 text-[10px] text-muted-foreground/50">
            / Search components...
          </div>
          <div className="flex flex-col gap-2">
            {BROWSE_CATEGORIES.map((cat) => (
              <div key={cat.name}>
                <div className="mb-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">
                  {cat.name}
                </div>
                <div className="flex flex-col">
                  {cat.items.map((item) => (
                    <div
                      key={item.name}
                      className={cn(
                        "flex items-center gap-1.5 rounded px-1.5 py-px",
                        item.highlight && "bg-primary/10",
                      )}
                    >
                      <span
                        className={cn(
                          "text-[10px]",
                          item.installed
                            ? "text-success"
                            : "text-muted-foreground/50",
                        )}
                      >
                        {item.installed ? "✓" : "○"}
                      </span>
                      <span
                        className={cn(
                          item.highlight
                            ? "text-foreground"
                            : "text-foreground/80",
                        )}
                      >
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-auto pt-2 text-[10px] text-muted-foreground">
            56 components
          </div>
        </FadeIn>
      )}

      {past("render-1") && (
        <FadeIn
          show={past("render-2")}
          reduceMotion={shouldReduceMotion}
          className="flex flex-1 flex-col pl-3"
        >
          <div className="rounded-lg border border-border/40 p-3">
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-medium text-foreground">
                Button
              </span>
              <span className="text-[10px] text-success">Installed</span>
            </div>
            <div className="mt-1 text-[10px] text-muted-foreground">
              Clickable control for actions and form submissions.
            </div>
            <div className="mt-2 flex gap-3 border-b border-border/30 pb-1 text-[10px]">
              <span className="text-primary">Overview</span>
              <span className="text-muted-foreground">Props</span>
              <span className="text-muted-foreground">Code</span>
              <span className="text-muted-foreground">Docs</span>
            </div>
            <div className="mt-2 flex flex-col gap-2 text-[10px]">
              <div>
                <div className="mb-0.5 text-muted-foreground">Variants</div>
                <div className="flex flex-wrap gap-1">
                  {BUTTON_VARIANTS.map((v) => (
                    <span
                      key={v}
                      className="rounded border border-border/30 px-1.5 py-px text-foreground/80"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="mb-0.5 text-muted-foreground">Size</div>
                <div className="flex flex-wrap gap-1">
                  {BUTTON_SIZES.map((s) => (
                    <span
                      key={s}
                      className="rounded border border-border/30 px-1.5 py-px text-foreground/80"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="mb-0.5 text-muted-foreground">Import</div>
                <div className="rounded bg-surface-secondary px-2 py-1 font-mono text-[10px] text-foreground/80">
                  {`import { Button } from "@/components/ui/button"`}
                </div>
              </div>
            </div>
          </div>
          <div className="mt-auto pt-2 text-[10px] text-muted-foreground">
            i Install&nbsp;&nbsp;d Docs&nbsp;&nbsp;Tab Switch&nbsp;&nbsp;Esc
            Back
          </div>
        </FadeIn>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  3. AddContent                                                      */
/* ------------------------------------------------------------------ */

const ADD_ITEMS = [
  { name: "button", status: "installed" as const, delay: 0 },
  { name: "dialog", status: "selecting" as const, delay: 300 },
  { name: "menu", status: "selecting" as const, delay: 600 },
  { name: "tabs", status: "selecting" as const, delay: 900 },
];

function AddContent({ past, frame, shouldReduceMotion }: ScreenProps) {
  return (
    <div className="flex flex-1 flex-col text-[11px]">
      {past("render-1") && !past("render-2") && (
        <FadeIn show={past("render-1")} reduceMotion={shouldReduceMotion}>
          <div className="mb-2 text-[12px] font-medium text-foreground">
            Select components to add
          </div>
          <div className="mb-3 text-[10px] text-muted-foreground">
            59 available · 12 installed · 3 selected
          </div>
          <div className="flex flex-col gap-0.5">
            {ADD_ITEMS.map((item) => (
              <div key={item.name} className="flex items-center gap-2 py-px">
                {item.status === "installed" || shouldReduceMotion ? (
                  <span className="text-[10px] text-success">✓</span>
                ) : (
                  <span
                    className="inline-block text-[10px] animate-[selectCheck_0.3s_ease-out_both]"
                    style={{ animationDelay: `${item.delay}ms` }}
                  >
                    <span className="text-success">✓</span>
                  </span>
                )}
                <span className="text-foreground">{item.name}</span>
                <span className="text-[10px] text-muted-foreground">
                  —{" "}
                  {item.status === "installed"
                    ? "already installed"
                    : "selected"}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>
      )}

      {past("render-2") && !past("render-3") && (
        <div className="flex flex-1 items-start pt-4 text-muted-foreground">
          <span>{ORA_FRAMES[frame]}</span>
          <span className="ml-2">Installing 3 components...</span>
        </div>
      )}

      {past("render-3") && (
        <FadeIn show={past("render-3")} reduceMotion={shouldReduceMotion}>
          <div className="relative rounded-lg border border-border/40 px-3 py-2">
            <span className="absolute -top-2.5 left-3 bg-surface px-1.5 text-[10px] tracking-wide text-muted-foreground">
              Installed 3 components
            </span>
            <div className="mt-1 space-y-0.5 text-[11px]">
              <div className="grid grid-cols-[1fr_auto_auto] gap-x-4">
                <span className="text-[10px] uppercase tracking-wide text-muted-foreground">
                  Component
                </span>
                <span className="text-[10px] uppercase tracking-wide text-muted-foreground">
                  Deps
                </span>
                <span className="text-[10px] uppercase tracking-wide text-muted-foreground">
                  Size
                </span>
              </div>
              {[
                { name: "dialog", deps: "2", size: "11.1 kB" },
                { name: "menu", deps: "2", size: "8.3 kB" },
                { name: "tabs", deps: "1", size: "3.9 kB" },
              ].map((row) => (
                <div
                  key={row.name}
                  className="grid grid-cols-[1fr_auto_auto] gap-x-4"
                >
                  <span className="text-foreground">{row.name}</span>
                  <span className="text-muted-foreground">{row.deps}</span>
                  <span className="text-muted-foreground">{row.size}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3 text-[11px] text-success">
            ✓ 3 components installed · 15 installed total
          </div>
        </FadeIn>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  4. HealthContent                                                   */
/* ------------------------------------------------------------------ */

interface Check {
  icon: "pass" | "warn";
  label: string;
  detail: string;
}

const ENV_CHECKS: Check[] = [
  { icon: "pass", label: "Node.js", detail: "v22.x detected" },
  { icon: "pass", label: "Bun", detail: "v1.1+ detected" },
  { icon: "pass", label: "Package manager", detail: "pnpm" },
];

const CONFIG_CHECKS: Check[] = [
  { icon: "pass", label: "Tailwind CSS", detail: "v4 configured" },
  { icon: "pass", label: "Design tokens", detail: "prototyper-tokens.css" },
  { icon: "warn", label: "MCP server", detail: "not configured" },
];

const COMPONENT_CHECKS: Check[] = [
  { icon: "pass", label: "Registry", detail: "56 components indexed" },
  { icon: "pass", label: "Dependencies", detail: "all resolved" },
];

function CheckPanel({
  title,
  checks,
  baseDelay,
  reduceMotion,
}: {
  title: string;
  checks: Check[];
  baseDelay: number;
  reduceMotion: boolean;
}) {
  return (
    <div className="rounded border border-border/40 px-2 py-1.5">
      <div className="mb-1 text-[10px] uppercase tracking-wide text-muted-foreground">
        {title}
      </div>
      <div className="flex flex-col">
        {checks.map((check, i) => (
          <StaggerRow
            key={check.label}
            delay={baseDelay + i * 100}
            reduceMotion={reduceMotion}
            className="flex items-center gap-2 py-px text-[11px]"
          >
            <span
              className={cn(
                "text-[10px]",
                check.icon === "pass" ? "text-success" : "text-warning",
              )}
            >
              {check.icon === "pass" ? "✓" : "⚠"}
            </span>
            <span className="text-foreground">{check.label}</span>
            <span className="text-muted-foreground">— {check.detail}</span>
          </StaggerRow>
        ))}
      </div>
    </div>
  );
}

function HealthContent({ past, shouldReduceMotion }: ScreenProps) {
  return (
    <div className="flex flex-1 flex-col text-[11px]">
      {past("render-1") && (
        <FadeIn show={past("render-1")} reduceMotion={shouldReduceMotion}>
          <div className="mb-2 text-[12px] font-medium text-foreground">
            Health Check
          </div>
          <div className="flex flex-col gap-2">
            <CheckPanel
              title="Environment"
              checks={ENV_CHECKS}
              baseDelay={0}
              reduceMotion={shouldReduceMotion}
            />
            <CheckPanel
              title="Configuration"
              checks={CONFIG_CHECKS}
              baseDelay={300}
              reduceMotion={shouldReduceMotion}
            />
          </div>
        </FadeIn>
      )}

      {past("render-2") && (
        <FadeIn
          show={past("render-2")}
          reduceMotion={shouldReduceMotion}
          className="mt-2"
        >
          <CheckPanel
            title="Components"
            checks={COMPONENT_CHECKS}
            baseDelay={0}
            reduceMotion={shouldReduceMotion}
          />
          <div className="mt-3 flex gap-2 text-[11px]">
            <span className="text-success">18 pass</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-warning">1 warn</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-muted-foreground">0 fail</span>
          </div>
          <div className="mt-2 text-[10px] text-muted-foreground">
            f Fix all&nbsp;&nbsp;r Re-run&nbsp;&nbsp;Esc Back
          </div>
        </FadeIn>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

export default function AgentTerminal() {
  const shouldReduceMotion = useReducedMotion() ?? false;

  const [activeTab, setActiveTab] = useState<Tab>("Home");
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [frame, setFrame] = useState(0);
  const [cursorOn, setCursorOn] = useState(true);

  const typingRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const termRef = useRef<HTMLDivElement>(null);

  /* ---- Derived state ---- */
  const sequence = TAB_SEQUENCES[activeTab];
  const currentPhase = sequence[phaseIndex] ?? "done";
  const durations = PHASE_DURATIONS[activeTab];

  /** Returns true if the named phase has been reached or passed */
  const past = useCallback(
    (phase: string) => {
      const idx = sequence.indexOf(phase);
      if (idx === -1) return false;
      return phaseIndex >= idx;
    },
    [sequence, phaseIndex],
  );

  /* ---- Reset on tab change ---- */
  useEffect(() => {
    setPhaseIndex(0);
    setTyped("");
    setFrame(0);
    // Clean up any lingering typing interval
    if (typingRef.current) {
      clearInterval(typingRef.current);
      typingRef.current = null;
    }
  }, [activeTab]);

  /* ---- Blinking cursor ---- */
  useEffect(() => {
    if (shouldReduceMotion) {
      setCursorOn(true);
      return;
    }
    const id = setInterval(() => setCursorOn((v) => !v), 530);
    return () => clearInterval(id);
  }, [shouldReduceMotion]);

  /* ---- ORA spinner (runs during Add tab render phases) ---- */
  useEffect(() => {
    // Only spin for the Add tab's render phases
    if (activeTab !== "Add") return;
    if (!currentPhase.startsWith("render-")) return;
    if (shouldReduceMotion) return;

    const id = setInterval(
      () => setFrame((f) => (f + 1) % ORA_FRAMES.length),
      80,
    );
    return () => clearInterval(id);
  }, [activeTab, currentPhase, shouldReduceMotion]);

  /* ---- Phase state machine ---- */
  useEffect(() => {
    // "cmd" phase: type the command, then advance after pause
    if (currentPhase === "cmd" && activeTab === "Home") {
      if (shouldReduceMotion) {
        setTyped(CMD_TEXT);
        const t = setTimeout(() => setPhaseIndex((i) => i + 1), 100);
        return () => clearTimeout(t);
      }

      let charIndex = 0;
      const id = setInterval(() => {
        if (charIndex <= CMD_TEXT.length) {
          setTyped(CMD_TEXT.slice(0, charIndex));
          charIndex++;
        } else {
          clearInterval(id);
          typingRef.current = null;
          setTimeout(() => setPhaseIndex((i) => i + 1), TYPING_PAUSE);
        }
      }, TYPING_SPEED);

      typingRef.current = id;
      return () => {
        clearInterval(id);
        typingRef.current = null;
      };
    }

    // "done" phase: auto-cycle to next tab
    if (currentPhase === "done") {
      const t = setTimeout(() => {
        const currentIdx = TABS.indexOf(activeTab);
        const nextTab = TABS[(currentIdx + 1) % TABS.length];
        setActiveTab(nextTab);
      }, TAB_CYCLE_DELAY);
      return () => clearTimeout(t);
    }

    // All other phases: advance after their configured duration
    const duration = durations[currentPhase];
    if (duration == null) return;

    if (shouldReduceMotion) {
      const t = setTimeout(() => setPhaseIndex((i) => i + 1), 100);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => setPhaseIndex((i) => i + 1), duration);
    return () => clearTimeout(t);
  }, [activeTab, phaseIndex, currentPhase, durations, shouldReduceMotion]);

  /* ---- Auto-scroll terminal body ---- */
  useEffect(() => {
    const el = termRef.current;
    if (!el) return;
    const raf = requestAnimationFrame(() => {
      el.scrollTo({
        top: el.scrollHeight,
        behavior: shouldReduceMotion ? "instant" : "smooth",
      });
    });
    return () => cancelAnimationFrame(raf);
  }, [phaseIndex, typed, frame, shouldReduceMotion]);

  /* ---- Build screen props ---- */
  const screenProps: ScreenProps = {
    past,
    frame,
    shouldReduceMotion,
    typed,
    cursorOn,
  };

  /* ---- Determine whether to show TUI chrome ---- */
  // Home tab: show TUI chrome after the "cmd" phase completes
  // Other tabs: show TUI chrome immediately
  const showTuiChrome =
    activeTab === "Home" ? phaseIndex > sequence.indexOf("cmd") : true;

  /* ---- Render active screen ---- */
  const renderScreen = () => {
    switch (activeTab) {
      case "Home":
        return <HomeContent {...screenProps} />;
      case "Browse":
        return <BrowseContent {...screenProps} />;
      case "Add":
        return <AddContent {...screenProps} />;
      case "Health":
        return <HealthContent {...screenProps} />;
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl font-mono">
      <div className="overflow-hidden rounded-xl border border-border shadow-surface">
        {/* ---- Window chrome ---- */}
        <div className="flex h-7 select-none items-center border-b border-border/50 bg-surface-secondary px-3">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ec6a5e]/20" />
            <span className="size-2.5 rounded-full bg-[#f4bf4f]/20" />
            <span className="size-2.5 rounded-full bg-[#61c554]/20" />
          </div>
          <span className="-ml-10 flex-1 text-center text-[10px] tracking-wide text-muted-foreground">
            prototyper — zsh
          </span>
        </div>

        {/* ---- Tab bar ---- */}
        <div className="flex bg-surface-tertiary/40">
          {TABS.map((tab, i) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={cn(
                "relative flex-1 border-b px-4 py-1.5 text-[11px] tracking-wide",
                "transition-[color] duration-150 ease-smooth motion-reduce:transition-none",
                "no-highlight",
                tab === activeTab
                  ? "border-b-transparent bg-surface text-foreground"
                  : "border-b-border text-muted-foreground hover-only:hover:text-foreground",
                i > 0 && "border-l border-l-border/50",
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* ---- Terminal body ---- */}
        <div
          ref={termRef}
          className="flex h-[360px] flex-col overflow-y-auto scroll-smooth bg-surface p-5 font-mono text-[13px] leading-[1.7] text-foreground md:h-[440px]"
        >
          {/* Typing line for Home tab (before TUI chrome appears) */}
          {activeTab === "Home" && !showTuiChrome && (
            <div>
              <span className="select-none text-muted-foreground">
                ~ $&nbsp;
              </span>
              {typed}
              <span
                className={cn(
                  "ml-px inline-block h-[15px] w-[7px] align-middle bg-primary",
                  cursorOn || shouldReduceMotion ? "opacity-100" : "opacity-0",
                )}
              />
            </div>
          )}

          {/* TUI chrome: header */}
          {showTuiChrome && (
            <div className="flex items-center justify-between border-b border-border/20 pb-1.5 mb-2 text-[10px]">
              <span className="text-primary font-medium">◆ Prototyper UI</span>
              <span className="text-muted-foreground">v0.5.0</span>
            </div>
          )}

          {/* Active screen content */}
          {showTuiChrome && renderScreen()}

          {/* TUI chrome: footer */}
          {showTuiChrome && (
            <div className="mt-auto pt-2 border-t border-border/20 flex gap-3 text-[10px] text-muted-foreground">
              <span className={activeTab === "Home" ? "text-foreground" : ""}>
                1 Home
              </span>
              <span className={activeTab === "Browse" ? "text-foreground" : ""}>
                2 Browse
              </span>
              <span className={activeTab === "Add" ? "text-foreground" : ""}>
                3 Add
              </span>
              <span className={activeTab === "Health" ? "text-foreground" : ""}>
                4 Health
              </span>
              <span className="ml-auto">q Quit</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
