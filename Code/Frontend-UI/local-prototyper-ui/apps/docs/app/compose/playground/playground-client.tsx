"use client";

import {
  useState,
  useCallback,
  useMemo,
  useRef,
  useEffect,
  lazy,
  Suspense,
} from "react";
import { usePlaygroundShortcuts } from "@/components/compose/use-playground-shortcuts";
import { useSearchParams, useRouter } from "next/navigation";
import type { Spec, StateModel } from "@prototyperco/compose/core";
import { examples } from "./examples";
import { SpecEditor } from "@/components/compose/spec-editor";
import { PreviewPanel } from "@/components/compose/preview-panel";
import { StateInspector } from "@/components/compose/state-inspector";
import {
  ActionLog,
  type ActionLogEntry,
} from "@/components/compose/action-log";
const CodeExportPanel = lazy(() =>
  import("@/components/compose/code-export-panel").then((m) => ({
    default: m.CodeExportPanel,
  })),
);
import {
  ValidationPanel,
  useValidationIssueCount,
} from "@/components/compose/validation-panel";
const PromptInspector = lazy(() =>
  import("@/components/compose/prompt-inspector").then((m) => ({
    default: m.PromptInspector,
  })),
);
import { SetupPanel } from "@/components/compose/setup-panel";
import { catalog } from "@prototyperco/compose/components";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/registry/ui/resizable-panel";
import { Button } from "@/registry/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/registry/ui/tabs";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/registry/ui/tooltip";
import { ChevronDown, ChevronUp, Loader2 } from "lucide-react";
import { PlaygroundToolbar } from "@/components/compose/playground-toolbar";
import {
  simulateStream,
  type SimulationSpeed,
  type SimulationProgress,
  type SimulationController,
} from "@/components/compose/streaming-simulator";
const PlaygroundChat = lazy(() =>
  import("@/components/compose/playground-chat").then((m) => ({
    default: m.PlaygroundChat,
  })),
);
import { useUndoRedo } from "@/components/compose/use-undo-redo";
import { useBottomPanelResize } from "@/components/compose/use-bottom-panel-resize";
import { PlaygroundCommandPalette } from "@/components/compose/playground-command-palette";
import { PlaygroundErrorBoundary } from "@/components/compose/playground-error-boundary";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/ui/segmented-control";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/registry/ui/drawer";
import { cn } from "@/lib/utils";

type BottomTab =
  | "state"
  | "actions"
  | "validation"
  | "code"
  | "prompt"
  | "setup"
  | "chat";

/** Slugify an example name for use in URL params */
function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Map of slug → example index, built once */
const exampleSlugMap = new Map(
  examples.map((ex, i) => [slugify(ex.name), i] as const),
);

function TabSpinner() {
  return (
    <div className="flex h-full items-center justify-center p-8">
      <Loader2 className="size-5 animate-spin motion-reduce:animate-none text-muted-foreground" />
    </div>
  );
}

