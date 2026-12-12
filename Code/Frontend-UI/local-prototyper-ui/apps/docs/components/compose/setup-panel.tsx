"use client";

import { useState, useMemo, useCallback, useRef } from "react";
import type { Spec } from "@prototyperco/compose/core";
import { ScrollArea } from "@/registry/ui/scroll-area";
import { Button } from "@/registry/ui/button";
import { highlightJSON } from "./highlight-json";
import { Check, Clipboard } from "lucide-react";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface SetupPanelProps {
  /** The current spec from the playground editor, serialized into the static render tab. */
  currentSpec: Spec | null;
}

type SetupTab = "route" | "page" | "static";

// ---------------------------------------------------------------------------
// Code templates
// ---------------------------------------------------------------------------

const ROUTE_CODE = `import { createComposeHandler } from "@prototyperco/compose/server"

export const POST = createComposeHandler({
  provider: "anthropic",
})`;

const PAGE_CODE = `"use client"

import { Compose } from "@prototyperco/compose/react"

export default function ComposePage() {
  return (
    <div className="mx-auto max-w-4xl p-8">
      <h1 className="mb-4 text-2xl font-bold">Compose</h1>
      <p className="mb-8 text-muted-foreground">
        Describe a UI and watch it appear in real-time.
      </p>
      <Compose endpoint="/api/compose" />
    </div>
  )
}`;

// ---------------------------------------------------------------------------
// Syntax highlighting for TypeScript/TSX (lightweight, regex-based)
// ---------------------------------------------------------------------------

