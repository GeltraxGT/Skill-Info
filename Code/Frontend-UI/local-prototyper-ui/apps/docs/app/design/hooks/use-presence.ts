"use client";

import { useState, useEffect } from "react";
import type { HocuspocusProvider } from "@hocuspocus/provider";

export interface AgentPresence {
  agentId: string;
  status: "idle" | "thinking" | "working" | "done" | "error";
  summary?: string;
  name?: string;
  color?: string;
  lastActivity: number;
}

export function usePresence(provider: HocuspocusProvider | null): {
  agents: AgentPresence[];
  viewerCount: number;
} {
  const [agents, setAgents] = useState<AgentPresence[]>([]);
  const [viewerCount, setViewerCount] = useState(0);

  useEffect(() => {
    if (!provider) return;

    const awareness = provider.awareness;
    if (!awareness) return;

    function sync() {
      const states = Array.from(awareness!.getStates().values()) as Array<
        Record<string, unknown>
      >;
      const agentStates: AgentPresence[] = [];
      let viewers = 0;

      for (const state of states) {
        if (state.isAgent) {
          agentStates.push({
            agentId: (state.agentId as string) || "unknown",
            status: (state.status as AgentPresence["status"]) || "idle",
            summary: state.summary as string | undefined,
            name: state.name as string | undefined,
            color: state.color as string | undefined,
            lastActivity: (state.lastActivity as number) || Date.now(),
          });
        } else {
          viewers++;
        }
      }

      setAgents(agentStates);
      setViewerCount(viewers);
    }

    awareness.on("change", sync);
    sync(); // initial

    return () => {
      awareness.off("change", sync);
    };
  }, [provider]);

  return { agents, viewerCount };
}
