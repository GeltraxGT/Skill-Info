"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { useRouter as useNextRouter } from "next/navigation";
import { Check, Copy, X } from "lucide-react";
import { useMode } from "@/components/mode-provider";
import { getCachedText, setCachedText } from "@/lib/client-text-cache";
import { toMachineEndpointPath } from "@/lib/machine-paths";
import { cn } from "@/lib/utils";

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

function buildDefaultTitle(pathname: string): string {
  if (pathname === "/") return "Home";
  return pathname.replace(/^\//, "");
}

/* ---------------------------------- */
/*  Linked text (clickable URLs)      */
/* ---------------------------------- */

const LINK_PATTERN =
  /\[([^\]]+)\]\((\/[^\s)]+)\)|(?<![(\[])(https?:\/\/[^\s<>)\]]+)/g;

function MachineLinkedText({ text }: { text: string }) {
  const router = useNextRouter();
  const { mode } = useMode();

  const parts = React.useMemo(() => {
    const result: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    const regex = new RegExp(LINK_PATTERN.source, LINK_PATTERN.flags);
    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        result.push(text.slice(lastIndex, match.index));
      }

      const label = match[1] || match[0];
      const href = match[2] || match[0];
      const isInternal = href.startsWith("/");

      result.push(
        <a
          key={match.index}
          href={isInternal ? `${href}?view=machine` : href}
          onClick={
            isInternal
              ? (e) => {
                  e.preventDefault();
                  router.push(`${href}?view=machine`);
                }
              : undefined
          }
          target={isInternal ? undefined : "_blank"}
          rel={isInternal ? undefined : "noopener noreferrer"}
          className="text-machine-fg underline decoration-machine-fg-subtle/40 underline-offset-2 transition-colors duration-150 ease-smooth hover-only:hover:text-machine-inverse hover-only:hover:decoration-machine-inverse/40"
        >
          {label}
        </a>,
      );
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      result.push(text.slice(lastIndex));
    }

    return result;
  }, [text, router, mode]);

  return <>{parts}</>;
}

/* ---------------------------------- */
/*  Surface                           */
/* ---------------------------------- */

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
      className={cn(
        "fixed inset-0 z-[70] flex flex-col bg-machine-bg font-mono text-machine-fg",
        "transition-[opacity,transform] duration-250 ease-out-fluid",
        "data-[state=entering]:opacity-0 data-[state=entering]:scale-[0.99]",
        "data-[state=visible]:opacity-100 data-[state=visible]:scale-100",
        "data-[state=hiding]:opacity-0 data-[state=hiding]:scale-[0.99] data-[state=hiding]:pointer-events-none data-[state=hiding]:duration-150 data-[state=hiding]:[transition-timing-function:var(--ease-in-quart)]",
        "motion-reduce:transition-none",
      )}
    >
      {children}
    </div>
  );
}

/* ---------------------------------- */
/*  Header bar                        */
/* ---------------------------------- */

function MachineHeader({
  pathname,
  onCopy,
  copyState,
  copyDisabled,
}: {
  pathname: string;
  onCopy: () => void;
  copyState: "idle" | "copied";
  copyDisabled: boolean;
}) {
  const { setMode } = useMode();

  const actionClass =
    "inline-flex size-8 items-center justify-center rounded-lg text-machine-fg-subtle transition-[color,background-color] duration-150 ease-smooth hover-only:hover:text-machine-fg hover-only:hover:bg-machine-panel-raised motion-reduce:transition-none";

  return (
    <header
      data-slot="machine-header"
      className="flex items-center gap-3 px-5 py-3 sm:px-8"
    >
      {/* Close */}
      <button
        onClick={() => setMode("human")}
        className={actionClass}
        aria-label="Exit machine view"
        title="Exit (Shift+M)"
      >
        <X className="size-4" />
      </button>

      {/* Path */}
      <span className="min-w-0 flex-1 truncate text-sm text-machine-fg-subtle">
        /{pathname === "/" ? "" : pathname.slice(1)}
      </span>

      {/* Copy */}
      <button
        onClick={onCopy}
        disabled={copyDisabled}
        className={cn(actionClass, "disabled:opacity-30")}
        aria-label="Copy content"
        title="Copy to clipboard"
      >
        {copyState === "copied" ? (
          <Check className="size-4" />
        ) : (
          <Copy className="size-4" />
        )}
      </button>
    </header>
  );
}

/* ---------------------------------- */
/*  Content viewport                  */
/* ---------------------------------- */

function MachineViewport({
  text,
  loading,
  error,
}: {
  text: string;
  loading: boolean;
  error: boolean;
}) {
  return (
    <main className="flex-1 overflow-y-auto px-5 pb-12 sm:px-8">
      <div className="mx-auto w-full max-w-[76ch]">
        <section
          className="py-4"
          style={{
            fontSize: "var(--machine-font-size-base)",
            lineHeight: "var(--machine-line-height-base)",
          }}
        >
          {loading ? (
            <div className="flex items-center gap-2 py-8 text-sm text-machine-fg-subtle">
              <div className="size-3.5 animate-spin rounded-full border-2 border-machine-fg-subtle border-t-transparent" />
              Loading...
            </div>
          ) : error ? (
            <p className="py-8 text-sm text-machine-fg-subtle">
              Failed to load machine content for this route.
            </p>
          ) : (
            <pre className="whitespace-pre-wrap break-words text-machine-fg-muted">
              <MachineLinkedText text={text} />
            </pre>
          )}
        </section>
      </div>
    </main>
  );
}

/* ---------------------------------- */
/*  Footer                            */
/* ---------------------------------- */

function MachineFooter({
  contentType,
  generatedAt,
}: {
  contentType: string;
  generatedAt: string;
}) {
  if (!contentType) return null;

  return (
    <footer
      data-slot="machine-footer"
      className="px-5 py-2.5 text-[0.7rem] text-machine-fg-subtle/60 sm:px-8"
    >
      <div className="mx-auto w-full max-w-[76ch] truncate">
        {contentType}
        {generatedAt ? ` — ${generatedAt}` : ""}
      </div>
    </footer>
  );
}

/* ---------------------------------- */
/*  Shell (main export)               */
/* ---------------------------------- */

export function MachineShell({ state }: MachineShellProps) {
  const pathname = usePathname();
  const machineEndpoint = React.useMemo(
    () => toMachineEndpointPath(pathname),
    [pathname],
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

  return (
    <MachineSurface state={phase}>
      <MachineHeader
        pathname={pathname}
        onCopy={handleCopy}
        copyState={copyState}
        copyDisabled={loading || error || !doc.text}
      />
      <MachineViewport text={doc.text} loading={loading} error={error} />
      <MachineFooter
        contentType={doc.contentType}
        generatedAt={doc.generatedAt}
      />
    </MachineSurface>
  );
}
