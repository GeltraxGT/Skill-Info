"use client";

import { useState, useMemo, useCallback, useRef } from "react";
import { ScrollArea } from "@/registry/ui/scroll-area";
import { Button } from "@/registry/ui/button";
import { cn } from "@/lib/utils";
import { Check, Clipboard } from "lucide-react";
import { highlightJSON } from "./highlight-json";
import { highlightJSX } from "./highlight-jsx";

interface CodeBlockProps {
  /** The code string to display */
  code: string;
  /** Language for syntax highlighting */
  language: "json" | "jsx" | "text";
  /** Show line numbers (default: true) */
  showLineNumbers?: boolean;
  /** Show copy button (default: true) */
  showCopy?: boolean;
  /** Max height before scrolling */
  maxHeight?: string | number;
  /** Additional className */
  className?: string;
}

export function CodeBlock({
  code,
  language,
  showLineNumbers = true,
  showCopy = true,
  maxHeight,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const highlighted = useMemo(() => {
    if (language === "json") return highlightJSON(code);
    if (language === "jsx") return highlightJSX(code);
    return null;
  }, [code, language]);

  const lineCount = useMemo(() => code.split("\n").length, [code]);

  const handleCopy = useCallback(() => {
    navigator.clipboard
      .writeText(code)
      .then(() => {
        setCopied(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  }, [code]);

  return (
    <div
      data-slot="code-block"
      className={cn(
        "group relative overflow-hidden rounded-md border border-border bg-surface",
        className,
      )}
      style={maxHeight ? { maxHeight } : undefined}
    >
      {showCopy && (
        <Button
          variant="ghost"
          size="icon-xs"
          className="absolute right-2 top-2 z-10 opacity-0 transition-opacity group-hover:opacity-100 motion-reduce:transition-none"
          onClick={handleCopy}
          aria-label={copied ? "Copied" : "Copy code"}
        >
          {copied ? (
            <Check className="size-3" />
          ) : (
            <Clipboard className="size-3" />
          )}
        </Button>
      )}

      <ScrollArea className="h-full">
        <pre className="flex p-0 font-mono text-xs leading-relaxed">
          {showLineNumbers && (
            <div
              className="sticky left-0 shrink-0 select-none border-r border-border bg-surface-tertiary px-2 py-4 text-right text-muted-foreground/30"
              aria-hidden
            >
              {Array.from({ length: lineCount }, (_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
          )}
          <code className="flex-1 p-4">
            {language === "text" ? code : highlighted}
          </code>
        </pre>
      </ScrollArea>
    </div>
  );
}
