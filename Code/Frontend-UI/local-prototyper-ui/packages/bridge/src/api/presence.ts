// =============================================================================
// REST Handler — Presence Updates with Lifecycle
// =============================================================================

import type { Hocuspocus } from "@hocuspocus/server";
import { hasSession } from "./sessions.js";

// In-memory presence store: sessionId → { agentId → presence data }
const presenceStore = new Map<string, Map<string, PresenceData>>();

// Cleanup interval handle
let cleanupTimer: ReturnType<typeof setInterval> | null = null;

// Hocuspocus reference for broadcasting
let hocuspocusRef: Hocuspocus | null = null;

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface PresenceData {
  agentId: string;
  name?: string;
  cursor?: { elementKey: string };
  status?: string;
  updatedAt: number; // Date.now() — monotonic timestamp for timer math
}

export interface UpdatePresenceBody {
  agentId: string;
  name?: string;
  cursor?: { elementKey: string };
  status?: string;
}

export interface UpdatePresenceResponse {
  ok: true;
  presence: Record<string, PresenceData>;
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const CLEANUP_INTERVAL_MS = 10_000;
const IDLE_THRESHOLD_MS = 30_000;
const REMOVE_THRESHOLD_MS = 120_000;

// ---------------------------------------------------------------------------
// Hocuspocus reference
// ---------------------------------------------------------------------------

export function setHocuspocus(hp: Hocuspocus): void {
  hocuspocusRef = hp;
}

// ---------------------------------------------------------------------------
// Broadcast helper
// ---------------------------------------------------------------------------

function broadcastPresence(sessionId: string): void {
  if (!hocuspocusRef) return;

  const sessionPresence = presenceStore.get(sessionId);
  const presence: Record<string, PresenceData> = {};
  if (sessionPresence) {
    sessionPresence.forEach((v, k) => {
      presence[k] = v;
    });
  }

  const payload = JSON.stringify({
    type: "presence.update",
    sessionId,
    presence,
  });

  const doc = hocuspocusRef.documents.get(sessionId);
  if (doc) {
    doc.getConnections().forEach((connection) => {
      try {
        connection.sendStateless(payload);
      } catch {
        // Connection may have closed
      }
    });
  }
}

// ---------------------------------------------------------------------------
// POST /api/sessions/:id/presence
// ---------------------------------------------------------------------------

export function handleUpdatePresence(
  id: string,
  body: UpdatePresenceBody,
): UpdatePresenceResponse | null {
  if (!hasSession(id)) return null;

  if (!presenceStore.has(id)) {
    presenceStore.set(id, new Map());
  }
  const sessionPresence = presenceStore.get(id)!;

  sessionPresence.set(body.agentId, {
    agentId: body.agentId,
    name: body.name,
    cursor: body.cursor,
    status: body.status,
    updatedAt: Date.now(),
  });

  // Return all presence for this session
  const result: Record<string, PresenceData> = {};
  sessionPresence.forEach((v, k) => {
    result[k] = v;
  });

  broadcastPresence(id);

  return { ok: true, presence: result };
}

// ---------------------------------------------------------------------------
// Cleanup loop
// ---------------------------------------------------------------------------

/**
 * Run a single cleanup pass across all sessions.
 * - Entries older than REMOVE_THRESHOLD_MS are removed.
 * - Entries older than IDLE_THRESHOLD_MS are set to "idle" status.
 * Returns the number of entries modified (for testing).
 */
export function runCleanupPass(): number {
  const now = Date.now();
  let modified = 0;

  for (const [sessionId, agents] of presenceStore) {
    let changed = false;

    for (const [agentId, data] of agents) {
      const age = now - data.updatedAt;

      if (age > REMOVE_THRESHOLD_MS) {
        agents.delete(agentId);
        changed = true;
        modified++;
      } else if (age > IDLE_THRESHOLD_MS && data.status !== "idle") {
        data.status = "idle";
        changed = true;
        modified++;
      }
    }

    // Clean up empty sessions
    if (agents.size === 0) {
      presenceStore.delete(sessionId);
    }

    if (changed) {
      broadcastPresence(sessionId);
    }
  }

  return modified;
}

/**
 * Start the periodic cleanup loop.
 */
export function startCleanupLoop(): void {
  if (cleanupTimer) return;
  cleanupTimer = setInterval(runCleanupPass, CLEANUP_INTERVAL_MS);
}

/**
 * Stop the periodic cleanup loop.
 */
export function stopCleanupLoop(): void {
  if (cleanupTimer) {
    clearInterval(cleanupTimer);
    cleanupTimer = null;
  }
}

// ---------------------------------------------------------------------------
// Accessors (for testing)
// ---------------------------------------------------------------------------

/**
 * Get the raw presence store (for testing).
 */
export function getPresenceStore(): Map<string, Map<string, PresenceData>> {
  return presenceStore;
}

// ---------------------------------------------------------------------------
// Cleanup
// ---------------------------------------------------------------------------

/**
 * Clear presence data for a session (called on session delete).
 */
export function clearPresence(id: string): void {
  presenceStore.delete(id);
}