function highlightTS(code: string): React.ReactNode[] {
  const lines = code.split("\n");
  const result: React.ReactNode[] = [];

  const tokenPattern =
    /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(`(?:[^`\\]|\\.)*`)|(\b(?:import|export|from|const|let|return|function|default|type)\b)|(<\/?)([A-Z][A-Za-z0-9]*|[a-z][a-z0-9]*(?:-[a-z0-9]+)*)|(\/>)|([{}()[\]])|(-?\b\d+(?:\.\d+)?\b)|([A-Za-z_$][A-Za-z0-9_$]*)(\s*[=:](?!=))?|([,;.])|(\s+)/gm;

  for (let i = 0; i < lines.length; i++) {
    if (i > 0) result.push("\n");
    const line = lines[i];
    if (line.trim() === "") continue;

    let lastIndex = 0;
    let match: RegExpExecArray | null;
    tokenPattern.lastIndex = 0;

    while ((match = tokenPattern.exec(line)) !== null) {
      if (match.index > lastIndex) {
        result.push(
          <span key={`${i}-gap-${lastIndex}`}>
            {line.slice(lastIndex, match.index)}
          </span>,
        );
      }

      const [
        fullMatch,
        comment,
        str,
        tmpl,
        keyword,
        tagPrefix,
        tagName,
        selfClose,
        brace,
        num,
        ident,
        assign,
        punct,
        ws,
      ] = match;

      if (comment !== undefined) {
        result.push(
          <span
            key={`${i}-cmt-${match.index}`}
            className="text-muted-foreground/50 italic"
          >
            {fullMatch}
          </span>,
        );
      } else if (str !== undefined) {
        result.push(
          <span key={`${i}-str-${match.index}`} className="text-syntax-string">
            {str}
          </span>,
        );
      } else if (tmpl !== undefined) {
        result.push(
          <span key={`${i}-tmpl-${match.index}`} className="text-syntax-string">
            {tmpl}
          </span>,
        );
      } else if (keyword !== undefined) {
        result.push(
          <span key={`${i}-kw-${match.index}`} className="text-syntax-keyword">
            {keyword}
          </span>,
        );
      } else if (tagPrefix !== undefined && tagName !== undefined) {
        const isComponent = /^[A-Z]/.test(tagName);
        result.push(
          <span
            key={`${i}-tp-${match.index}`}
            className="text-muted-foreground/50"
          >
            {tagPrefix}
          </span>,
          <span
            key={`${i}-tag-${match.index}`}
            className={
              isComponent ? "text-syntax-component" : "text-syntax-tag"
            }
          >
            {tagName}
          </span>,
        );
      } else if (selfClose !== undefined) {
        result.push(
          <span
            key={`${i}-sc-${match.index}`}
            className="text-muted-foreground/50"
          >
            {selfClose}
          </span>,
        );
      } else if (brace !== undefined) {
        result.push(
          <span
            key={`${i}-br-${match.index}`}
            className="text-muted-foreground/50"
          >
            {brace}
          </span>,
        );
      } else if (num !== undefined) {
        result.push(
          <span key={`${i}-num-${match.index}`} className="text-syntax-number">
            {num}
          </span>,
        );
      } else if (ident !== undefined) {
        if (assign !== undefined) {
          result.push(
            <span
              key={`${i}-prop-${match.index}`}
              className="text-syntax-component/70"
            >
              {ident}
            </span>,
            <span
              key={`${i}-eq-${match.index}`}
              className="text-muted-foreground/40"
            >
              {assign}
            </span>,
          );
        } else {
          result.push(
            <span key={`${i}-id-${match.index}`} className="text-foreground/90">
              {ident}
            </span>,
          );
        }
      } else if (punct !== undefined) {
        result.push(
          <span
            key={`${i}-pn-${match.index}`}
            className="text-muted-foreground/40"
          >
            {punct}
          </span>,
        );
      } else if (ws !== undefined) {
        result.push(<span key={`${i}-ws-${match.index}`}>{ws}</span>);
      }

      lastIndex = match.index + fullMatch.length;
    }

    if (lastIndex < line.length) {
      result.push(
        <span key={`${i}-rest-${lastIndex}`}>{line.slice(lastIndex)}</span>,
      );
    }
  }

  return result;
}

// ---------------------------------------------------------------------------
// CopyButton
// ---------------------------------------------------------------------------

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleCopy = useCallback(() => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopied(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  }, [text]);

  return (
    <Button variant="ghost" size="xs" className="gap-1" onClick={handleCopy}>
      {copied ? (
        <>
          <Check className="size-3" />
          <span className="text-[11px]">Copied!</span>
        </>
      ) : (
        <>
          <Clipboard className="size-3" />
          <span className="text-[11px]">Copy</span>
        </>
      )}
    </Button>
  );
}

// ---------------------------------------------------------------------------
// SetupPanel
// ---------------------------------------------------------------------------

/**
 * A tabbed panel showing copy-pasteable setup code for compose.
 * Three tabs: Server Route, Page Component, and Static Render (current spec).
 *
 * @param props - Component props including the current playground spec.
 * @returns A React element rendering the setup panel.
 *
 * @example
 * ```tsx
 * <SetupPanel currentSpec={spec} />
 * ```
 */
export function SetupPanel({ currentSpec }: SetupPanelProps) {
  const [activeTab, setActiveTab] = useState<SetupTab>("route");

  const staticCode = useMemo(() => {
    if (!currentSpec) return "// No spec loaded in the playground";
    return JSON.stringify(currentSpec, null, 2);
  }, [currentSpec]);

  const tabs: Array<{ id: SetupTab; label: string }> = [
    { id: "route", label: "Server Route" },
    { id: "page", label: "Page Component" },
    { id: "static", label: "Static Render" },
  ];

  const codeMap: Record<SetupTab, string> = {
    route: ROUTE_CODE,
    page: PAGE_CODE,
    static: staticCode,
  };

  const currentCode = codeMap[activeTab];

  const highlighted = useMemo(() => {
    if (activeTab === "static") {
      return highlightJSON(currentCode);
    }
    return highlightTS(currentCode);
  }, [activeTab, currentCode]);

  const lineCount = useMemo(
    () => currentCode.split("\n").length,
    [currentCode],
  );

  return (
    <div data-slot="setup-panel" className="flex h-full flex-col">
      {/* Tab bar + copy button */}
      <div
        data-slot="setup-panel-tabs"
        className="flex items-center gap-0.5 border-b border-border px-3 py-1.5"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors motion-reduce:transition-none",
              activeTab === tab.id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {tab.label}
          </button>
        ))}
        <div className="flex-1" />
        <CopyButton text={currentCode} />
      </div>

      {/* Code block */}
      <ScrollArea data-slot="setup-panel-code" className="flex-1">
        <pre className="flex p-0 font-mono text-xs leading-relaxed">
          {/* Line numbers gutter */}
          <div
            className="sticky left-0 shrink-0 select-none border-r border-border bg-surface-secondary px-2 py-4 text-right text-muted-foreground/30"
            aria-hidden
          >
            {Array.from({ length: lineCount }, (_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          {/* Code content */}
          <code className="flex-1 p-4">{highlighted}</code>
        </pre>
      </ScrollArea>
    </div>
  );
}
