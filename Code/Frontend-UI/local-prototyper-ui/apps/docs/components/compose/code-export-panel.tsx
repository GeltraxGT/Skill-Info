"use client";

import { useState, useMemo, useCallback, useRef } from "react";
import type { Spec } from "@prototyperco/compose/core";
import { specToJSX } from "@prototyperco/compose/codegen";
import { Input } from "@/registry/ui/input";
import { Button } from "@/registry/ui/button";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/ui/segmented-control";
import { Switch, SwitchTrack, SwitchThumb } from "@/registry/ui/switch";
import { Check, Clipboard, Pencil, RotateCcw } from "lucide-react";
import { Separator } from "@/registry/ui/separator";
import { CodeBlock } from "./code-block";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type ExportFormat = "component" | "nextjs" | "raw";

// ---------------------------------------------------------------------------
// Format wrapping
// ---------------------------------------------------------------------------

function wrapForFormat(
  code: string,
  format: ExportFormat,
  componentName: string,
): string {
  if (format === "component") return code;

  if (format === "nextjs") {
    return `"use client"\n\n${code}\nexport default function Page() {\n  return <${componentName} />\n}\n`;
  }

  if (format === "raw") {
    // Extract just the JSX return body from the component
    const returnMatch = code.match(/return\s*\(\s*([\s\S]*?)\s*\)\s*\}/);
    if (returnMatch) return returnMatch[1]!.trim();
    // Fallback: return everything after the opening function
    const bodyMatch = code.match(/return\s+([\s\S]*?)\s*\}/);
    if (bodyMatch) return bodyMatch[1]!.trim();
    return code;
  }

  return code;
}

// ---------------------------------------------------------------------------
// Type generation
// ---------------------------------------------------------------------------

