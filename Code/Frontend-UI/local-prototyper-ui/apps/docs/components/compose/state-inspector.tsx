"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { ScrollArea } from "@/registry/ui/scroll-area";
import {
  TreeView,
  TreeViewItem,
  TreeViewGroup,
  TreeViewLeaf,
} from "@/registry/ui/tree-view";
import {
  Slider,
  SliderControl,
  SliderTrack,
  SliderIndicator,
  SliderThumb,
} from "@/registry/ui/slider";
import { Switch, SwitchTrack, SwitchThumb } from "@/registry/ui/switch";
import { Button } from "@/registry/ui/button";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface StateInspectorProps {
  state: Record<string, unknown>;
  onStateChange?: (path: string, value: unknown) => void;
}

interface Snapshot {
  state: Record<string, unknown>;
  timestamp: number;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Deep equality check (JSON-based, sufficient for state objects) */
function stateEqual(
  a: Record<string, unknown>,
  b: Record<string, unknown>,
): boolean {
  try {
    return JSON.stringify(a) === JSON.stringify(b);
  } catch {
    return false;
  }
}

/** Get set of keys that differ between two state objects (shallow top-level) */
function getChangedKeys(
  prev: Record<string, unknown> | undefined,
  curr: Record<string, unknown>,
): Set<string> {
  if (!prev) return new Set();
  const changed = new Set<string>();
  const allKeys = new Set([...Object.keys(prev), ...Object.keys(curr)]);
  for (const key of allKeys) {
    if (JSON.stringify(prev[key]) !== JSON.stringify(curr[key])) {
      changed.add(key);
    }
  }
  return changed;
}

// ---------------------------------------------------------------------------
// Editable leaf
// ---------------------------------------------------------------------------

function EditableLeaf({
  path,
  label,
  value,
  changed,
  onStateChange,
}: {
  path: string;
  label: string;
  value: unknown;
  changed: boolean;
  onStateChange?: (path: string, value: unknown) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const startEditing = useCallback(() => {
    if (!onStateChange) return;
    if (typeof value === "boolean") return; // booleans use switch, not inline edit
    setDraft(typeof value === "string" ? (value as string) : String(value));
    setEditing(true);
  }, [onStateChange, value]);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const confirm = useCallback(() => {
    if (!onStateChange) return;
    setEditing(false);
    if (typeof value === "number") {
      const num = Number(draft);
      if (!Number.isNaN(num)) onStateChange(path, num);
    } else {
      onStateChange(path, draft);
    }
  }, [onStateChange, path, value, draft]);

  const cancel = useCallback(() => {
    setEditing(false);
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter") {
        e.preventDefault();
        confirm();
      } else if (e.key === "Escape") {
        e.preventDefault();
        cancel();
      }
    },
    [confirm, cancel],
  );

  // Color by type
  const renderValue = () => {
    if (value === null) {
      return <span className="italic text-muted-foreground/50">null</span>;
    }
    if (typeof value === "boolean") {
      return (
        <span className="inline-flex items-center gap-1.5">
          <span className="text-syntax-keyword">{String(value)}</span>
          {onStateChange && (
            <Switch
              checked={value}
              onCheckedChange={(checked) => onStateChange(path, checked)}
              size="sm"
            >
              <SwitchTrack>
                <SwitchThumb />
              </SwitchTrack>
            </Switch>
          )}
        </span>
      );
    }
    if (typeof value === "number") {
      return <span className="text-syntax-number">{value}</span>;
    }
    if (typeof value === "string") {
      return <span className="text-syntax-string">&quot;{value}&quot;</span>;
    }
    return <span className="text-muted-foreground">{String(value)}</span>;
  };

  return (
    <TreeViewLeaf
      className={cn(
        "font-mono text-xs",
        changed && "bg-success/10 rounded",
        onStateChange && typeof value !== "boolean" && "cursor-pointer",
      )}
      onDoubleClick={(e) => {
        e.stopPropagation();
        startEditing();
      }}
    >
      <span className="text-syntax-key">{label}</span>
      <span className="text-muted-foreground/60 mx-1">:</span>
      {editing ? (
        <input
          ref={inputRef}
          type={typeof value === "number" ? "number" : "text"}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={confirm}
          className={cn(
            "inline-block w-24 rounded border border-border bg-surface px-1 py-0 font-mono text-xs text-foreground outline-none",
            "focus:border-primary focus:ring-1 focus:ring-primary/30",
          )}
        />
      ) : (
        renderValue()
      )}
    </TreeViewLeaf>
  );
}

// ---------------------------------------------------------------------------
// Recursive tree renderer
// ---------------------------------------------------------------------------

function renderStateTree(
  data: unknown,
  path: string,
  changedKeys: Set<string>,
  onStateChange?: (path: string, value: unknown) => void,
  key?: string,
): React.ReactNode {
  if (data === null || data === undefined || typeof data !== "object") {
    // Primitive — render as leaf
    return (
      <EditableLeaf
        key={path}
        path={path}
        label={key ?? path}
        value={data}
        changed={changedKeys.has(path.split(".")[0])}
        onStateChange={onStateChange}
      />
    );
  }

  if (Array.isArray(data)) {
    const itemKey = path || "root";
    return (
      <TreeViewItem
        key={itemKey}
        itemKey={itemKey}
        label={
          <span className="font-mono text-xs">
            <span className="text-syntax-key">{key ?? "array"}</span>
            <span className="ml-1 text-muted-foreground/50">
              [{data.length} items]
            </span>
          </span>
        }
        className={cn(
          "font-mono text-xs",
          key && changedKeys.has(path.split(".")[0]) && "bg-success/10 rounded",
        )}
      >
        <TreeViewGroup>
          {data.map((item, i) =>
            renderStateTree(
              item,
              `${path}.${i}`,
              changedKeys,
              onStateChange,
              String(i),
            ),
          )}
        </TreeViewGroup>
      </TreeViewItem>
    );
  }

  // Object
  const entries = Object.entries(data as Record<string, unknown>);
  const itemKey = path || "root";

  // Top-level: render children directly without wrapping item
  if (!key) {
    return entries.map(([k, v]) =>
      renderStateTree(v, k, changedKeys, onStateChange, k),
    );
  }

  return (
    <TreeViewItem
      key={itemKey}
      itemKey={itemKey}
      label={
        <span className="font-mono text-xs">
          <span className="text-syntax-key">{key}</span>
          <span className="ml-1 text-muted-foreground/50">{`{${entries.length}}`}</span>
        </span>
      }
      className={cn(
        "font-mono text-xs",
        changedKeys.has(path.split(".")[0]) && "bg-success/10 rounded",
      )}
    >
      <TreeViewGroup>
        {entries.map(([k, v]) =>
          renderStateTree(v, `${path}.${k}`, changedKeys, onStateChange, k),
        )}
      </TreeViewGroup>
    </TreeViewItem>
  );
}

// ---------------------------------------------------------------------------
// StateInspector
// ---------------------------------------------------------------------------

export function StateInspector({ state, onStateChange }: StateInspectorProps) {
  const isEmpty = Object.keys(state).length === 0;

  // -- History ----------------------------------------------------------------
  const [history, setHistory] = useState<Snapshot[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const lastStateRef = useRef<Record<string, unknown> | null>(null);

  useEffect(() => {
    // Only push if state actually changed
    if (lastStateRef.current && stateEqual(lastStateRef.current, state)) return;
    lastStateRef.current = state;

    setHistory((prev) => {
      const next = [...prev, { state, timestamp: Date.now() }];
      return next.length > 50 ? next.slice(-50) : next;
    });
    // Snap back to live when new state arrives
    setHistoryIndex(null);
  }, [state]);

  const displayState =
    historyIndex !== null ? (history[historyIndex]?.state ?? state) : state;

  // Changed keys (diff vs previous snapshot)
  const changedKeys = (() => {
    if (history.length < 2) return new Set<string>();
    const idx = historyIndex ?? history.length - 1;
    const prev = history[idx - 1]?.state;
    return getChangedKeys(prev, history[idx]?.state ?? state);
  })();

  // -- Slider handler (Base UI passes (value, details)) ----------------------
  const handleSliderChange = useCallback(
    (value: number | readonly number[]) => {
      const v = Array.isArray(value) ? value[0] : (value as number);
      setHistoryIndex(v === history.length - 1 ? null : v);
    },
    [history.length],
  );

  return (
    <div className="flex h-full flex-col">
      {/* Timeline bar */}
      {history.length > 1 && (
        <div className="flex items-center gap-2 border-b border-border px-3 py-2">
          <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">
            {historyIndex !== null
              ? `${historyIndex + 1}/${history.length}`
              : `${history.length}/${history.length}`}
          </span>
          <Slider
            value={historyIndex ?? history.length - 1}
            onValueChange={handleSliderChange}
            min={0}
            max={history.length - 1}
            step={1}
            className="min-w-0 flex-1"
          >
            <SliderControl className="h-5">
              <SliderTrack>
                <SliderIndicator />
              </SliderTrack>
              <SliderThumb />
            </SliderControl>
          </Slider>
          {historyIndex !== null && (
            <Button
              variant="ghost"
              size="sm"
              className="h-5 px-1.5 text-[10px]"
              onClick={() => setHistoryIndex(null)}
            >
              Live
            </Button>
          )}
        </div>
      )}

      {/* Tree display */}
      <ScrollArea className="flex-1">
        {isEmpty && historyIndex === null ? (
          <div className="flex h-full items-center justify-center p-4">
            <p className="text-xs text-muted-foreground/60">
              No state yet. Interact with the preview to see state changes.
            </p>
          </div>
        ) : (
          <div className="p-2">
            <TreeView defaultExpandAll>
              {renderStateTree(
                displayState,
                "",
                changedKeys,
                historyIndex !== null ? undefined : onStateChange,
              )}
            </TreeView>
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