export default function PlaygroundPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Resolve initial state from URL params (?spec= takes priority over ?example=)
  const initialState = useMemo(() => {
    const specParam = searchParams.get("spec");
    if (specParam) {
      try {
        const parsed = JSON.parse(decodeURIComponent(specParam)) as Spec;
        if (parsed.root && parsed.elements) {
          return {
            index: -1,
            spec: parsed,
            json: JSON.stringify(parsed, null, 2),
          };
        }
      } catch {
        // Fall through to example-based init
      }
    }
    const exampleParam = searchParams.get("example");
    const idx =
      exampleParam && exampleSlugMap.has(exampleParam)
        ? exampleSlugMap.get(exampleParam)!
        : 0;
    return {
      index: idx,
      spec: examples[idx].spec,
      json: JSON.stringify(examples[idx].spec, null, 2),
    };
  }, []); // only on mount

  // JSON editor state with undo/redo
  const {
    value: jsonText,
    set: setJsonText,
    undo: undoJson,
    redo: redoJson,
    canUndo,
    canRedo,
    reset: resetJsonHistory,
  } = useUndoRedo(initialState.json);
  const jsonTextRef = useRef(jsonText);
  jsonTextRef.current = jsonText;
  const [parseError, setParseError] = useState<string | undefined>();
  const [selectedExample, setSelectedExample] = useState(initialState.index);

  // Parsed spec
  const [spec, setSpec] = useState<Spec | null>(initialState.spec);

  // Inspection state
  const [currentState, setCurrentState] = useState<Record<string, unknown>>(
    initialState.spec.state ?? {},
  );
  const [actionLog, setActionLog] = useState<ActionLogEntry[]>([]);
  const [bottomTab, setBottomTab] = useState<BottomTab>("state");
  const [bottomOpen, setBottomOpen] = useState(false);
  const [bottomHeight, setBottomHeight] = useState(240);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasNewActions, setHasNewActions] = useState(false);
  const prevActionCount = useRef(0);

  // Mobile state
  const [mobilePanel, setMobilePanel] = useState<"editor" | "preview">(
    "editor",
  );
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Simulation state
  const [isSimulating, setIsSimulating] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [simulationSpeed, setSimulationSpeed] =
    useState<SimulationSpeed>("normal");
  const [customDelay, setCustomDelay] = useState(100);
  const [simulationProgress, setSimulationProgress] =
    useState<SimulationProgress | null>(null);
  const [streamingSpec, setStreamingSpec] = useState<Spec | null>(null);
  const controllerRef = useRef<SimulationController | null>(null);

  // Parse JSON when editor changes
  const handleJsonChange = useCallback((newJson: string) => {
    setJsonText(newJson);
    try {
      const parsed = JSON.parse(newJson) as Spec;
      if (!parsed.root || !parsed.elements) {
        setParseError('Spec must have "root" and "elements" fields');
        setSpec(null);
        return;
      }
      setParseError(undefined);
      setSpec(parsed);
    } catch (err) {
      setParseError(err instanceof Error ? err.message : "Invalid JSON");
      setSpec(null);
    }
  }, []);

  // Load an example and update URL
  const handleExampleChange = useCallback(
    (value: string) => {
      const idx = Number(value);
      setSelectedExample(idx);
      const example = examples[idx];
      const text = JSON.stringify(example.spec, null, 2);
      resetJsonHistory(text);
      setSpec(example.spec);
      setParseError(undefined);
      setCurrentState(example.spec.state ?? {});
      setActionLog([]);
      // Update URL without full navigation
      const slug = slugify(example.name);
      router.replace(`?example=${slug}`, { scroll: false });
    },
    [router, resetJsonHistory],
  );

  // Reset to current example (or initial custom spec)
  const handleReset = useCallback(() => {
    if (selectedExample === -1) {
      // Reset to the custom spec from URL
      resetJsonHistory(initialState.json);
      setSpec(initialState.spec);
      setParseError(undefined);
      setCurrentState(initialState.spec.state ?? {});
      setActionLog([]);
    } else {
      const example = examples[selectedExample];
      const text = JSON.stringify(example.spec, null, 2);
      resetJsonHistory(text);
      setSpec(example.spec);
      setParseError(undefined);
      setCurrentState(example.spec.state ?? {});
      setActionLog([]);
    }
  }, [selectedExample, initialState, resetJsonHistory]);

  // Callbacks from preview
  const handleStateChange = useCallback((state: StateModel) => {
    setCurrentState(state);
  }, []);

  const handleAction = useCallback((entry: ActionLogEntry) => {
    setActionLog((prev) => [...prev, entry]);
    // Auto-switch to actions tab when an action fires
    setBottomTab("actions");
    setBottomOpen(true);
  }, []);

  const handleClearLog = useCallback(() => {
    setActionLog([]);
  }, []);

  // Handle inline state edits from the inspector panel
  const handleStatePathChange = useCallback((path: string, value: unknown) => {
    setCurrentState((prev) => {
      const next = structuredClone(prev);
      const keys = path.split(".");

      let target: any = next;
      for (let i = 0; i < keys.length - 1; i++) {
        if (target[keys[i]] === undefined || target[keys[i]] === null) {
          target[keys[i]] = {};
        } else {
          target[keys[i]] =
            typeof target[keys[i]] === "object" ? { ...target[keys[i]] } : {};
        }
        target = target[keys[i]];
      }
      target[keys[keys.length - 1]] = value;
      return next;
    });
  }, []);

  // Validation
  const issueCount = useValidationIssueCount(spec);

  const handleAutoFix = useCallback((fixedSpec: Spec) => {
    const text = JSON.stringify(fixedSpec, null, 2);
    setJsonText(text);
    setSpec(fixedSpec);
    setParseError(undefined);
  }, []);

  // Command palette state
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  // Apply spec from AI chat
  const handleApplyFromChat = useCallback((chatSpec: Spec) => {
    const text = JSON.stringify(chatSpec, null, 2);
    setJsonText(text);
    setSpec(chatSpec);
    setParseError(undefined);
    setCurrentState(chatSpec.state ?? {});
  }, []);

  // Simulation
  const handleSimulate = useCallback(() => {
    if (!spec) return;
    if (isSimulating) {
      controllerRef.current?.abort();
      controllerRef.current = null;
      setIsSimulating(false);
      setIsPaused(false);
      setStreamingSpec(null);
      setSimulationProgress(null);
      return;
    }

    setIsSimulating(true);
    setIsPaused(false);
    setStreamingSpec(null);
    setSimulationProgress(null);

    const controller = simulateStream(
      spec,
      (progress) => {
        setSimulationProgress(progress);
        if (progress.spec) setStreamingSpec(progress.spec);
      },
      {
        speed: simulationSpeed,
        customDelayMs: customDelay,
        onComplete: () => {
          setIsSimulating(false);
          setIsPaused(false);
          setStreamingSpec(null);
          setSimulationProgress(null);
          controllerRef.current = null;
        },
      },
    );

    controllerRef.current = controller;
  }, [spec, isSimulating, simulationSpeed, customDelay]);

  const handlePauseResume = useCallback(() => {
    if (!controllerRef.current) return;
    if (isPaused) {
      controllerRef.current.resume();
      setIsPaused(false);
    } else {
      controllerRef.current.pause();
      setIsPaused(true);
    }
  }, [isPaused]);

  const handleStep = useCallback(() => {
    controllerRef.current?.step();
  }, []);

  // Cleanup simulation on unmount
  useEffect(() => {
    return () => {
      controllerRef.current?.abort();
    };
  }, []);

  // Track new actions for blue dot indicator
  useEffect(() => {
    if (actionLog.length > prevActionCount.current && bottomTab !== "actions") {
      setHasNewActions(true);
    }
    prevActionCount.current = actionLog.length;
  }, [actionLog.length, bottomTab]);

  // Clear new-action indicator when switching to actions tab
  useEffect(() => {
    if (bottomTab === "actions") {
      setHasNewActions(false);
    }
  }, [bottomTab]);

  // Note: drawerOpen is managed independently from bottomOpen.
  // The drawer is only used on mobile; on desktop bottomOpen controls the inline panel.

  // Focus first interactive element when switching bottom tabs
  useEffect(() => {
    if (!bottomOpen) return;
    requestAnimationFrame(() => {
      const panelContent = document.querySelector(
        "[data-bottom-panel-content]",
      );
      if (!panelContent) return;
      const focusable = panelContent.querySelector<HTMLElement>(
        'input, textarea, button, [tabindex]:not([tabindex="-1"])',
      );
      focusable?.focus();
    });
  }, [bottomTab, bottomOpen]);

  // Bottom panel resize
  const {
    handleResizeStart,
    handleTouchResizeStart,
    handleDoubleClick,
    isDragging,
  } = useBottomPanelResize({
    containerRef,
    bottomHeight,
    setBottomHeight,
    bottomOpen,
    setBottomOpen,
  });

  // Command palette actions
  const commandActions = useMemo(() => {
    const tabDefs: Array<{
      id: string;
      label: string;
      shortcut: string;
      tab: BottomTab;
    }> = [
      {
        id: "tab-state",
        label: "Show State Panel",
        shortcut: "\u23181",
        tab: "state",
      },
      {
        id: "tab-actions",
        label: "Show Actions Panel",
        shortcut: "\u23182",
        tab: "actions",
      },
      {
        id: "tab-validation",
        label: "Show Validation Panel",
        shortcut: "\u23183",
        tab: "validation",
      },
      {
        id: "tab-code",
        label: "Show Code Export",
        shortcut: "\u23184",
        tab: "code",
      },
      {
        id: "tab-prompt",
        label: "Show AI Prompt",
        shortcut: "\u23185",
        tab: "prompt",
      },
      {
        id: "tab-setup",
        label: "Show Setup",
        shortcut: "\u23186",
        tab: "setup",
      },
      {
        id: "tab-chat",
        label: "Show AI Chat",
        shortcut: "\u23187",
        tab: "chat",
      },
    ];

    return [
      // Actions group
      {
        id: "reset",
        label: "Reset Spec",
        shortcut: "\u2318R",
        action: handleReset,
        group: "Actions",
      },
      {
        id: "simulate",
        label: "Run Simulation",
        shortcut: "\u2318\u21A9",
        action: handleSimulate,
        group: "Actions",
      },
      {
        id: "undo",
        label: "Undo",
        shortcut: "\u2318Z",
        action: undoJson,
        group: "Actions",
      },
      {
        id: "redo",
        label: "Redo",
        shortcut: "\u2318\u21E7Z",
        action: redoJson,
        group: "Actions",
      },
      {
        id: "format",
        label: "Format JSON",
        action: () => {
          try {
            const parsed = JSON.parse(jsonTextRef.current);
            setJsonText(JSON.stringify(parsed, null, 2));
          } catch {
            /* ignore */
          }
        },
        group: "Actions",
      },
      {
        id: "copy-spec",
        label: "Copy Spec",
        shortcut: "\u2318\u21E7C",
        action: () => {
          navigator.clipboard.writeText(jsonTextRef.current).catch(() => {});
        },
        group: "Actions",
      },
      {
        id: "focus-chat",
        label: "Focus AI Chat",
        shortcut: "\u2318L",
        action: () => {
          setBottomTab("chat");
          setBottomOpen(true);
          requestAnimationFrame(() => {
            const input = document.querySelector(
              '[data-slot="playground-chat-input"]',
            ) as HTMLInputElement;
            input?.focus();
          });
        },
        group: "Actions",
      },
      // Tab navigation group
      ...tabDefs.map((t) => ({
        id: t.id,
        label: t.label,
        shortcut: t.shortcut,
        action: () => {
          setBottomTab(t.tab);
          setBottomOpen(true);
        },
        group: "Navigation",
      })),
      // Examples group
      ...examples.map((ex, i) => ({
        id: `example-${i}`,
        label: ex.name,
        action: () => handleExampleChange(String(i)),
        group: "Examples",
      })),
    ];
  }, [
    handleReset,
    handleSimulate,
    undoJson,
    redoJson,
    setJsonText,
    handleExampleChange,
  ]);

  // Keyboard shortcuts
  usePlaygroundShortcuts({
    undoJson,
    redoJson,
    handleSimulate,
    jsonText,
    commandPaletteOpen,
    setCommandPaletteOpen,
    bottomOpen,
    setBottomOpen,
    setBottomTab,
  });

  // State key count for badge
  const stateKeyCount = useMemo(
    () => Object.keys(currentState).length,
    [currentState],
  );

  /** Shared bottom panel content renderer (used by both desktop inline and mobile drawer) */
  const bottomPanelContent = useMemo(
    () => (
      <Suspense fallback={<TabSpinner />}>
        {bottomTab === "chat" ? (
          <PlaygroundChat
            currentSpec={spec}
            onApplySpec={handleApplyFromChat}
          />
        ) : bottomTab === "state" ? (
          <StateInspector
            state={currentState}
            onStateChange={handleStatePathChange}
          />
        ) : bottomTab === "actions" ? (
          <ActionLog entries={actionLog} onClear={handleClearLog} />
        ) : bottomTab === "code" ? (
          <CodeExportPanel spec={spec} />
        ) : bottomTab === "prompt" ? (
          <PromptInspector spec={spec} catalog={catalog} />
        ) : bottomTab === "setup" ? (
          <SetupPanel currentSpec={spec} />
        ) : (
          <ValidationPanel spec={spec} onAutoFix={handleAutoFix} />
        )}
      </Suspense>
    ),
    [
      bottomTab,
      spec,
      handleApplyFromChat,
      currentState,
      handleStatePathChange,
      actionLog,
      handleClearLog,
      catalog,
      handleAutoFix,
    ],
  );

  /** Shared tab triggers for the bottom panel */
  const bottomTabTriggers = (compact?: boolean) => (
    <Tabs
      value={bottomTab}
      onValueChange={(v) => {
        setBottomTab(v as BottomTab);
        setBottomOpen(true);
        if (compact) setDrawerOpen(true);
      }}
    >
      <TabsList className={compact ? "h-11" : "h-9"}>
        <TabsTrigger
          value="state"
          className={compact ? "text-[11px]" : undefined}
        >
          State
          {stateKeyCount > 0 && (
            <span className="ml-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-muted px-1 text-[10px] font-medium text-muted-foreground">
              {stateKeyCount}
            </span>
          )}
        </TabsTrigger>
        <TabsTrigger
          value="actions"
          className={compact ? "text-[11px]" : undefined}
        >
          Actions
          {actionLog.length > 0 && (
            <span className="ml-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-medium text-primary-foreground">
              {actionLog.length}
            </span>
          )}
          {hasNewActions && bottomTab !== "actions" && (
            <span className="ml-1 inline-flex h-2 w-2 rounded-full bg-primary" />
          )}
        </TabsTrigger>
        <TabsTrigger
          value="validation"
          className={compact ? "text-[11px]" : undefined}
        >
          {compact ? "Valid." : "Validation"}
          {issueCount > 0 && (
            <span
              className={cn(
                "ml-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-medium",
                "bg-destructive text-destructive-foreground",
              )}
            >
              {issueCount}
            </span>
          )}
        </TabsTrigger>
        <TabsTrigger
          value="code"
          className={compact ? "text-[11px]" : undefined}
        >
          {compact ? "Code" : "Code Export"}
        </TabsTrigger>
        <TabsTrigger
          value="prompt"
          className={compact ? "text-[11px]" : undefined}
        >
          {compact ? "Prompt" : "AI Prompt"}
        </TabsTrigger>
        <TabsTrigger
          value="setup"
          className={compact ? "text-[11px]" : undefined}
        >
          Setup
        </TabsTrigger>
        <TabsTrigger
          value="chat"
          className={compact ? "text-[11px]" : undefined}
        >
          {compact ? "Chat" : "AI Chat"}
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );

  return (
    <div
      ref={containerRef}
      data-slot="playground"
      className="flex min-h-0 flex-1 flex-col bg-background"
    >
      <PlaygroundErrorBoundary>
        {/* Top bar */}
        <PlaygroundToolbar
          selectedExample={selectedExample}
          onExampleChange={handleExampleChange}
          onReset={handleReset}
          onUndo={undoJson}
          onRedo={redoJson}
          canUndo={canUndo}
          canRedo={canRedo}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
          isSimulating={isSimulating}
          isPaused={isPaused}
          simulationSpeed={simulationSpeed}
          onSimulationSpeedChange={setSimulationSpeed}
          customDelay={customDelay}
          onCustomDelayChange={setCustomDelay}
          simulationProgress={simulationProgress}
          onSimulate={handleSimulate}
          onPauseResume={handlePauseResume}
          onStep={handleStep}
          spec={spec}
        />

        {/* Mobile panel toggle - hidden on md+ */}
        <div className="flex items-center justify-center bg-surface px-4 py-2 md:hidden">
          <SegmentedControl
            value={mobilePanel}
            onValueChange={(v) => setMobilePanel(v as "editor" | "preview")}
            size="sm"
          >
            <SegmentedControlItem value="editor">Editor</SegmentedControlItem>
            <SegmentedControlItem value="preview">Preview</SegmentedControlItem>
          </SegmentedControl>
        </div>

        {/* Desktop: side-by-side resizable panels */}
        <div
          data-slot="playground-panels"
          className="flex min-h-0 flex-1 max-md:hidden"
        >
          <ResizablePanelGroup orientation="horizontal">
            <ResizablePanel defaultSize="50%" minSize="25%">
              <div className="flex h-full flex-col bg-surface motion-safe:transition-opacity motion-safe:duration-150">
                <SpecEditor
                  value={jsonText}
                  onChange={handleJsonChange}
                  error={parseError}
                  parseValid={!parseError && spec !== null}
                />
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize="50%" minSize="25%">
              <div className="flex h-full flex-col bg-surface">
                <PreviewPanel
                  spec={isSimulating ? (streamingSpec ?? null) : spec}
                  error={isSimulating ? undefined : parseError}
                  onStateChange={handleStateChange}
                  onAction={handleAction}
                  isSimulating={isSimulating}
                />
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>

        {/* Mobile: stacked panels */}
        <div className="flex min-h-0 flex-1 flex-col md:hidden">
          {mobilePanel === "editor" ? (
            <div className="flex h-full flex-col bg-surface">
              <SpecEditor
                value={jsonText}
                onChange={handleJsonChange}
                error={parseError}
              />
            </div>
          ) : (
            <div className="flex h-full flex-col bg-surface">
              <PreviewPanel
                spec={isSimulating ? (streamingSpec ?? null) : spec}
                error={isSimulating ? undefined : parseError}
                onStateChange={handleStateChange}
                onAction={handleAction}
                isSimulating={isSimulating}
              />
            </div>
          )}
          {/* Bottom spacer for fixed mobile tab bar */}
          <div className="h-[calc(3rem+env(safe-area-inset-bottom))] shrink-0" />
        </div>

        {/* Desktop bottom panel */}
        <div
          data-slot="playground-bottom-panel"
          className="block shrink-0 bg-surface max-md:hidden"
        >
          {/* Resize handle */}
          <div
            className="group/resize relative h-2 cursor-ns-resize touch-none transition-colors hover-only:hover:bg-primary/10"
            onMouseDown={handleResizeStart}
            onTouchStart={handleTouchResizeStart}
            onDoubleClick={handleDoubleClick}
            role="separator"
            aria-orientation="horizontal"
            aria-label="Resize bottom panel"
          >
            {/* 3-dot affordance */}
            <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-center gap-0.5">
              <span className="size-1 rounded-full bg-muted-foreground/25 transition-colors group-hover/resize:bg-muted-foreground/50" />
              <span className="size-1 rounded-full bg-muted-foreground/25 transition-colors group-hover/resize:bg-muted-foreground/50" />
              <span className="size-1 rounded-full bg-muted-foreground/25 transition-colors group-hover/resize:bg-muted-foreground/50" />
            </div>
          </div>

          {/* Tab bar */}
          <div className="flex items-center px-2 py-1.5">
            {bottomTabTriggers()}
            <div className="flex-1" />
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    onClick={() => setBottomOpen((prev) => !prev)}
                    aria-label={
                      bottomOpen
                        ? "Collapse bottom panel"
                        : "Expand bottom panel"
                    }
                  />
                }
              >
                {bottomOpen ? (
                  <ChevronDown className="size-3.5" />
                ) : (
                  <ChevronUp className="size-3.5" />
                )}
              </TooltipTrigger>
              <TooltipContent side="top">
                {bottomOpen ? "Collapse (Esc)" : "Expand"}
              </TooltipContent>
            </Tooltip>
          </div>

          {/* Panel content with height animation */}
          <div
            className="overflow-hidden transition-[height] duration-250 ease-out-fluid motion-reduce:transition-none"
            style={{ height: bottomOpen ? bottomHeight : 0 }}
          >
            <div
              className="h-full overflow-auto bg-background"
              data-bottom-panel-content
            >
              <div
                key={bottomTab}
                className="h-full motion-safe:animate-in motion-safe:fade-in motion-safe:duration-150"
              >
                {bottomPanelContent}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile bottom panel (Drawer) */}
        <div data-slot="playground-mobile-bottom" className="md:hidden">
          {/* Tab bar - always visible at bottom */}
          <div className="fixed inset-x-0 bottom-0 z-40 bg-surface shadow-overlay pb-[env(safe-area-inset-bottom)]">
            <div className="flex items-center overflow-x-auto px-2">
              {bottomTabTriggers(true)}
            </div>
          </div>

          {/* Drawer for panel content */}
          <Drawer
            open={drawerOpen}
            onOpenChange={(open) => {
              setDrawerOpen(open);
              setBottomOpen(open);
            }}
          >
            <DrawerContent className="max-h-[70dvh]">
              <DrawerHeader className="sr-only">
                <DrawerTitle>Panel</DrawerTitle>
              </DrawerHeader>
              <div
                className="min-h-[40vh] overflow-auto"
                data-bottom-panel-content
              >
                <div
                  key={bottomTab}
                  className="h-full motion-safe:animate-in motion-safe:fade-in motion-safe:duration-150"
                >
                  {bottomPanelContent}
                </div>
              </div>
            </DrawerContent>
          </Drawer>
        </div>

        <PlaygroundCommandPalette
          open={commandPaletteOpen}
          onOpenChange={setCommandPaletteOpen}
          actions={commandActions}
        />
      </PlaygroundErrorBoundary>
    </div>
  );
}
