"use client";

import {
  useState,
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { useSpecContext, useComposeState } from "./providers";
import {
  cn,
  Tabs,
  TabsList,
  TabsTrigger,
  Button,
  ScrollArea,
  TreeView,
  TreeViewItem,
  TreeViewGroup,
  TreeViewLeaf,
} from "@prototyperco/ui";

// =============================================================================
// Types
// =============================================================================

export interface ActionLogEntry {
  id: number;
  timestamp: number;
  action: string;
  params?: Record<string, unknown>;
}

export interface ComposeDevToolsProps {
  /** Pre-supplied action log entries (if you want external control) */
  actionLog?: ActionLogEntry[];
  /** Default open state */
  defaultOpen?: boolean;
}

// =============================================================================
// Helpers
// =============================================================================

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div
      data-slot="devtools-section-label"
      className="mb-1 mt-3 text-[11px] font-medium uppercase tracking-widest text-muted-foreground"
    >
      {children}
    </div>
  );
}

function Badge({
  children,
  variant,
}: {
  children: ReactNode;
  variant?: "green";
}) {
  return (
    <span
      data-slot="devtools-badge"
      className={cn(
        "ml-1 inline-block rounded px-1.5 py-px text-[10px] font-semibold",
        variant === "green"
          ? "bg-success/10 text-success"
          : "bg-primary/10 text-primary",
      )}
    >
      {children}
    </span>
  );
}

// =============================================================================
// Spec Tree Tab
// =============================================================================

type TabId = "tree" | "state" | "actions";

function SpecTreeTab() {
  const { spec } = useSpecContext();
  const [selected, setSelected] = useState<string | null>(null);

  const renderNode = useCallback(
    (key: string): ReactNode => {
      const el = spec.elements[key];
      if (!el) return null;
      const childCount = el.children?.length ?? 0;
      const hasEvents = el.on != null && Object.keys(el.on).length > 0;
      const isRoot = key === spec.root;

      const badges = (
        <>
          {childCount > 0 && <Badge>{childCount} children</Badge>}
          {hasEvents && <Badge>events</Badge>}
          {isRoot && <Badge variant="green">root</Badge>}
          {el.repeat && <Badge>repeat</Badge>}
          {el.visible !== undefined && <Badge>conditional</Badge>}
        </>
      );

      if (childCount === 0) {
        return (
          <TreeViewLeaf
            key={key}
            className={cn(
              "cursor-pointer font-mono text-xs",
              selected === key && "bg-primary/5",
            )}
            onClick={() => setSelected(selected === key ? null : key)}
          >
            <span className="font-semibold text-primary">{key}</span>
            <span className="ml-2 text-muted-foreground">
              &lt;{el.type}&gt;
            </span>
            {badges}
          </TreeViewLeaf>
        );
      }

      return (
        <TreeViewItem
          key={key}
          itemKey={key}
          label={
            <span
              className="flex items-center gap-2 font-mono text-xs"
              onClick={(e) => {
                e.stopPropagation();
                setSelected(selected === key ? null : key);
              }}
            >
              <span className="font-semibold text-primary">{key}</span>
              <span className="text-muted-foreground">&lt;{el.type}&gt;</span>
              {badges}
            </span>
          }
          className={cn(selected === key && "bg-primary/5")}
        >
          <TreeViewGroup>
            {el.children?.map((childKey) => renderNode(childKey))}
          </TreeViewGroup>
        </TreeViewItem>
      );
    },
    [spec, selected],
  );

  const selectedElement = selected ? spec.elements[selected] : null;

  return (
    <div data-slot="devtools-spec-tree" className="flex flex-1 overflow-hidden">
      <ScrollArea className="flex-1 py-2">
        <TreeView defaultExpandAll>{renderNode(spec.root)}</TreeView>
      </ScrollArea>
      {selectedElement && (
        <div
          data-slot="devtools-detail-pane"
          className="w-[40%] min-w-[250px] overflow-auto border-l border-border p-3"
        >
          <div className="mb-2 font-mono text-sm font-semibold text-primary">
            {selected}
          </div>
          <SectionLabel>Props</SectionLabel>
          <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-foreground">
            {JSON.stringify(selectedElement.props, null, 2)}
          </pre>
          {selectedElement.on && (
            <>
              <SectionLabel>Events</SectionLabel>
              <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-foreground">
                {JSON.stringify(selectedElement.on, null, 2)}
              </pre>
            </>
          )}
          {selectedElement.visible !== undefined && (
            <>
              <SectionLabel>Visibility</SectionLabel>
              <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-foreground">
                {JSON.stringify(selectedElement.visible, null, 2)}
              </pre>
            </>
          )}
          {selectedElement.repeat && (
            <>
              <SectionLabel>Repeat</SectionLabel>
              <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-foreground">
                {JSON.stringify(selectedElement.repeat, null, 2)}
              </pre>
            </>
          )}
        </div>
      )}
    </div>
  );
}

// =============================================================================
// State Tab
// =============================================================================

