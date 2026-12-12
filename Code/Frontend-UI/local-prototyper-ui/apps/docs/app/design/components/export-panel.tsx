"use client";

import {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useDeferredValue,
  type ReactNode,
} from "react";
import { Button } from "@/registry/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/registry/ui/tabs";
import { Separator } from "@/registry/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/ui/tooltip";
import { Check, Copy, Download, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "@/registry/ui/toast";
import { generateThemeCSS } from "@prototyperco/bridge-client";
import type { ThemeState } from "@/app/themes/hooks/use-theme-state";

// ---------------------------------------------------------------------------
// Syntax highlighting (lightweight regex-based)
// ---------------------------------------------------------------------------

function highlightTSX(code: string): ReactNode[] {
  const lines = code.split("\n");
  const result: ReactNode[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (i > 0) result.push("\n");
    const line = lines[i];
    if (line.trim() === "") continue;

    if (/^\s*import\s/.test(line)) {
      const m = line.match(
        /^(\s*)(import)(\s+\{?\s*)(.*?)(\s*\}?\s*from\s+)(".*?")(;?)$/,
      );
      if (m) {
        result.push(
          <span key={`i-kw-${i}`}>{m[1]}</span>,
          <span key={`i-imp-${i}`} className="text-purple-400">
            {m[2]}
          </span>,
          <span key={`i-sp1-${i}`}>{m[3]}</span>,
          <span key={`i-names-${i}`} className="text-sky-400">
            {m[4]}
          </span>,
          <span key={`i-from-${i}`}>{m[5]}</span>,
          <span key={`i-path-${i}`} className="text-emerald-400/90">
            {m[6]}
          </span>,
          <span key={`i-semi-${i}`} className="text-muted-foreground/50">
            {m[7]}
          </span>,
        );
        continue;
      }
    }
    if (/^\s*"use client"/.test(line)) {
      result.push(
        <span key={`uc-${i}`} className="text-emerald-400/90">
          {line}
        </span>,
      );
      continue;
    }
    if (/^\s*export\s+function\s/.test(line)) {
      const m = line.match(/^(\s*)(export)(\s+)(function)(\s+)(\w+)(.*)$/);
      if (m) {
        result.push(
          <span key={`ef-sp-${i}`}>{m[1]}</span>,
          <span key={`ef-exp-${i}`} className="text-purple-400">
            {m[2]}
          </span>,
          <span key={`ef-s1-${i}`}>{m[3]}</span>,
          <span key={`ef-fn-${i}`} className="text-purple-400">
            {m[4]}
          </span>,
          <span key={`ef-s2-${i}`}>{m[5]}</span>,
          <span key={`ef-name-${i}`} className="text-sky-400">
            {m[6]}
          </span>,
          <span key={`ef-rest-${i}`}>{m[7]}</span>,
        );
        continue;
      }
    }
    if (/<\/?[A-Za-z]/.test(line)) {
      const parts: ReactNode[] = [];
      const rest = line;
      let idx = 0;
      const tagRe = /<(\/?)([A-Za-z][\w.]*)/g;
      let lastEnd = 0;
      let match;
      while ((match = tagRe.exec(rest)) !== null) {
        if (match.index > lastEnd) {
          parts.push(
            <span key={`jt-pre-${i}-${idx}`}>
              {rest.slice(lastEnd, match.index)}
            </span>,
          );
        }
        parts.push(
          <span key={`jt-br-${i}-${idx}`} className="text-muted-foreground/50">
            {"<"}
            {match[1]}
          </span>,
          <span key={`jt-tag-${i}-${idx}`} className="text-sky-400">
            {match[2]}
          </span>,
        );
        lastEnd = match.index + match[0].length;
        idx++;
      }
      if (lastEnd < rest.length) {
        parts.push(<span key={`jt-end-${i}`}>{rest.slice(lastEnd)}</span>);
      }
      result.push(...parts);
      continue;
    }
    result.push(<span key={`plain-${i}`}>{line}</span>);
  }
  return result;
}

function highlightCSS(code: string): ReactNode[] {
  const lines = code.split("\n");
  const result: ReactNode[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (i > 0) result.push("\n");
    const line = lines[i];
    if (line.trim() === "") continue;
    if (/^\s*(\/\*|\*\/|\*)/.test(line)) {
      result.push(
        <span key={`comment-${i}`} className="text-muted-foreground/60 italic">
          {line}
        </span>,
      );
      continue;
    }
    if (/\{\s*$/.test(line)) {
      const braceIdx = line.lastIndexOf("{");
      result.push(
        <span key={`sel-${i}`} className="text-purple-400">
          {line.slice(0, braceIdx)}
        </span>,
        <span key={`brace-${i}`} className="text-muted-foreground/50">
          {line.slice(braceIdx)}
        </span>,
      );
      continue;
    }
    if (/^\s*\}\s*$/.test(line)) {
      result.push(
        <span key={`close-${i}`} className="text-muted-foreground/50">
          {line}
        </span>,
      );
      continue;
    }
    const propMatch = line.match(/^(\s*)(--[\w-]+)(:)(\s*)(.*?)(;?\s*)$/);
    if (propMatch) {
      const [, indent, prop, colon, space, value, semi] = propMatch;
      result.push(
        <span key={`indent-${i}`}>{indent}</span>,
        <span key={`prop-${i}`} className="text-sky-400">
          {prop}
        </span>,
        <span key={`colon-${i}`} className="text-muted-foreground/50">
          {colon}
        </span>,
        <span key={`space-${i}`}>{space}</span>,
        <span key={`val-${i}`} className="text-emerald-400/90">
          {value}
        </span>,
        <span key={`semi-${i}`} className="text-muted-foreground/50">
          {semi}
        </span>,
      );
      continue;
    }
    result.push(<span key={`plain-${i}`}>{line}</span>);
  }
  return result;
}

function highlightJSON(code: string): ReactNode[] {
  const lines = code.split("\n");
  const result: ReactNode[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (i > 0) result.push("\n");
    const line = lines[i];
    if (line.trim() === "") continue;
    const keyMatch = line.match(/^(\s*)("[\w-]+")(:\s*)(.*)$/);
    if (keyMatch) {
      const [, indent, key, sep, value] = keyMatch;
      result.push(
        <span key={`indent-${i}`}>{indent}</span>,
        <span key={`key-${i}`} className="text-sky-400">
          {key}
        </span>,
        <span key={`sep-${i}`} className="text-muted-foreground/50">
          {sep}
        </span>,
        <span key={`val-${i}`} className="text-emerald-400/90">
          {value}
        </span>,
      );
      continue;
    }
    if (/^\s*[\[\]{}],?\s*$/.test(line)) {
      result.push(
        <span key={`br-${i}`} className="text-muted-foreground/50">
          {line}
        </span>,
      );
      continue;
    }
    result.push(<span key={`plain-${i}`}>{line}</span>);
  }
  return result;
}

// ---------------------------------------------------------------------------
// Unified ExportPanel — React, Theme CSS, Spec
// ---------------------------------------------------------------------------

interface ExportPanelProps {
  open: boolean;
  onClose: () => void;
  bridgeUrl: string;
  sessionId: string | null;
  themeState: ThemeState;
}

export function ExportPanel({
  open,
  onClose,
  bridgeUrl,
  sessionId,
  themeState,
}: ExportPanelProps) {
  const [activeTab, setActiveTab] = useState("react");
  const [remoteCode, setRemoteCode] = useState("");
  const [loading, setLoading] = useState(false);

  // ── Theme CSS (client-side, from theme state) ────────────────────────────
  const deferredState = useDeferredValue(themeState);
  const themeCSS = useMemo(() => {
    const radiusPxById: Record<ThemeState["radius"], number> = {
      none: 0,
      "extra-small": 2,
      small: 4,
      medium: 8,
      large: 12,
      "extra-large": 16,
    };

    return generateThemeCSS({
      hue: deferredState.hue,
      chroma: deferredState.chroma,
      lightness: deferredState.lightness,
      grayChroma: deferredState.grayChroma,
      radius: radiusPxById[deferredState.radius] ?? 8,
      font: deferredState.font,
    });
  }, [
    deferredState.hue,
    deferredState.chroma,
    deferredState.lightness,
    deferredState.grayChroma,
    deferredState.radius,
    deferredState.font,
  ]);

  // ── Remote code (React / Spec from bridge API) ───────────────────────────
  useEffect(() => {
    if (!open) return;
    if (activeTab === "css") return;
    if (!sessionId) {
      setRemoteCode("");
      return;
    }
    setLoading(true);
    setRemoteCode("");
    const format = activeTab === "react" ? "react" : "json";
    fetch(`${bridgeUrl}/api/sessions/${sessionId}/export?format=${format}`)
      .then((r) => r.json())
      .then((data) => {
        setRemoteCode(data.code || "");
        setLoading(false);
      })
      .catch(() => {
        setRemoteCode("// Error fetching export");
        setLoading(false);
      });
  }, [open, activeTab, sessionId, bridgeUrl]);

  const code = activeTab === "css" ? themeCSS : remoteCode;
  const isLoading = activeTab === "css" ? false : loading;

  const highlighted = useMemo(() => {
    if (!code) return null;
    if (activeTab === "react") return highlightTSX(code);
    if (activeTab === "css") return highlightCSS(code);
    return highlightJSON(code);
  }, [code, activeTab]);

  const handleCopy = useCallback(() => {
    if (!code) return;
    navigator.clipboard
      .writeText(code)
      .then(() => toast.success("Copied to clipboard"));
  }, [code]);

  const handleDownload = useCallback(() => {
    if (!code) return;
    const ext =
      activeTab === "react" ? "tsx" : activeTab === "css" ? "css" : "json";
    const blob = new Blob([code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `design.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`design.${ext} downloaded`);
  }, [code, activeTab]);

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-overlay/30 backdrop-blur-sm transition-opacity duration-200 ease-smooth motion-reduce:transition-none",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={cn(
          "fixed right-0 top-0 z-[60] flex h-full w-full flex-col border-l border-border bg-surface shadow-overlay transition-[transform] duration-300 motion-reduce:transition-none sm:w-[50%] sm:max-w-[700px]",
          open ? "translate-x-0" : "translate-x-full",
        )}
        style={{ transitionTimingFunction: "var(--ease-out-fluid)" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-3">
          <div>
            <h3 className="text-sm font-semibold">Export</h3>
            <p className="text-xs text-muted-foreground">
              Copy or download your design
            </p>
          </div>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button variant="ghost" size="icon-sm" onClick={onClose} />
              }
            >
              <X className="size-4" />
            </TooltipTrigger>
            <TooltipContent side="bottom">
              Close
              <kbd className="ml-1.5 text-[10px] opacity-60">Esc</kbd>
            </TooltipContent>
          </Tooltip>
        </div>

        <Separator />

        {/* Tabs — Prototyper UI Tabs component */}
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="flex-1 min-h-0 flex flex-col"
        >
          <div className="px-6 py-2">
            <TabsList>
              <TabsTrigger value="react">React</TabsTrigger>
              <TabsTrigger value="css">Theme CSS</TabsTrigger>
              <TabsTrigger value="spec">Spec</TabsTrigger>
            </TabsList>
          </div>

          <Separator />

          {/* React tab */}
          <TabsContent
            value="react"
            className="flex-1 min-h-0 overflow-auto p-6"
          >
            {isLoading ? (
              <LoadingIndicator />
            ) : !code ? (
              <p className="text-xs text-muted-foreground">
                {sessionId
                  ? "No code generated yet."
                  : "Open a session to export code."}
              </p>
            ) : (
              <CodeBlock>{highlighted}</CodeBlock>
            )}
          </TabsContent>

          {/* Theme CSS tab */}
          <TabsContent value="css" className="flex-1 min-h-0 overflow-auto p-6">
            <CodeBlock>{highlighted}</CodeBlock>
          </TabsContent>

          {/* Spec tab */}
          <TabsContent
            value="spec"
            className="flex-1 min-h-0 overflow-auto p-6"
          >
            {isLoading ? (
              <LoadingIndicator />
            ) : !code ? (
              <p className="text-xs text-muted-foreground">
                {sessionId
                  ? "No spec available."
                  : "Open a session to view the spec."}
              </p>
            ) : (
              <CodeBlock>{highlighted}</CodeBlock>
            )}
          </TabsContent>
        </Tabs>

        <Separator />

        {/* Action bar */}
        <div className="flex items-center justify-between px-6 py-3 bg-surface-secondary">
          {activeTab === "css" ? (
            <TerminalSnippet code="bunx @prototyperco/cli init" />
          ) : (
            <div />
          )}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
              disabled={!code || isLoading}
            >
              <Copy className="size-3.5" />
              Copy
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownload}
              disabled={!code || isLoading}
            >
              <Download className="size-3.5" />
              Download
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function CodeBlock({ children }: { children: ReactNode }) {
  return (
    <pre className="text-xs font-mono leading-relaxed whitespace-pre">
      {children}
    </pre>
  );
}

function LoadingIndicator() {
  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground">
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75 motion-reduce:animate-none" />
        <span className="relative inline-flex size-2 rounded-full bg-primary" />
      </span>
      Loading...
    </div>
  );
}

function TerminalSnippet({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [code]);

  return (
    <div className="flex items-center overflow-hidden rounded-lg border border-border bg-zinc-950 text-[13px]">
      <div className="flex flex-1 items-baseline gap-3 px-3 py-2 font-mono">
        <span className="select-none text-emerald-500/50">$</span>
        <span className="text-zinc-300">{code}</span>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className={cn(
          "flex shrink-0 items-center gap-1.5 border-l border-white/[0.06] px-2.5 py-2 text-xs",
          "transition-colors duration-100 no-highlight",
          copied
            ? "text-emerald-400"
            : "text-zinc-500 hover-only:hover:text-zinc-300",
        )}
        aria-label="Copy to clipboard"
      >
        {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
      </button>
    </div>
  );
}
