"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Copy, Check, Loader2 } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Dialog, DialogContent, DialogClose } from "@/registry/ui/dialog";
import {
  buildDesignSessionSearch,
  rememberDesignSession,
} from "../utils/workspace-state";
import { buildAgentPrompt } from "../utils/agent-prompt";

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

interface ConnectDialogProps {
  bridgeUrl: string;
}

export function ConnectDialog({ bridgeUrl }: ConnectDialogProps) {
  const router = useRouter();
  const [open, setOpen] = useState(true);
  const [copied, setCopied] = useState(false);
  const [sessionUrl, setSessionUrl] = useState<string | null>(null);
  const [creating, setCreating] = useState(true);

  // Try to create a session on mount
  useEffect(() => {
    let cancelled = false;

    async function tryCreateSession() {
      try {
        const healthRes = await fetch(`${bridgeUrl}/health`, {
          signal: AbortSignal.timeout(2000),
        });
        if (!healthRes.ok) throw new Error("Bridge not running");

        const res = await fetch(`${bridgeUrl}/api/sessions`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: "Live Canvas" }),
        });

        if (!res.ok) throw new Error("Failed to create session");
        const data = await res.json();
        const session = data?.session;

        if (!cancelled && session?.id) {
          rememberDesignSession(session, bridgeUrl);
          const search = buildDesignSessionSearch(session.id, bridgeUrl);
          const url = `${window.location.origin}/design?${search}`;
          setSessionUrl(url);
          // Navigate to the session (keeps dialog open)
          router.replace(
            `/design?${buildDesignSessionSearch(session.id, bridgeUrl, {
              connect: "1",
            })}`,
          );
        }
      } catch {
        // Bridge not running — that's fine, show install prompt
      } finally {
        if (!cancelled) setCreating(false);
      }
    }

    void tryCreateSession();
    return () => {
      cancelled = true;
    };
  }, [bridgeUrl, router]);

  const agentCode = buildAgentPrompt(sessionUrl);

  const copyCode = useCallback(() => {
    void navigator.clipboard.writeText(agentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [agentCode]);

  const handleClose = () => {
    setOpen(false);
    // Remove connect param from URL
    const url = new URL(window.location.href);
    url.searchParams.delete("connect");
    router.replace(url.pathname + url.search);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) handleClose();
      }}
    >
      <DialogContent className="max-w-lg gap-0 p-6 sm:p-8">
        <span className="inline-flex w-fit items-center rounded-full border border-border bg-surface-secondary px-3 py-1 font-mono text-[11px] tracking-[-0.02em] text-muted-foreground">
          Works with your coding agent
        </span>

        <h2 className="mt-4 text-xl font-semibold text-foreground sm:text-2xl">
          Bring your agent into this canvas
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Your Claude Code, Codex, Cursor, or any other agent can build UI with
          you here. Copy one prompt that{" "}
          {sessionUrl
            ? "connects your agent to this canvas."
            : "installs the MCP server and opens a Live Canvas."}
        </p>

        {creating ? (
          <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-border bg-surface-secondary p-8 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" />
            Connecting to canvas server...
          </div>
        ) : (
          <div className="mt-5 rounded-xl border border-border bg-surface-secondary p-4">
            <pre className="max-h-48 overflow-y-auto whitespace-pre-wrap font-mono text-[13px] leading-6 text-foreground">
              {agentCode}
            </pre>
          </div>
        )}

        {sessionUrl && (
          <p className="mt-3 text-xs text-muted-foreground">
            Canvas session created — your agent will join this same session.
          </p>
        )}

        {!creating && !sessionUrl && (
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            The canvas server isn&apos;t running yet. This prompt will install
            it and create a session automatically.
          </p>
        )}

        <Button
          size="lg"
          className="mt-5 w-full"
          onClick={copyCode}
          disabled={creating}
        >
          {copied ? (
            <Check className="mr-2 size-4" />
          ) : (
            <Copy className="mr-2 size-4" />
          )}
          {copied ? "Copied for your agent" : "Copy for agent"}
        </Button>

        <DialogClose
          render={
            <button
              type="button"
              onClick={handleClose}
              className="mt-3 w-full text-center text-sm text-muted-foreground underline decoration-border underline-offset-4 transition-colors duration-150 ease-smooth hover-only:hover:text-foreground hover-only:hover:decoration-foreground"
            >
              Skip
            </button>
          }
        />

        <p className="mt-4 text-center text-xs text-muted-foreground">
          Or read the{" "}
          <Link
            href="/docs/agent-setup"
            className="text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 ease-smooth hover-only:hover:decoration-foreground"
          >
            full setup guide
          </Link>{" "}
          for manual installation.
        </p>
      </DialogContent>
    </Dialog>
  );
}
