"use client";

import { useMemo, useCallback } from "react";
import type { Spec, SpecIssue } from "@prototyperco/compose/core";
import { validateSpec, autoFixSpec } from "@prototyperco/compose/core";
import { ScrollArea } from "@/registry/ui/scroll-area";
import { Button } from "@/registry/ui/button";
import { CircleAlert, CircleCheck, TriangleAlert, Wrench } from "lucide-react";

interface ValidationPanelProps {
  spec: Spec | null;
  onAutoFix?: (fixedSpec: Spec) => void;
}

/**
 * Returns the issue count for a spec (for use in tab badge).
 */
export function useValidationIssueCount(spec: Spec | null): number {
  return useMemo(() => {
    if (!spec) return 0;
    const result = validateSpec(spec, undefined, { checkOrphans: true });
    return result.issues.length;
  }, [spec]);
}

export function ValidationPanel({ spec, onAutoFix }: ValidationPanelProps) {
  const validationResult = useMemo(() => {
    if (!spec) return null;
    return validateSpec(spec, undefined, { checkOrphans: true });
  }, [spec]);

  const handleAutoFix = useCallback(() => {
    if (!spec || !onAutoFix) return;
    const { spec: fixedSpec } = autoFixSpec(spec);
    onAutoFix(fixedSpec);
  }, [spec, onAutoFix]);

  const fixPreview = useMemo(() => {
    if (!spec) return null;
    const { fixes } = autoFixSpec(spec);
    return fixes;
  }, [spec]);

  // No spec loaded
  if (!spec) {
    return (
      <div className="flex h-full items-center justify-center p-4">
        <p className="text-xs text-muted-foreground/60">No spec loaded</p>
      </div>
    );
  }

  const issues = validationResult?.issues ?? [];
  const errorCount = issues.filter((i) => i.severity === "error").length;
  const warningCount = issues.filter((i) => i.severity === "warning").length;

  // Valid spec — no issues
  if (issues.length === 0) {
    return (
      <div className="flex h-full items-center justify-center p-4">
        <div className="flex items-center gap-2">
          <CircleCheck className="size-4 text-success" />
          <p className="text-xs text-muted-foreground">No issues found</p>
        </div>
      </div>
    );
  }

  return (
    <div data-slot="validation-panel" className="flex h-full flex-col">
      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-border px-3 py-1">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {errorCount > 0 && (
            <span className="flex items-center gap-1 text-destructive">
              <CircleAlert className="size-3" />
              {errorCount} {errorCount === 1 ? "error" : "errors"}
            </span>
          )}
          {warningCount > 0 && (
            <span className="flex items-center gap-1 text-warning">
              <TriangleAlert className="size-3" />
              {warningCount} {warningCount === 1 ? "warning" : "warnings"}
            </span>
          )}
        </div>
        {fixPreview && fixPreview.length > 0 && onAutoFix && (
          <Button variant="ghost" size="xs" onClick={handleAutoFix}>
            <Wrench className="size-3" />
            Auto-Fix ({fixPreview.length})
          </Button>
        )}
      </div>

      {/* Issue list */}
      <ScrollArea className="flex-1">
        <div className="divide-y divide-border">
          {issues.map((issue, i) => (
            <ValidationIssueRow key={i} issue={issue} />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

function ValidationIssueRow({ issue }: { issue: SpecIssue }) {
  const isError = issue.severity === "error";

  return (
    <div
      data-slot="validation-issue"
      className="flex items-start gap-2.5 px-4 py-2 font-mono text-xs"
    >
      {/* Severity icon */}
      {isError ? (
        <CircleAlert className="mt-0.5 size-3 shrink-0 text-destructive" />
      ) : (
        <TriangleAlert className="mt-0.5 size-3 shrink-0 text-warning" />
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span
            className={
              isError
                ? "font-medium text-destructive"
                : "font-medium text-warning"
            }
          >
            {issue.code}
          </span>
          {issue.elementKey && (
            <span className="inline-flex items-center rounded bg-surface-secondary px-1.5 py-0.5 text-[10px] text-muted-foreground">
              {issue.elementKey}
            </span>
          )}
        </div>
        <p
          className={
            isError ? "mt-0.5 text-destructive/80" : "mt-0.5 text-warning/80"
          }
        >
          {issue.message}
        </p>
      </div>
    </div>
  );
}