function StateTab() {
  const { snapshot } = useComposeState();

  return (
    <ScrollArea data-slot="devtools-state" className="flex-1 p-3">
      <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-foreground">
        {JSON.stringify(snapshot, null, 2)}
      </pre>
    </ScrollArea>
  );
}

// =============================================================================
// Action Log Tab
// =============================================================================

function ActionLogTab({
  log,
  onClear,
}: {
  log: ActionLogEntry[];
  onClear: () => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [log.length]);

  return (
    <div
      data-slot="devtools-action-log"
      className="flex flex-1 flex-col overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-border px-3 py-1.5">
        <span className="text-[11px] text-muted-foreground">
          {log.length} action{log.length !== 1 ? "s" : ""}
        </span>
        <Button variant="outline" size="xs" onClick={onClear}>
          Clear
        </Button>
      </div>
      <ScrollArea className="flex-1">
        <div ref={scrollRef} className="p-3">
          {log.length === 0 && (
            <p className="italic text-muted-foreground">
              No actions recorded yet.
            </p>
          )}
          {log.map((entry) => (
            <div
              key={entry.id}
              data-slot="devtools-action-entry"
              className="border-b border-border py-1 font-mono text-xs leading-relaxed last:border-b-0"
            >
              <span className="mr-2 text-muted-foreground">
                {new Date(entry.timestamp).toLocaleTimeString()}
              </span>
              <span className="font-semibold text-primary">{entry.action}</span>
              {entry.params && Object.keys(entry.params).length > 0 && (
                <pre className="mt-0.5 whitespace-pre-wrap break-words pl-4 text-muted-foreground">
                  {JSON.stringify(entry.params, null, 2)}
                </pre>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

// =============================================================================
// StreamUIDevTools
// =============================================================================

export function ComposeDevTools({
  actionLog: externalLog,
  defaultOpen = false,
}: ComposeDevToolsProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [activeTab, setActiveTab] = useState<TabId>("tree");
  const [internalLog, setInternalLog] = useState<ActionLogEntry[]>([]);

  const log = externalLog ?? internalLog;

  const clearLog = useCallback(() => {
    setInternalLog([]);
  }, []);

  if (!open) {
    return (
      <button
        type="button"
        aria-label="Open DevTools"
        data-slot="devtools-toggle"
        className="fixed bottom-0 right-6 z-50 rounded-t-md border border-b-0 border-border bg-surface px-4 py-1.5 font-sans text-xs font-semibold tracking-wide text-primary transition-colors duration-150 hover-only:hover:bg-surface-secondary"
        onClick={() => setOpen(true)}
      >
        Compose
      </button>
    );
  }

  return (
    <div
      data-slot="devtools-panel"
      className="fixed inset-x-0 bottom-0 z-50 flex h-[300px] flex-col border-t border-border bg-surface font-sans text-sm text-foreground"
    >
      <div
        data-slot="devtools-header"
        className="flex min-h-9 items-center justify-between border-b border-border bg-surface-secondary px-3"
      >
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as TabId)}>
          <TabsList variant="line" className="h-9">
            <TabsTrigger value="tree">Spec Tree</TabsTrigger>
            <TabsTrigger value="state">State</TabsTrigger>
            <TabsTrigger value="actions">Action Log</TabsTrigger>
          </TabsList>
        </Tabs>
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label="Close DevTools"
          onClick={() => setOpen(false)}
        >
          ✕
        </Button>
      </div>
      <div
        data-slot="devtools-content"
        className="flex flex-1 flex-col overflow-hidden"
      >
        {activeTab === "tree" && <SpecTreeTab />}
        {activeTab === "state" && <StateTab />}
        {activeTab === "actions" && (
          <ActionLogTab log={log} onClear={clearLog} />
        )}
      </div>
    </div>
  );
}

// =============================================================================
// Hook for external action logging
// =============================================================================

let _nextId = 1;

/**
 * Hook to create an action log that can be passed to `<StreamUIDevTools />`.
 * Returns the log array and a function to record new entries.
 *
 * Usage:
 * ```tsx
 * const { log, record, clear } = useDevToolsActionLog()
 * // Pass `record` as a callback when executing actions
 * <StreamUIDevTools actionLog={log} />
 * ```
 */
export function useDevToolsActionLog() {
  const [log, setLog] = useState<ActionLogEntry[]>([]);

  const record = useCallback(
    (action: string, params?: Record<string, unknown>) => {
      setLog((prev) => [
        ...prev,
        {
          id: _nextId++,
          timestamp: Date.now(),
          action,
          params,
        },
      ]);
    },
    [],
  );

  const clear = useCallback(() => {
    setLog([]);
  }, []);

  return { log, record, clear };
}

// =============================================================================
// Deprecated aliases
// =============================================================================

/** @deprecated Use `ComposeDevToolsProps` instead. */
export type StreamUIDevToolsProps = ComposeDevToolsProps;

/** @deprecated Use `ComposeDevTools` instead. */
export const StreamUIDevTools = ComposeDevTools;