function generateTypes(spec: Spec, componentName: string): string {
  const lines: string[] = [];

  // Generate state interface if state exists
  if (spec.state && Object.keys(spec.state).length > 0) {
    lines.push("interface StateModel {");
    for (const [key, value] of Object.entries(spec.state)) {
      const type =
        typeof value === "string"
          ? "string"
          : typeof value === "number"
            ? "number"
            : typeof value === "boolean"
              ? "boolean"
              : Array.isArray(value)
                ? "unknown[]"
                : value === null
                  ? "null"
                  : "Record<string, unknown>";
      lines.push(`  ${key}: ${type}`);
    }
    lines.push("}\n");
  }

  // Generate component props interface
  lines.push(`interface ${componentName}Props {`);
  lines.push("  className?: string");
  lines.push("}\n");

  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// CodeExportPanel
// ---------------------------------------------------------------------------

interface CodeExportPanelProps {
  spec: Spec | null;
}

export function CodeExportPanel({ spec }: CodeExportPanelProps) {
  const [componentName, setComponentName] = useState("GeneratedUI");
  const [importPrefix, setImportPrefix] = useState("@/components/ui");
  const [indent, setIndent] = useState<2 | 4>(2);
  const [format, setFormat] = useState<ExportFormat>("component");
  const [includeTypes, setIncludeTypes] = useState(false);
  const [editedCode, setEditedCode] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Generate code from spec + options
  const { code, error } = useMemo(() => {
    if (!spec) return { code: null, error: null };
    try {
      const raw = specToJSX(spec, {
        componentName: componentName || "GeneratedUI",
        importPrefix: importPrefix || "@/components/ui",
        indent,
      });

      let result = wrapForFormat(raw, format, componentName || "GeneratedUI");

      if (includeTypes && format !== "raw") {
        const types = generateTypes(spec, componentName || "GeneratedUI");
        // Insert types after imports, before the component function
        const useClientEnd = result.indexOf('"use client"');
        if (useClientEnd !== -1) {
          // Find the blank line before `export function`
          const exportIdx = result.indexOf("export function");
          if (exportIdx !== -1) {
            result =
              result.slice(0, exportIdx) +
              types +
              "\n" +
              result.slice(exportIdx);
          }
        } else {
          result = types + "\n" + result;
        }
      }

      return { code: result, error: null };
    } catch (err) {
      return {
        code: null,
        error: err instanceof Error ? err.message : "Code generation failed",
      };
    }
  }, [spec, componentName, importPrefix, indent, format, includeTypes]);

  // Reset edited code when generated code changes
  const displayCode = editedCode ?? code;

  // Copy handler
  const handleCopy = useCallback(() => {
    const textToCopy = editedCode ?? code;
    if (!textToCopy) return;
    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        setCopied(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  }, [editedCode, code]);

  // Reset edited code
  const handleReset = useCallback(() => {
    setEditedCode(null);
    setIsEditing(false);
  }, []);

  // Empty state
  if (!spec) {
    return (
      <div className="flex h-full items-center justify-center p-4">
        <p className="text-xs text-muted-foreground/60">
          Load a spec to see generated code.
        </p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2 border-b border-border px-3 py-1.5">
          <span className="text-[11px] font-medium text-destructive">
            Code generation error
          </span>
        </div>
        <div className="flex flex-1 items-center justify-center p-4">
          <p className="max-w-md text-center font-mono text-xs text-destructive/80">
            {error}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div data-slot="code-export-panel" className="flex h-full flex-col">
      {/* Options bar */}
      <div
        data-slot="code-export-options"
        className="flex flex-wrap items-center gap-3 border-b border-border px-3 py-1.5"
      >
        {/* Format selector */}
        <SegmentedControl
          value={format}
          onValueChange={(v) => setFormat(v as ExportFormat)}
          size="sm"
        >
          <SegmentedControlItem value="component">
            Component
          </SegmentedControlItem>
          <SegmentedControlItem value="nextjs">
            Next.js Page
          </SegmentedControlItem>
          <SegmentedControlItem value="raw">Raw JSX</SegmentedControlItem>
        </SegmentedControl>

        <Separator orientation="vertical" className="h-4" />

        {/* Name */}
        <div className="flex items-center gap-1.5">
          <label className="text-[11px] text-muted-foreground">Name</label>
          <Input
            value={componentName}
            onChange={(e) => setComponentName(e.target.value)}
            className="h-6 w-28 px-1.5 font-mono text-[11px]"
          />
        </div>

        {/* Imports */}
        <div className="flex items-center gap-1.5">
          <label className="text-[11px] text-muted-foreground">Imports</label>
          <Input
            value={importPrefix}
            onChange={(e) => setImportPrefix(e.target.value)}
            className="h-6 w-36 px-1.5 font-mono text-[11px]"
          />
        </div>

        {/* Indent */}
        <div className="flex items-center gap-1.5">
          <label className="text-[11px] text-muted-foreground">Indent</label>
          <SegmentedControl
            value={String(indent)}
            onValueChange={(v) => setIndent(Number(v) as 2 | 4)}
            size="sm"
          >
            <SegmentedControlItem value="2">2</SegmentedControlItem>
            <SegmentedControlItem value="4">4</SegmentedControlItem>
          </SegmentedControl>
        </div>

        <Separator orientation="vertical" className="h-4" />

        {/* Types toggle */}
        <div className="flex items-center gap-1.5">
          <label className="text-[11px] text-muted-foreground">Types</label>
          <Switch
            checked={includeTypes}
            onCheckedChange={setIncludeTypes}
            size="sm"
          >
            <SwitchTrack>
              <SwitchThumb />
            </SwitchTrack>
          </Switch>
        </div>

        <div className="ml-auto flex items-center gap-1">
          {/* Edited indicator + Reset */}
          {editedCode !== null && (
            <div className="flex items-center gap-1">
              <span className="text-[10px] font-medium text-warning">
                Edited
              </span>
              <Button
                variant="ghost"
                size="xs"
                className="gap-1"
                onClick={handleReset}
              >
                <RotateCcw className="size-3" />
                <span className="text-[11px]">Reset</span>
              </Button>
            </div>
          )}

          {/* Edit toggle */}
          <Button
            variant={isEditing ? "default" : "ghost"}
            size="xs"
            className="gap-1"
            onClick={() => setIsEditing(!isEditing)}
          >
            <Pencil className="size-3" />
            <span className="text-[11px]">{isEditing ? "Done" : "Edit"}</span>
          </Button>

          {/* Copy */}
          <Button
            variant="ghost"
            size="xs"
            className="gap-1"
            onClick={handleCopy}
          >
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
        </div>
      </div>

      {/* Code display */}
      {isEditing ? (
        <textarea
          value={editedCode ?? code ?? ""}
          onChange={(e) => setEditedCode(e.target.value)}
          className="h-full w-full flex-1 resize-none bg-field-background p-4 font-mono text-xs leading-relaxed text-foreground outline-none"
          spellCheck={false}
        />
      ) : (
        <CodeBlock
          code={displayCode!}
          language="jsx"
          showLineNumbers
          showCopy={false}
          className="flex-1 rounded-none border-0"
        />
      )}
    </div>
  );
}
