"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { Button } from "@/registry/ui/button";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/registry/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
} from "@/registry/ui/menu";
import { Copy, Check, ChevronDown } from "lucide-react";
import { highlightJSON } from "./highlight-json";
import { cn } from "@/lib/utils";

const snippets: Record<string, Record<string, string>> = {
  Expressions: {
    $state: '{ "$state": "/path" }',
    $bindState: '{ "$bindState": "/path" }',
    $item: '{ "$item": "field" }',
    $bindItem: '{ "$bindItem": "field" }',
    $index: '{ "$index": true }',
    $cond: '{ "$cond": { "$state": "/flag" }, "$then": "yes", "$else": "no" }',
    $template: '{ "$template": "Hello ${/name}!" }',
    $computed: '{ "$computed": "funcName", "args": {} }',
  },
  Actions: {
    setState:
      '{ "action": "setState", "params": { "path": "/key", "value": "" } }',
    pushState:
      '{ "action": "pushState", "params": { "path": "/list", "value": {} } }',
    removeState:
      '{ "action": "removeState", "params": { "path": "/list", "index": 0 } }',
    toggleState: '{ "action": "toggleState", "params": { "path": "/flag" } }',
    navigate: '{ "action": "navigate", "params": { "url": "/page" } }',
    "with confirm":
      '{ "action": "name", "confirm": { "title": "Are you sure?" } }',
    "with onSuccess":
      '{ "action": "name", "onSuccess": { "set": { "/done": true } } }',
  },
  Visibility: {
    "when truthy": '{ "$state": "/path" }',
    equals: '{ "$state": "/path", "eq": "value" }',
    "not equals": '{ "$state": "/path", "neq": "value" }',
    "greater than": '{ "$state": "/count", "gt": 5 }',
    "gt (dynamic)": '{ "$state": "/price", "lte": { "$state": "/budget" } }',
    AND: '[{ "$state": "/a" }, { "$state": "/b" }]',
    OR: '{ "$or": [{ "$state": "/a" }, { "$state": "/b" }] }',
  },
  Validation: {
    required:
      '{ "validator": "required", "message": "This field is required" }',
    email: '{ "validator": "email", "message": "Invalid email" }',
    minLength:
      '{ "validator": "minLength", "message": "Too short", "args": { "min": 3 } }',
    pattern:
      '{ "validator": "pattern", "message": "Invalid format", "args": { "pattern": "^[a-z]+$" } }',
    matches:
      '{ "validator": "matches", "message": "Must match", "args": { "path": { "$state": "/other" } } }',
  },
};

/** Map of opening brackets/quotes to their closing counterparts */
const BRACKET_PAIRS: Record<string, string> = {
  "{": "}",
  "[": "]",
  '"': '"',
};

interface SpecEditorProps {
  value: string;
  onChange: (json: string) => void;
  error?: string;
  /** Whether the current JSON is valid */
  parseValid?: boolean;
}

