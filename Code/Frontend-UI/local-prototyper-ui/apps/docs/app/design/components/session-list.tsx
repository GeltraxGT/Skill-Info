"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/ui/card";
import { Button } from "@/registry/ui/button";
import { Badge } from "@/registry/ui/badge";
import { Skeleton } from "@/registry/ui/skeleton";
import { Zap, Plus, Unplug, Layers } from "lucide-react";
import {
  buildDesignSessionSearch,
  forgetDesignSession,
  getStoredDesignSessions,
  rememberDesignSession,
} from "../utils/workspace-state";

interface SessionMeta {
  id: string;
  name: string;
  description: string;
  revision: number;
  createdAt: string;
  updatedAt: string;
}

interface SessionListProps {
  bridgeUrl: string;
}

export function SessionList({ bridgeUrl }: SessionListProps) {
  const router = useRouter();
  const [sessions, setSessions] = useState<SessionMeta[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [creating, setCreating] = useState(false);

  const fetchSessions = useCallback(async () => {
    const stored = getStoredDesignSessions(bridgeUrl);

    if (stored.length === 0) {
      setSessions([]);
      setError(false);
      setLoading(false);
      return;
    }

    try {
      const settled = await Promise.allSettled(
        stored.map(async (session) => {
          const res = await fetch(`${bridgeUrl}/api/sessions/${session.id}`);
          if (res.status === 404) {
            forgetDesignSession(session.id, bridgeUrl);
            return null;
          }
          if (!res.ok) throw new Error("Failed to fetch session metadata");
          const data = await res.json();
          const meta = data?.session as SessionMeta | undefined;
          if (meta?.id) {
            rememberDesignSession(meta, bridgeUrl);
            return meta;
          }
          return session as SessionMeta;
        }),
      );

      const nextSessions = settled
        .map((result, index) =>
          result.status === "fulfilled" ? result.value : stored[index],
        )
        .filter((session): session is SessionMeta => Boolean(session?.id));

      setSessions(nextSessions);
      setError(false);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [bridgeUrl]);

  useEffect(() => {
    fetchSessions();
  }, [fetchSessions]);

  // Refresh on window focus
  useEffect(() => {
    function handleFocus() {
      fetchSessions();
    }
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, [fetchSessions]);

  const createSession = useCallback(async () => {
    setCreating(true);
    try {
      const res = await fetch(`${bridgeUrl}/api/sessions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Untitled" }),
      });
      if (!res.ok) return;
      const data = await res.json();
      const session = data?.session;
      if (session?.id) {
        rememberDesignSession(session, bridgeUrl);
        router.push(
          `/design?${buildDesignSessionSearch(session.id, bridgeUrl)}`,
        );
      }
    } catch {
      // Bridge may be unreachable
    } finally {
      setCreating(false);
    }
  }, [bridgeUrl, router]);

  // Loading state
  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="rounded-lg border border-border p-4">
            <div className="space-y-2">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-4 w-64" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Bridge unreachable
  if (error) {
    return (
      <Card>
        <CardHeader>
          <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-destructive/10">
            <Unplug className="size-5 text-destructive" />
          </div>
          <CardTitle>Bridge server is not running</CardTitle>
          <CardDescription>
            Start the bridge server to create and manage design sessions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <code className="block rounded-lg bg-muted px-4 py-3 text-sm font-medium">
            pnpm dev
          </code>
          <p className="mt-3 text-xs text-muted-foreground">
            The bridge server runs alongside the docs site and provides
            real-time sync between local agents and the browser.
          </p>
        </CardContent>
      </Card>
    );
  }

  // Empty state
  if (sessions.length === 0) {
    return (
      <Card>
        <CardHeader>
          <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10">
            <Zap className="size-5 text-primary" />
          </div>
          <CardTitle>No sessions yet</CardTitle>
          <CardDescription>
            Sessions are saved in this browser after you create or open them.
            Use{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-medium">
              design_create
            </code>{" "}
            from Claude Code, Cursor, Codex, or another MCP-capable agent to
            start a live design session, or create one manually.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={createSession} disabled={creating}>
            <Plus className="mr-2 size-4" />
            {creating ? "Creating..." : "Create new session"}
          </Button>
        </CardContent>
      </Card>
    );
  }

  // Session list
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {sessions.length} session{sessions.length !== 1 ? "s" : ""}
        </p>
        <Button
          size="sm"
          variant="outline"
          onClick={createSession}
          disabled={creating}
        >
          <Plus className="mr-2 size-3.5" />
          {creating ? "Creating..." : "New session"}
        </Button>
      </div>

      <div className="grid gap-2">
        {sessions.map((session) => (
          <button
            key={session.id}
            type="button"
            onClick={() =>
              router.push(
                `/design?${buildDesignSessionSearch(session.id, bridgeUrl)}`,
              )
            }
            className="group flex w-full min-w-0 items-start gap-4 overflow-hidden rounded-lg border border-border bg-surface p-4 text-left transition-colors duration-150 ease-smooth motion-reduce:transition-none hover-only:hover:bg-surface-secondary focus-visible:focus-ring no-highlight"
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <Layers className="size-4 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h3 className="truncate text-sm font-medium text-foreground">
                  {session.name || session.id.slice(0, 8)}
                </h3>
                <Badge variant="secondary" className="shrink-0 text-[10px]">
                  r{session.revision}
                </Badge>
              </div>
              {session.description && (
                <p className="mt-0.5 truncate text-sm text-muted-foreground">
                  {session.description}
                </p>
              )}
              <p className="mt-1 text-xs text-muted-foreground">
                Updated{" "}
                {new Date(session.updatedAt).toLocaleString(undefined, {
                  month: "short",
                  day: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
