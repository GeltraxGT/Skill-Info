"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  Check,
  Copy,
  ExternalLink,
  Keyboard,
} from "lucide-react";
import { renderMachineMarkdown } from "./machine-markdown";
import { getCachedText, setCachedText } from "./client-text-cache";
import { ModeToggle } from "./mode-toggle";
import { SegmentedControl, SegmentedControlItem } from "./segmented-control";
import {
  isEditableElementTarget,
  parseMachineRenderMode,
  parseMachineViewMode,
  type MachineRenderMode,
} from "./machine-view";
import { useMachineMode } from "./mode-provider";
import { toMachineEndpointPath } from "../shared/pathname";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

interface MachineShellProps {
  state: "visible" | "hiding";
}

interface MachineShellDocState {
  text: string;
  title: string;
  sourceUrl: string;
  contentType: string;
  generatedAt: string;
}

const EMPTY_DOC_STATE: MachineShellDocState = {
  text: "",
  title: "",
  sourceUrl: "",
  contentType: "",
  generatedAt: "",
};

const MACHINE_FRAME_MAX =
  "max-w-[calc(var(--machine-content-max)+var(--machine-rail-offset)*2)]";
const MACHINE_FRAME_INNER =
  "border-x border-machine-rule px-[var(--machine-rail-offset)]";

