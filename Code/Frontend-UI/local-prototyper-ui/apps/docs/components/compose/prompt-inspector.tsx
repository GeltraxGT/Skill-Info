"use client";

import { useState, useMemo, useCallback } from "react";
import type { Spec } from "@prototyperco/compose/core";
import type { Catalog } from "@prototyperco/compose/catalog";
import {
  buildSystemPrompt,
  buildUserPrompt,
} from "@prototyperco/compose/catalog";
import { ScrollArea } from "@/registry/ui/scroll-area";
import { Button } from "@/registry/ui/button";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/registry/ui/collapsible";
import { highlightJSON } from "./highlight-json";
import { Check, Copy, ChevronDown, ChevronRight } from "lucide-react";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/ui/segmented-control";
import { cn } from "@/lib/utils";

interface PromptInspectorProps {
  spec: Spec | null;
  catalog: Catalog;
}

type PromptMode = "generate" | "chat";

const TRUNCATE_LINES = 50;

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      })
      .catch(() => {});
  }, [text]);

  return (
    <Button
      variant="ghost"
      size="icon-xs"
      onClick={handleCopy}
      className="shrink-0"
      aria-label={copied ? "Copied" : "Copy to clipboard"}
    >
      {copied ? (
        <Check className="size-3 text-success" />
      ) : (
        <Copy className="size-3" />
      )}
    </Button>
  );
}

function PromptSection({
  label,
  content,
  truncatable,
}: {
  label: string;
  content: string;
  truncatable?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);

  const lines = content.split("\n");
  const isTruncated = truncatable && !expanded && lines.length > TRUNCATE_LINES;
  const displayText = isTruncated
    ? lines.slice(0, TRUNCATE_LINES).join("\n")
    : content;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between px-3 pt-3">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
        <CopyButton text={content} />
      </div>
      <div className="relative mx-3 overflow-hidden rounded-md border border-border bg-background">
        <ScrollArea
          className={cn("w-full", truncatable ? "max-h-80" : "max-h-52")}
        >
          <pre className="whitespace-pre-wrap break-words p-3 font-mono text-[11px] leading-relaxed text-foreground/80">
            {displayText}
          </pre>
        </ScrollArea>
        {isTruncated && (
          <div className="relative flex justify-center bg-surface-secondary/50 py-1.5">
            <Button variant="link" size="xs" onClick={() => setExpanded(true)}>
              Show full prompt ({lines.length} lines)
            </Button>
          </div>
        )}
        {truncatable && expanded && lines.length > TRUNCATE_LINES && (
          <div className="relative flex justify-center bg-surface-secondary/50 py-1.5">
            <Button variant="link" size="xs" onClick={() => setExpanded(false)}>
              Collapse
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export function PromptInspector({ spec, catalog }: PromptInspectorProps) {
  const [mode, setMode] = useState<PromptMode>("generate");
  const [schemaOpen, setSchemaOpen] = useState(false);

  const systemPrompt = useMemo(
    () => buildSystemPrompt(catalog, { mode }),
    [catalog, mode],
  );

  const userPrompt = useMemo(() => {
    if (spec) {
      return buildUserPrompt("Modify this UI", { currentSpec: spec });
    }
    return buildUserPrompt("Build a login form");
  }, [spec]);

  const jsonSchema = useMemo(() => {
    try {
      return JSON.stringify(catalog.jsonSchema(), null, 2);
    } catch {
      return "{}";
    }
  }, [catalog]);

  const highlightedSchema = useMemo(
    () => highlightJSON(jsonSchema),
    [jsonSchema],
  );

  return (
    <ScrollArea data-slot="prompt-inspector" className="h-full">
      <div className="flex flex-col gap-4 pb-4">
        {/* Mode toggle */}
        <div
          data-slot="prompt-inspector-mode"
          className="flex items-center gap-2 px-3 pt-3"
        >
          <span className="mr-1 text-[11px] font-medium text-muted-foreground">
            Mode:
          </span>
          <SegmentedControl
            value={mode}
            onValueChange={(v) => setMode(v as PromptMode)}
            size="sm"
          >
            <SegmentedControlItem value="generate">
              Generate
            </SegmentedControlItem>
            <SegmentedControlItem value="chat">Chat</SegmentedControlItem>
          </SegmentedControl>
        </div>

        {/* System Prompt */}
        <PromptSection
          label="System Prompt"
          content={systemPrompt}
          truncatable
        />

        {/* User Prompt */}
        <PromptSection
          label={
            spec ? "User Prompt (refinement mode)" : "User Prompt (fresh mode)"
          }
          content={userPrompt}
        />

        {/* JSON Schema (collapsible) */}
        <Collapsible open={schemaOpen} onOpenChange={setSchemaOpen}>
          <div className="mx-3 overflow-hidden rounded-md border border-border">
            <div className="flex items-center bg-surface-secondary px-3 py-2">
              <CollapsibleTrigger
                render={
                  <button className="flex flex-1 items-center gap-1.5 text-left" />
                }
              >
                {schemaOpen ? (
                  <ChevronDown className="size-3 text-muted-foreground" />
                ) : (
                  <ChevronRight className="size-3 text-muted-foreground" />
                )}
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Structured Output Schema (for OpenAI/Anthropic)
                </span>
              </CollapsibleTrigger>
              <CopyButton text={jsonSchema} />
            </div>
            <CollapsibleContent>
              <ScrollArea className="max-h-80 w-full">
                <pre className="p-3 font-mono text-[11px] leading-relaxed">
                  {highlightedSchema}
                </pre>
              </ScrollArea>
            </CollapsibleContent>
          </div>
        </Collapsible>
      </div>
    </ScrollArea>
  );
}
