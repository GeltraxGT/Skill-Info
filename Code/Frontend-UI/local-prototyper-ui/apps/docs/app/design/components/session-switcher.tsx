"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/ui/select";
import {
  buildSessionSwitchSearch,
  getStoredDesignSessions,
  rememberDesignSession,
} from "../utils/workspace-state";

const toolbarTitleClassName = "truncate text-sm font-semibold text-foreground";

interface SessionInfo {
  id: string;
  name: string;
  description?: string;
  status?: string;
}

interface SessionSwitcherProps {
  currentSessionId: string;
  bridgeUrl: string;
}

export function SessionSwitcher({
  currentSessionId,
  bridgeUrl,
}: SessionSwitcherProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [sessions, setSessions] = useState<SessionInfo[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSessions = useCallback(async () => {
    const stored = getStoredDesignSessions(bridgeUrl);
    if (stored.length === 0) {
      setSessions([]);
      setLoading(false);
      return;
    }

    try {
      const settled = await Promise.allSettled(
        stored.map(async (session) => {
          const res = await fetch(`${bridgeUrl}/api/sessions/${session.id}`);
          if (!res.ok) return session;
          const data = await res.json();
          const meta = data?.session as SessionInfo | undefined;
          if (meta?.id) {
            rememberDesignSession(meta, bridgeUrl);
            return meta;
          }
          return session;
        }),
      );
      setSessions(
        settled
          .map((result, index) =>
            result.status === "fulfilled" ? result.value : stored[index],
          )
          .filter((session): session is SessionInfo => Boolean(session?.id)),
      );
    } catch {
      // Bridge server may be unreachable
    } finally {
      setLoading(false);
    }
  }, [bridgeUrl]);

  // Initial fetch + poll every 30s
  useEffect(() => {
    fetchSessions();
    const interval = setInterval(fetchSessions, 30_000);
    return () => clearInterval(interval);
  }, [fetchSessions]);

  // Refresh on window focus
  useEffect(() => {
    function handleFocus() {
      fetchSessions();
    }
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, [fetchSessions]);

  const handleChange = useCallback(
    (value: string | null) => {
      if (!value || value === currentSessionId) return;
      router.push(`/design?${buildSessionSwitchSearch(searchParams, value)}`);
    },
    [currentSessionId, router, searchParams],
  );

  // Resolve a display name for the current session
  const currentSession = sessions.find((s) => s.id === currentSessionId);
  const currentDisplayName =
    currentSession?.name || currentSessionId.slice(0, 8);

  // If only one session or still loading, just show the name
  if (loading || sessions.length <= 1) {
    return (
      <span className={toolbarTitleClassName}>
        {loading ? "Loading..." : currentDisplayName}
      </span>
    );
  }

  return (
    <Select value={currentSessionId} onValueChange={handleChange}>
      <SelectTrigger
        size="sm"
        className="h-auto w-auto min-w-0 max-w-48 gap-1 border-none bg-transparent px-0 py-0 shadow-none hover-only:hover:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
      >
        <SelectValue
          className={toolbarTitleClassName}
          placeholder="Select session"
        >
          {currentDisplayName}
        </SelectValue>
      </SelectTrigger>
      <SelectContent align="start" alignItemWithTrigger={false}>
        {sessions.map((session) => (
          <SelectItem key={session.id} value={session.id}>
            {session.name || session.id.slice(0, 8)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