export function SpecEditor({
  value,
  onChange,
  error,
  parseValid,
}: SpecEditorProps) {
  const [localValue, setLocalValue] = useState(value);
  const [copied, setCopied] = useState(false);
  const [cursorLine, setCursorLine] = useState(0);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const preRef = useRef<HTMLPreElement>(null);

  // Sync external value changes (e.g. loading an example or undo/redo)
  useEffect(() => {
    setLocalValue(value);
    // Cancel any pending debounce to prevent stale data from overwriting
    if (debounceRef.current) clearTimeout(debounceRef.current);
  }, [value]);

  /** Compute which line the cursor is on based on selectionStart */
  const updateCursorLine = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const beforeCursor = textarea.value.substring(0, textarea.selectionStart);
    const line = beforeCursor.split("\n").length - 1;
    setCursorLine(line);
  }, []);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const newValue = e.target.value;
      setLocalValue(newValue);
      updateCursorLine();

      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        onChange(newValue);
      }, 300);
    },
    [onChange, updateCursorLine],
  );

  /** Programmatically update the textarea value and propagate changes */
  const setValueAndPropagate = useCallback(
    (newValue: string) => {
      setLocalValue(newValue);
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        onChange(newValue);
      }, 300);
    },
    [onChange],
  );

  // Cleanup debounce on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  // Sync scroll between textarea and pre overlay
  const handleScroll = useCallback(() => {
    const textarea = textareaRef.current;
    const pre = preRef.current;
    if (textarea && pre) {
      pre.scrollTop = textarea.scrollTop;
      pre.scrollLeft = textarea.scrollLeft;
    }
  }, []);

  /** Handle keyboard enhancements */
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      const textarea = e.currentTarget;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const val = textarea.value;

      // Tab inserts 2 spaces
      if (e.key === "Tab") {
        e.preventDefault();
        const newValue = val.substring(0, start) + "  " + val.substring(end);
        // Update natively to preserve undo stack
        textarea.value = newValue;
        textarea.selectionStart = textarea.selectionEnd = start + 2;
        setValueAndPropagate(newValue);
        updateCursorLine();
        return;
      }

      // Cmd/Ctrl+Shift+F formats JSON
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === "f") {
        e.preventDefault();
        try {
          const formatted = JSON.stringify(JSON.parse(val), null, 2);
          setLocalValue(formatted);
          onChange(formatted);
        } catch {
          // Ignore invalid JSON
        }
        return;
      }

      // Auto-close brackets: { [ "
      const closingChar = BRACKET_PAIRS[e.key];
      if (closingChar && start === end) {
        // For double-quote, only auto-close if not already inside a string
        // (simple heuristic: don't auto-close if next char is alphanumeric)
        const nextChar = val[start];
        if (e.key === '"' && nextChar && /[a-zA-Z0-9]/.test(nextChar)) {
          return;
        }
        e.preventDefault();
        const newValue =
          val.substring(0, start) + e.key + closingChar + val.substring(end);
        textarea.value = newValue;
        textarea.selectionStart = textarea.selectionEnd = start + 1;
        setValueAndPropagate(newValue);
        return;
      }
    },
    [onChange, setValueAndPropagate, updateCursorLine],
  );

  /** Track cursor position for line highlighting */
  const handleSelect = useCallback(() => {
    updateCursorLine();
  }, [updateCursorLine]);

  const highlighted = useMemo(() => highlightJSON(localValue), [localValue]);

  const lineCount = useMemo(() => {
    const count = localValue.split("\n").length;
    return Math.max(count, 1);
  }, [localValue]);

  const handleCopy = useCallback(() => {
    navigator.clipboard
      .writeText(localValue)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  }, [localValue]);

  const handleInsertSnippet = useCallback(
    (snippet: string) => {
      const textarea = textareaRef.current;
      if (!textarea) return;

      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const before = localValue.slice(0, start);
      const after = localValue.slice(end);
      const newValue = before + snippet + after;

      setLocalValue(newValue);
      onChange(newValue);

      // Restore focus and set cursor after inserted snippet
      requestAnimationFrame(() => {
        textarea.focus();
        const cursorPos = start + snippet.length;
        textarea.setSelectionRange(cursorPos, cursorPos);
      });
    },
    [localValue, onChange],
  );

  return (
    <div data-slot="spec-editor" className="flex h-full flex-col">
      {/* Header bar */}
      <div
        data-slot="spec-editor-header"
        className="flex h-10 items-center justify-between bg-surface-secondary px-4"
      >
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Spec JSON
          </span>
          {parseValid !== undefined && (
            <span
              className={cn(
                "size-2 rounded-full",
                parseValid ? "bg-success" : "bg-destructive",
              )}
              aria-label={parseValid ? "Valid JSON" : "Invalid JSON"}
            />
          )}
        </div>
        <div className="flex items-center gap-1">
          {/* Format hint */}
          <span className="text-[10px] text-muted-foreground/50 sm:inline max-sm:hidden">
            {typeof navigator !== "undefined" &&
            navigator.platform?.includes("Mac")
              ? "Cmd"
              : "Ctrl"}
            +Shift+F to format
          </span>

          {/* Insert dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="xs" />}>
              <span className="text-xs">Insert</span>
              <ChevronDown className="size-3" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="max-h-80 w-72 overflow-y-auto"
            >
              {Object.entries(snippets).map(([category, items]) => (
                <DropdownMenuGroup key={category}>
                  <DropdownMenuLabel>{category}</DropdownMenuLabel>
                  {Object.entries(items).map(([label, snippet]) => (
                    <DropdownMenuItem
                      key={label}
                      onClick={() => handleInsertSnippet(snippet)}
                      className="flex-col items-start gap-0.5"
                    >
                      <span className="text-xs font-medium">{label}</span>
                      <span className="truncate font-mono text-[10px] text-muted-foreground">
                        {snippet}
                      </span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Copy button */}
          <Tooltip>
            <TooltipTrigger
              render={
                <Button variant="ghost" size="icon-xs" onClick={handleCopy} />
              }
            >
              {copied ? (
                <Check className="size-3.5 text-success" />
              ) : (
                <Copy className="size-3.5" />
              )}
            </TooltipTrigger>
            <TooltipContent side="bottom">
              {copied ? "Copied!" : "Copy JSON"}
            </TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* Editor area */}
      <div
        data-slot="spec-editor-area"
        className="relative flex flex-1 overflow-hidden bg-background"
      >
        {/* Line numbers gutter */}
        <div
          data-slot="spec-editor-gutter"
          className="flex shrink-0 flex-col overflow-hidden border-r border-border/50 bg-surface-secondary py-4 select-none"
          aria-hidden="true"
        >
          {Array.from({ length: lineCount }, (_, i) => (
            <span
              key={i}
              className={cn(
                "w-10 pr-3 text-right font-mono text-xs leading-relaxed",
                i === cursorLine
                  ? "text-muted-foreground/70"
                  : "text-muted-foreground/40",
              )}
            >
              {i + 1}
            </span>
          ))}
        </div>

        {/* Overlay container */}
        <div className="relative flex-1 overflow-hidden">
          {/* Current line highlight */}
          <div
            className="pointer-events-none absolute inset-x-0 z-0 bg-accent/5 transition-transform duration-75"
            style={{
              // Each line is ~1.625rem (leading-relaxed with text-sm)
              height: "1.625rem",
              transform: `translateY(calc(1rem + ${cursorLine} * 1.625rem))`,
            }}
            aria-hidden="true"
          />

          {/* Highlighted pre (behind textarea) */}
          <pre
            ref={preRef}
            className={cn(
              "pointer-events-none absolute inset-0 z-[1] overflow-hidden",
              "p-4 font-mono text-sm leading-relaxed whitespace-pre-wrap break-words",
            )}
            aria-hidden="true"
          >
            {highlighted}
            {/* Extra newline so pre height matches textarea with trailing newline */}
            {"\n"}
          </pre>

          {/* Transparent textarea (on top) */}
          <textarea
            ref={textareaRef}
            value={localValue}
            onChange={handleChange}
            onScroll={handleScroll}
            onKeyDown={handleKeyDown}
            onSelect={handleSelect}
            onClick={handleSelect}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            aria-label="JSON specification editor"
            className={cn(
              "relative z-10 h-full w-full resize-none bg-transparent",
              "p-4 font-mono text-sm leading-relaxed whitespace-pre-wrap break-words",
              "text-transparent caret-foreground selection:bg-primary/20",
              "focus:outline-none",
            )}
            placeholder='{\n  "root": "...",\n  "elements": { ... }\n}'
          />
        </div>
      </div>

      {/* Error bar */}
      {error && (
        <div
          role="alert"
          data-slot="spec-editor-error"
          className="border-t border-destructive/20 bg-destructive/10 px-4 py-2"
        >
          <p className="font-mono text-xs text-destructive">{error}</p>
        </div>
      )}
    </div>
  );
}