function buildDefaultTitle(pathname: string): string {
  if (pathname === "/") return "Home";
  return pathname.replace(/^\//, "");
}

function sourcePathWithHumanView(
  pathname: string,
  searchParams: URLSearchParams,
  viewQueryParam: string,
  formatQueryParam: string,
): string {
  const params = new URLSearchParams(searchParams.toString());
  params.delete(viewQueryParam);
  params.delete(formatQueryParam);
  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}

function MachineSurface({
  state,
  children,
}: {
  state: "entering" | "visible" | "hiding";
  children: React.ReactNode;
}) {
  return (
    <div
      data-slot="machine-shell"
      data-state={state}
      className="fixed inset-0 z-[70] flex flex-col bg-machine-bg font-mono text-machine-fg transition-[opacity,transform] data-[state=entering]:duration-150 data-[state=entering]:ease-out-fluid data-[state=entering]:opacity-0 data-[state=entering]:translate-y-1 data-[state=visible]:duration-150 data-[state=visible]:ease-out-fluid data-[state=visible]:opacity-100 data-[state=visible]:translate-y-0 data-[state=hiding]:duration-100 data-[state=hiding]:opacity-0 data-[state=hiding]:translate-y-1 data-[state=hiding]:pointer-events-none data-[state=hiding]:[transition-timing-function:var(--ease-in-quart)] motion-reduce:transition-none"
    >
      {children}
    </div>
  );
}

interface MachineUtilityBarProps {
  pathname: string;
  machineEndpoint: string;
  sourceHref: string;
  renderMode: MachineRenderMode;
  setRenderMode: (nextMode: MachineRenderMode) => void;
  onCopy: () => void;
  copyState: "idle" | "copied";
  copyDisabled: boolean;
}

function MachineUtilityBar({
  pathname,
  machineEndpoint,
  sourceHref,
  renderMode,
  setRenderMode,
  onCopy,
  copyState,
  copyDisabled,
}: MachineUtilityBarProps) {
  return (
    <header className="border-b border-machine-border bg-machine-panel/95 px-3 py-3 backdrop-blur-sm sm:px-6">
      <div className={cn("mx-auto w-full", MACHINE_FRAME_MAX)}>
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-3 py-0.5",
            MACHINE_FRAME_INNER,
          )}
        >
          <div className="flex min-h-9 min-w-0 items-center gap-3 pr-4">
            <p className="truncate text-[0.76rem] uppercase tracking-[0.12em] text-machine-fg-subtle">
              Machine view
            </p>
            <p className="truncate text-sm text-machine-fg">
              /{pathname === "/" ? "" : pathname.slice(1)}
            </p>
          </div>

          <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
            <SegmentedControl
              value={renderMode}
              size="sm"
              aria-label="Machine render format"
              onValueChange={(value: string) =>
                setRenderMode(value as MachineRenderMode)
              }
              className="h-8 border border-machine-border bg-machine-panel-raised p-0.5"
            >
              <SegmentedControlItem
                value="rendered"
                className="h-6 min-w-[6.6rem] px-2 text-[0.68rem] tracking-wide uppercase text-machine-fg-subtle data-checked:bg-machine-inverse data-checked:text-machine-inverse-fg"
              >
                Rendered
              </SegmentedControlItem>
              <SegmentedControlItem
                value="raw"
                className="h-6 min-w-[4rem] px-2 text-[0.68rem] tracking-wide uppercase text-machine-fg-subtle data-checked:bg-machine-inverse data-checked:text-machine-inverse-fg"
              >
                Raw
              </SegmentedControlItem>
            </SegmentedControl>

            <a
              href={sourceHref}
              className="inline-flex h-7 items-center rounded-md px-2.5 text-[0.68rem] uppercase tracking-wide text-machine-fg-muted transition-[color,background-color,opacity] duration-150 ease-smooth hover-only:hover:bg-machine-panel-raised hover-only:hover:text-machine-fg motion-reduce:transition-none"
              aria-label="Open human page source"
            >
              Source
            </a>
            <a
              href={machineEndpoint}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-7 items-center gap-1 rounded-md px-2.5 text-[0.68rem] uppercase tracking-wide text-machine-fg-muted transition-[color,background-color,opacity] duration-150 ease-smooth hover-only:hover:bg-machine-panel-raised hover-only:hover:text-machine-fg motion-reduce:transition-none"
              aria-label="Open raw machine endpoint"
            >
              Endpoint
              <ExternalLink className="size-3.5" />
            </a>
            <button
              onClick={onCopy}
              disabled={copyDisabled}
              className="inline-flex h-7 items-center gap-1 rounded-md px-2.5 text-[0.68rem] uppercase tracking-wide text-machine-fg-muted transition-[color,background-color,opacity] duration-150 ease-smooth hover-only:hover:bg-machine-panel-raised hover-only:hover:text-machine-fg disabled:opacity-40 motion-reduce:transition-none"
              aria-label="Copy machine text"
            >
              {copyState === "copied" ? (
                <Check className="size-3.5" />
              ) : (
                <Copy className="size-3.5" />
              )}
              {copyState === "copied" ? "Copied" : "Copy"}
            </button>
            <span className="hidden h-7 items-center gap-1 rounded-md border border-machine-border/70 px-2 py-1 text-[0.64rem] text-machine-fg-subtle md:inline-flex">
              <Keyboard className="size-3" />
              Shift+M / R
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

function MachineViewport({
  text,
  loading,
  error,
  warning,
  mode,
  renderedNode,
}: {
  text: string;
  loading: boolean;
  error: boolean;
  warning: string | null;
  mode: MachineRenderMode;
  renderedNode: React.ReactNode;
}) {
  return (
    <main className="flex-1 overflow-y-auto px-3 py-5 sm:px-6 sm:py-6">
      <div className={cn("mx-auto w-full", MACHINE_FRAME_MAX)}>
        <section
          className={cn("py-1", MACHINE_FRAME_INNER)}
          style={{
            fontSize: "var(--machine-font-size-base)",
            lineHeight: "var(--machine-line-height-base)",
          }}
        >
          {warning ? (
            <div className="mb-5 flex items-start gap-2 border border-machine-border bg-machine-panel px-3 py-2 text-sm text-machine-fg-muted">
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-machine-fg-subtle" />
              <p>{warning}</p>
            </div>
          ) : null}

          {loading ? (
            <p className="text-sm text-machine-fg-subtle">
              Loading machine content...
            </p>
          ) : error ? (
            <p className="text-sm text-machine-fg-muted">
              Failed to load machine content for this route.
            </p>
          ) : mode === "raw" ? (
            <pre className="whitespace-pre-wrap break-words text-machine-fg-muted">
              {text}
            </pre>
          ) : (
            <article className="text-machine-fg-muted">{renderedNode}</article>
          )}
        </section>
      </div>
    </main>
  );
}

function MachineMetaFooter({
  contentType,
  generatedAt,
}: {
  contentType: string;
  generatedAt: string;
}) {
  if (!contentType) return null;

  return (
    <footer className="border-t border-machine-border bg-machine-panel px-3 py-2 text-xs text-machine-fg-subtle sm:px-6">
      <div className="mx-auto w-full max-w-[var(--machine-content-max)] truncate">
        type: {contentType}
        {generatedAt ? ` | generated: ${generatedAt}` : ""}
      </div>
    </footer>
  );
}

export function MachineShell({ state }: MachineShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { config } = useMachineMode();

  const machineEndpoint = React.useMemo(
    () => toMachineEndpointPath(pathname, config.machineEndpointBasePath),
    [config.machineEndpointBasePath, pathname],
  );

  const sourceHref = React.useMemo(() => {
    return sourcePathWithHumanView(
      pathname,
      new URLSearchParams(searchParams.toString()),
      config.viewQueryParam,
      config.formatQueryParam,
    );
  }, [config.formatQueryParam, config.viewQueryParam, pathname, searchParams]);

  const queryViewMode = parseMachineViewMode(
    searchParams.get(config.viewQueryParam),
    config.machineViewValue,
  );
  const queryRenderMode = parseMachineRenderMode(
    searchParams.get(config.formatQueryParam),
  );
  const renderMode: MachineRenderMode =
    queryRenderMode ?? config.defaultRenderMode;

  const setRenderMode = React.useCallback(
    (nextMode: MachineRenderMode) => {
      const nextSearchParams = new URLSearchParams(searchParams.toString());
      nextSearchParams.set(config.viewQueryParam, config.machineViewValue);
      nextSearchParams.set(config.formatQueryParam, nextMode);
      const query = nextSearchParams.toString();
      const url = query ? `${pathname}?${query}` : pathname;
      router.replace(url, { scroll: false });
    },
    [config, pathname, router, searchParams],
  );

  const [phase, setPhase] = React.useState<"entering" | "visible" | "hiding">(
    "entering",
  );
  const [doc, setDoc] = React.useState<MachineShellDocState>(EMPTY_DOC_STATE);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(false);
  const [copyState, setCopyState] = React.useState<"idle" | "copied">("idle");
  const copyTimeoutRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    if (state === "hiding") {
      setPhase("hiding");
      return;
    }

    setPhase("entering");
    const frame = requestAnimationFrame(() => setPhase("visible"));
    return () => cancelAnimationFrame(frame);
  }, [state]);

  React.useEffect(() => {
    if (queryViewMode !== "machine") return;
    if (queryRenderMode !== null) return;
    setRenderMode(config.defaultRenderMode);
  }, [config.defaultRenderMode, queryRenderMode, queryViewMode, setRenderMode]);

  React.useEffect(() => {
    const controller = new AbortController();

    async function fetchMachineDoc() {
      setLoading(true);
      setError(false);

      const cachedText = getCachedText(machineEndpoint);
      if (cachedText !== undefined) {
        setDoc({
          text: cachedText,
          title: buildDefaultTitle(pathname),
          sourceUrl: pathname,
          contentType: "",
          generatedAt: "",
        });
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(machineEndpoint, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch machine doc: ${response.status}`);
        }

        const text = await response.text();
        setCachedText(machineEndpoint, text);

        setDoc({
          text,
          title:
            response.headers.get("X-Machine-Title") ||
            buildDefaultTitle(pathname),
          sourceUrl: response.headers.get("X-Machine-Source-Url") || pathname,
          contentType: response.headers.get("X-Machine-Content-Type") || "",
          generatedAt: response.headers.get("X-Machine-Generated-At") || "",
        });
      } catch (fetchError) {
        if (controller.signal.aborted) return;

        console.error(fetchError);
        setError(true);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchMachineDoc();

    return () => {
      controller.abort();
    };
  }, [machineEndpoint, pathname]);

  React.useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.shiftKey || event.metaKey || event.altKey || event.ctrlKey)
        return;
      if (event.key.toLowerCase() !== "r") return;
      if (isEditableElementTarget(event.target)) return;

      event.preventDefault();
      setRenderMode(renderMode === "rendered" ? "raw" : "rendered");
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [renderMode, setRenderMode]);

  React.useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    if (copyState !== "idle" || !doc.text) return;

    try {
      await navigator.clipboard.writeText(doc.text);
      setCopyState("copied");
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = window.setTimeout(() => {
        setCopyState("idle");
        copyTimeoutRef.current = null;
      }, 2000);
    } catch {
      // Ignore clipboard failures silently.
    }
  }

  const renderResult = React.useMemo(
    () => renderMachineMarkdown(doc.text),
    [doc.text],
  );
  const renderError =
    renderMode === "rendered" && !loading && !error ? renderResult.error : null;
  const effectiveMode: MachineRenderMode = renderError ? "raw" : renderMode;
  const warningMessage = renderError
    ? `Rendered mode unavailable for this page, showing raw source instead. ${renderError}`
    : null;

  return (
    <MachineSurface state={phase}>
      <MachineUtilityBar
        pathname={pathname}
        machineEndpoint={machineEndpoint}
        sourceHref={sourceHref}
        renderMode={renderMode}
        setRenderMode={setRenderMode}
        onCopy={handleCopy}
        copyState={copyState}
        copyDisabled={loading || error || !doc.text}
      />
      <MachineViewport
        text={doc.text}
        loading={loading}
        error={error}
        warning={warningMessage}
        mode={effectiveMode}
        renderedNode={renderResult.node}
      />
      <MachineMetaFooter
        contentType={doc.contentType}
        generatedAt={doc.generatedAt}
      />
      <ModeToggle variant="floating" className="z-[80]" />
    </MachineSurface>
  );
}
