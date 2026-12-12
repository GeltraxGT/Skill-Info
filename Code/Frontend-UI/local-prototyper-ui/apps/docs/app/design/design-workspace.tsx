"use client";

import { useState, useEffect, useCallback, Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { useTheme } from "next-themes";
import { Renderer } from "@prototyperco/compose/react";
import {
  prototyperComponents,
  setIconRegistry,
} from "@prototyperco/compose/components";
import * as LucideIcons from "lucide-react";

// Initialize icon registry so compose wrappers can render icons
setIconRegistry(LucideIcons as unknown as Record<string, unknown>);
import { TooltipProvider } from "@/registry/ui/tooltip";
import { Skeleton } from "@/registry/ui/skeleton";
import { Unplug, Shuffle } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { cn } from "@/lib/utils";
import { generateThemeCSS } from "@prototyperco/bridge-client";

// Theme imports (from @/app/themes/)
import { useThemeState } from "@/app/themes/hooks/use-theme-state";
import type {
  ThemeState,
  SetThemeState,
} from "@/app/themes/hooks/use-theme-state";
import { useRandomizeVariables } from "@/app/themes/hooks/use-randomize-variables";
import { ControlDock } from "@/app/themes/components/control-dock";
import { MobileControls } from "@/app/themes/components/mobile-controls";
import { PreviewContainer } from "@/app/themes/components/preview-container";
import { AccentColorSelector } from "@/app/themes/components/accent-color-selector";
import { BaseColorSlider } from "@/app/themes/components/base-color-slider";
import { RadiusSelector } from "@/app/themes/components/radius-selector";
import { FontSelector } from "@/app/themes/components/font-selector";
import { ThemePresets } from "@/app/themes/components/theme-presets";
import { THEME_BUILDER_PAGE_ID } from "@/app/themes/constants";
import type { ThemeVariableKey } from "@/app/themes/constants";

// Bridge imports (local hooks)
import { useBridgeSync } from "./hooks/use-bridge-sync";
import { useScopedThemeCss } from "./hooks/use-scoped-theme-css";
import { usePresence } from "./hooks/use-presence";
import { useRPCHandler } from "./hooks/use-rpc-handler";
import { useUndo } from "./hooks/use-undo";
import { radiusIdToPx, pxToRadiusId } from "./utils/theme-convert";
import {
  hasStoredDesignSession,
  rememberDesignSession,
  resolveDesignThemeMode,
} from "./utils/workspace-state";

// Components
import { WorkspaceHeader } from "./components/workspace-header";
import { ExportPanel } from "./components/export-panel";
import { SessionList } from "./components/session-list";
import { TemplatePicker } from "./components/template-picker";
import { ConnectDialog } from "./components/connect-dialog";

// ---------------------------------------------------------------------------
// Session storage helpers for caching last spec
// ---------------------------------------------------------------------------

function cacheSpec(sessionId: string, spec: unknown) {
  try {
    sessionStorage.setItem(`bridge:spec:${sessionId}`, JSON.stringify(spec));
  } catch {
    // sessionStorage may be full or unavailable
  }
}

function getCachedSpec(sessionId: string): unknown | null {
  try {
    const raw = sessionStorage.getItem(`bridge:spec:${sessionId}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Inner workspace (needs useSearchParams wrapped in Suspense)
// ---------------------------------------------------------------------------

function DesignWorkspaceInner() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session");
  const showConnect = searchParams.get("connect") === "1";
  const apiBase =
    searchParams.get("api") ||
    process.env.NEXT_PUBLIC_BRIDGE_URL ||
    "https://aa-prototyper-bridge.fly.dev";
  const bridgeUrl = apiBase.startsWith("http") ? apiBase : `https://${apiBase}`;

  // Theme state (synced via URL query params)
  const [themeState, setThemeState] = useThemeState();
  const hasExplicitMode = searchParams.get("mode") !== null;
  const { setTheme, theme, resolvedTheme } = useTheme();
  const canvasMode = resolveDesignThemeMode(
    themeState.mode,
    theme,
    resolvedTheme,
    hasExplicitMode,
  );
  const effectiveThemeState = useMemo(
    () => ({ ...themeState, mode: canvasMode }),
    [themeState, canvasMode],
  );
  const handleShuffle = useRandomizeVariables(themeState, setThemeState);

  const generatedThemeCSS = useMemo(
    () =>
      generateThemeCSS({
        hue: themeState.hue,
        chroma: themeState.chroma,
        lightness: themeState.lightness,
        grayChroma: themeState.grayChroma,
        radius: radiusIdToPx(themeState.radius),
        font: themeState.font,
      }),
    [
      themeState.hue,
      themeState.chroma,
      themeState.lightness,
      themeState.grayChroma,
      themeState.radius,
      themeState.font,
    ],
  );

  // Sync builder mode to global theme so the site header follows
  useEffect(() => {
    if (!resolvedTheme && !hasExplicitMode) return;
    setTheme(canvasMode);
  }, [canvasMode, hasExplicitMode, resolvedTheme, setTheme]);

  // Panel state
  const [exportOpen, setExportOpen] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [hasLocalSessionRecord, setHasLocalSessionRecord] = useState(false);

  // Viewport state
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">(
    "desktop",
  );
  const viewportWidths = {
    desktop: "100%",
    tablet: "768px",
    mobile: "375px",
  };

  // Handle remote theme changes (from Claude or other viewers)
  const handleRemoteTheme = useCallback(
    (remote: {
      hue: number;
      chroma: number;
      lightness?: number;
      grayChroma: number;
      radius: number;
      font?: string;
    }) => {
      setThemeState({
        hue: remote.hue,
        chroma: remote.chroma,
        lightness: remote.lightness ?? themeState.lightness,
        grayChroma: remote.grayChroma,
        radius: pxToRadiusId(remote.radius),
        ...(remote.font ? { font: remote.font } : {}),
      });
    },
    [setThemeState, themeState.lightness],
  );

  // Bridge sync
  const { spec, themeCSS, meta, connected, synced, provider, ydoc } =
    useBridgeSync(sessionId, bridgeUrl, {
      onRemoteThemeChange: handleRemoteTheme,
    });

  useEffect(() => {
    setHasLocalSessionRecord(
      sessionId ? hasStoredDesignSession(sessionId, bridgeUrl) : false,
    );
  }, [bridgeUrl, sessionId]);

  useEffect(() => {
    if (meta?.id) {
      rememberDesignSession(meta, bridgeUrl);
      setHasLocalSessionRecord(true);
    }
  }, [bridgeUrl, meta]);

  useScopedThemeCss(
    sessionId ? themeCSS || generatedThemeCSS : generatedThemeCSS,
  );

  const { agents } = usePresence(provider);
  const { canUndo, canRedo, undo, redo } = useUndo(ydoc);

  // Write local theme slider changes to Y.Doc
  useEffect(() => {
    if (!ydoc || !synced) return;
    const yTheme = ydoc.getMap("theme");
    const yThemeCSS = ydoc.getText("themeCSS");
    const nextTheme = {
      hue: themeState.hue,
      chroma: themeState.chroma,
      lightness: themeState.lightness,
      grayChroma: themeState.grayChroma,
      radius: radiusIdToPx(themeState.radius),
      font: themeState.font,
    };
    const currentTheme = {
      hue: yTheme.get("hue") as number | undefined,
      chroma: yTheme.get("chroma") as number | undefined,
      lightness: yTheme.get("lightness") as number | undefined,
      grayChroma: yTheme.get("grayChroma") as number | undefined,
      radius: yTheme.get("radius") as number | undefined,
      font: yTheme.get("font") as string | undefined,
    };
    const themeChanged =
      currentTheme.hue !== nextTheme.hue ||
      currentTheme.chroma !== nextTheme.chroma ||
      currentTheme.lightness !== nextTheme.lightness ||
      currentTheme.grayChroma !== nextTheme.grayChroma ||
      currentTheme.radius !== nextTheme.radius ||
      currentTheme.font !== nextTheme.font;
    const cssChanged = yThemeCSS.toString() !== generatedThemeCSS;

    if (!themeChanged && !cssChanged) return;

    ydoc.transact(() => {
      yTheme.set("hue", nextTheme.hue);
      yTheme.set("chroma", nextTheme.chroma);
      yTheme.set("lightness", nextTheme.lightness);
      yTheme.set("grayChroma", nextTheme.grayChroma);
      yTheme.set("radius", nextTheme.radius);
      if (nextTheme.font) {
        yTheme.set("font", nextTheme.font);
      } else {
        yTheme.delete("font");
      }
      if (yThemeCSS.length > 0) {
        yThemeCSS.delete(0, yThemeCSS.length);
      }
      yThemeCSS.insert(0, generatedThemeCSS);
    }, "local");
  }, [
    themeState.hue,
    themeState.chroma,
    themeState.lightness,
    themeState.grayChroma,
    themeState.radius,
    themeState.font,
    ydoc,
    synced,
    generatedThemeCSS,
  ]);

  // Cache spec in sessionStorage when it changes
  useEffect(() => {
    if (sessionId && spec) {
      cacheSpec(sessionId, spec);
    }
  }, [sessionId, spec]);

  // Determine display spec: use live spec, or fall back to cached
  const displaySpec =
    spec || (sessionId ? (getCachedSpec(sessionId) as typeof spec) : null);

  // RPC handler for bridge server requests
  useRPCHandler(provider, displaySpec);

  // Component count from spec
  const elementCount = displaySpec
    ? Object.keys(displaySpec.elements).length
    : 0;

  // Keyboard shortcuts
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      switch (e.key.toLowerCase()) {
        case "r":
          e.preventDefault();
          handleShuffle();
          break;
        case "s":
        case "e":
          e.preventDefault();
          setExportOpen((v) => !v);
          break;
        case "m":
          e.preventDefault();
          setThemeState({ mode: canvasMode === "light" ? "dark" : "light" });
          break;
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [canvasMode, handleShuffle, setThemeState]);

  return (
    <TooltipProvider delay={300}>
      {/* Entrance animations for streamed elements */}
      <style>{`
        #theme-builder-content [data-slot] {
          transition: opacity 0.3s var(--ease-out-fluid, ease-out), transform 0.3s var(--ease-out-fluid, ease-out);
        }

        @starting-style {
          #theme-builder-content [data-slot] {
            opacity: 0;
            transform: translateY(4px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          #theme-builder-content [data-slot] {
            transition: none;
          }
        }
      `}</style>

      <div
        id={THEME_BUILDER_PAGE_ID}
        data-theme={effectiveThemeState.mode}
        className={`fixed inset-x-0 bottom-0 top-14 z-50 flex flex-col overflow-hidden bg-surface-secondary ${effectiveThemeState.mode === "dark" ? "dark" : ""}`}
      >
        {/* Zone 1: Toolbar */}
        <div className="shrink-0 bg-surface-secondary px-4 sm:px-6">
          <WorkspaceHeader
            sessionId={sessionId}
            bridgeUrl={bridgeUrl}
            meta={meta}
            elementCount={elementCount}
            spec={displaySpec}
            canUndo={canUndo}
            canRedo={canRedo}
            undo={undo}
            redo={redo}
            onExport={() => setExportOpen((v) => !v)}
            exportOpen={exportOpen}
            agents={agents}
            connected={connected && hasLocalSessionRecord}
            viewport={viewport}
            onViewportChange={setViewport}
          />
        </div>

        {/* Zone 2: Sidebar + Canvas */}
        <div className="flex flex-1 min-h-0">
          {/* Left sidebar — theme controls (desktop only) */}
          <aside className="max-md:hidden w-56 shrink-0 overflow-y-auto bg-surface-secondary p-4 lg:w-64">
            <ThemeSidebar
              state={effectiveThemeState}
              setState={setThemeState}
              onShuffle={handleShuffle}
            />
          </aside>

          {/* Canvas area */}
          <div className="relative flex-1 min-h-0 overflow-y-auto overflow-x-hidden p-2 sm:p-4">
            <div
              id="theme-builder-content"
              data-theme={effectiveThemeState.mode}
              data-slot="preview-content"
              style={{ maxWidth: viewportWidths[viewport] }}
              className={cn(
                "@container/preview mx-auto w-full font-sans",
                "bg-background rounded-[16px] border border-border shadow-surface",
                "px-4 py-8 pb-24 sm:px-6 sm:py-8 sm:pb-8",
                "transition-[max-width] duration-300 ease-out-fluid motion-reduce:transition-none",
                viewport === "desktop" ? "max-w-5xl" : "",
              )}
            >
              {!sessionId ? (
                <>
                  <div className="mx-auto max-w-3xl space-y-6">
                    <TemplatePicker
                      bridgeUrl={bridgeUrl}
                      onSessionCreated={() => {}}
                    />
                    <SessionList bridgeUrl={bridgeUrl} />
                  </div>
                  <div className="mt-10 border-t border-border/50 pt-10">
                    <PreviewContainer />
                  </div>
                </>
              ) : !connected && !displaySpec ? (
                <div className="mx-auto flex max-w-md flex-col items-center py-16 text-center">
                  <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-destructive/10">
                    <Unplug className="size-5 text-destructive" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Connection Error
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Unable to connect to the canvas server at{" "}
                    <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                      {bridgeUrl}
                    </code>
                  </p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    Make sure the canvas server is running and accessible.
                  </p>
                </div>
              ) : !displaySpec ? (
                <div className="space-y-6">
                  <div className="space-y-3">
                    <Skeleton className="h-6 w-48" />
                    <Skeleton className="h-4 w-72" />
                  </div>
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                  <div className="flex gap-3">
                    <Skeleton className="h-10 w-32" />
                    <Skeleton className="h-10 w-32" />
                  </div>
                </div>
              ) : (
                <div className="min-w-0 overflow-x-auto">
                  <Renderer
                    spec={displaySpec}
                    registry={prototyperComponents}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile dock — visible only on small screens */}
        <div className="md:hidden">
          <ControlDock
            state={effectiveThemeState}
            setState={setThemeState}
            onShuffle={handleShuffle}
            onOpenMobileSheet={() => setMobileSheetOpen(true)}
          />
        </div>

        {/* Zone 3: Overlay panels */}
        <ExportPanel
          open={exportOpen}
          onClose={() => setExportOpen(false)}
          bridgeUrl={bridgeUrl}
          sessionId={sessionId}
          themeState={effectiveThemeState}
        />
        <MobileControls
          open={mobileSheetOpen}
          onOpenChange={setMobileSheetOpen}
          state={effectiveThemeState}
          setState={setThemeState}
        />
      </div>

      {showConnect && <ConnectDialog bridgeUrl={bridgeUrl} />}
    </TooltipProvider>
  );
}

// ── Theme sidebar (desktop) ─────────────────────────────────────────────────

function ThemeSidebar({
  state,
  setState,
  onShuffle,
}: {
  state: ThemeState;
  setState: SetThemeState;
  onShuffle: () => void;
}) {
  const toggleLock = useCallback(
    (key: ThemeVariableKey) => {
      setState((prev) => {
        const current = prev.lockedVariables;
        const next = current.includes(key)
          ? current.filter((k) => k !== key)
          : [...current, key];
        return { lockedVariables: next };
      });
    },
    [setState],
  );

  return (
    <div className="space-y-6">
      {/* Color */}
      <AccentColorSelector
        hue={state.hue}
        chroma={state.chroma}
        lightness={state.lightness}
        onHueChange={(hue) => setState({ hue })}
        onChromaChange={(chroma) => setState({ chroma })}
        onLightnessChange={(lightness) => setState({ lightness })}
        lockedVariables={state.lockedVariables}
        onToggleLock={toggleLock}
      />

      <BaseColorSlider
        grayChroma={state.grayChroma}
        hue={state.hue}
        onChange={(grayChroma) => setState({ grayChroma })}
        lockedVariables={state.lockedVariables}
        onToggleLock={toggleLock}
      />

      {/* Shape & Type */}
      <div className="space-y-3 border-t border-border/50 pt-5">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-medium text-muted-foreground">
            Radius
          </label>
          <div className="w-32">
            <RadiusSelector
              label="Radius"
              value={state.radius}
              onChange={(radius) => setState({ radius })}
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <label className="text-[11px] font-medium text-muted-foreground">
            Typography
          </label>
          <div className="w-32">
            <FontSelector
              value={state.font}
              onChange={(font) => setState({ font })}
            />
          </div>
        </div>
      </div>

      {/* Presets */}
      <div className="border-t border-border/50 pt-5">
        <ThemePresets state={state} setState={setState} />
      </div>

      {/* Shuffle */}
      <Button
        variant="outline"
        size="sm"
        className="w-full"
        onClick={onShuffle}
      >
        <Shuffle className="mr-2 size-3.5" />
        Shuffle
      </Button>
    </div>
  );
}

export default function DesignWorkspace() {
  return (
    <Suspense>
      <DesignWorkspaceInner />
    </Suspense>
  );
}
