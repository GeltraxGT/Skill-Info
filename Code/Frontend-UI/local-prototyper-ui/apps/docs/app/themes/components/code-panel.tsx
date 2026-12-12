"use client";

import {
  useDeferredValue,
  useMemo,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Button } from "@/registry/ui/button";
import { Check, Copy, Download, X } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/ui/tooltip";
import { cn } from "@/lib/utils";
import { toast } from "@/registry/ui/toast";
import { generateExportCSS } from "../utils/generate-css-variables";
import { radiusCssMap, fontMap } from "../constants";
import { findMatchingTheme, themeValuesById } from "../theme-values";
import type { ThemeState } from "../hooks/use-theme-state";

// ── CSS Syntax Highlighting ─────────────────────────────────────────────────

/**
 * Lightweight regex-based CSS syntax highlighter.
 * Returns an array of React elements with Tailwind color classes.
 */
function highlightCSS(code: string): ReactNode[] {
  const lines = code.split("\n");
  const result: ReactNode[] = [];

  for (let i = 0; i < lines.length; i++) {
    if (i > 0) result.push("\n");
    const line = lines[i];

    // Blank line
    if (line.trim() === "") continue;

    // Full-line comment: /* ... */ or  * ... or  */
    if (/^\s*(\/\*|\*\/|\*)/.test(line)) {
      result.push(
        <span key={`comment-${i}`} className="text-muted-foreground/60 italic">
          {line}
        </span>,
      );
      continue;
    }

    // Selector line (ends with {) — :root, .dark, [data-theme="..."], etc.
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

    // Closing brace
    if (/^\s*\}\s*$/.test(line)) {
      result.push(
        <span key={`close-${i}`} className="text-muted-foreground/50">
          {line}
        </span>,
      );
      continue;
    }

    // Property declaration: `  --prop-name: value;`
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

    // Fallback: render as plain text
    result.push(<span key={`plain-${i}`}>{line}</span>);
  }

  return result;
}

interface CodePanelProps {
  state: ThemeState;
  open: boolean;
  onClose: () => void;
}

export function CodePanel({ state, open, onClose }: CodePanelProps) {
  const deferredState = useDeferredValue(state);

  const css = useMemo(() => {
    const radiusCSS = radiusCssMap[deferredState.radius] ?? "0.5rem";
    const fontConfig = fontMap.get(deferredState.font);
    const fontFamily = fontConfig
      ? `var(${fontConfig.variable})`
      : "var(--font-geist-sans)";

    // Find matching theme for semantic overrides
    const matchingThemeId = findMatchingTheme({
      hue: deferredState.hue,
      chroma: deferredState.chroma,
      lightness: deferredState.lightness,
      grayChroma: deferredState.grayChroma,
    });
    const semanticOverrides = matchingThemeId
      ? themeValuesById[matchingThemeId].semanticOverrides
      : undefined;

    return generateExportCSS(
      {
        hue: deferredState.hue,
        chroma: deferredState.chroma,
        lightness: deferredState.lightness,
        grayChroma: deferredState.grayChroma,
        semanticOverrides,
      },
      radiusCSS,
      fontFamily,
    );
  }, [
    deferredState.hue,
    deferredState.chroma,
    deferredState.lightness,
    deferredState.grayChroma,
    deferredState.radius,
    deferredState.font,
  ]);

  const highlighted = useMemo(() => highlightCSS(css), [css]);

  const copyCSS = useCallback(() => {
    navigator.clipboard.writeText(css).then(() => {
      toast.success("CSS copied to clipboard");
    });
  }, [css]);

  const downloadCSS = useCallback(() => {
    const blob = new Blob([css], { type: "text/css" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "theme.css";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("theme.css downloaded");
  }, [css]);

  // Escape key to close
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

  // Prevent body scroll when panel is open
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
        className={`fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm transition-opacity duration-200 ease-smooth motion-reduce:transition-none ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={`fixed right-0 top-0 z-[60] flex h-full w-full flex-col border-l bg-surface shadow-overlay transition-[transform] duration-300 motion-reduce:transition-none sm:w-[45%] sm:max-w-[600px] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ transitionTimingFunction: "var(--ease-out-fluid)" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-3">
          <div>
            <h3 className="font-pixel text-sm font-semibold">Theme CSS</h3>
            <p className="text-xs text-muted-foreground">
              Paste into your globals.css
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <Button variant="outline" size="sm" onClick={copyCSS}>
              <Copy className="size-3.5" />
              Copy
            </Button>
            <Button variant="outline" size="sm" onClick={downloadCSS}>
              <Download className="size-3.5" />
              Download
            </Button>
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
        </div>

        {/* Code content */}
        <div className="flex-1 overflow-auto p-6">
          <pre className="text-xs font-mono leading-relaxed whitespace-pre">
            {highlighted}
          </pre>
        </div>

        {/* Footer with CLI hint */}
        <div className="border-t bg-surface-secondary px-6 py-3">
          <p className="mb-2 text-xs text-muted-foreground">
            Or set up automatically:
          </p>
          <TerminalSnippet code="bunx @prototyperco/cli init" />
        </div>
      </div>
    </>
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
      <div className="flex flex-1 items-baseline gap-3 px-4 py-2.5 font-mono">
        <span className="select-none text-emerald-500/50">$</span>
        <span className="text-zinc-300">{code}</span>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className={cn(
          "flex shrink-0 items-center gap-1.5 border-l border-white/[0.06] px-3 py-2.5 text-xs",
          "transition-colors duration-100",
          "no-highlight",
          copied
            ? "text-emerald-400"
            : "text-zinc-500 hover-only:hover:text-zinc-300",
        )}
        aria-label="Copy to clipboard"
      >
        {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
        <span>{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
