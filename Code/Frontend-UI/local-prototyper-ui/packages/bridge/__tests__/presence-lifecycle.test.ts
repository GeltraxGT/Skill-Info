// =============================================================================
// Tests — Presence Lifecycle (timers, idle, removal)
// =============================================================================

import { describe, it, expect, beforeEach, vi, afterEach } from "vitest";
import {
  handleUpdatePresence,
  clearPresence,
  getPresenceStore,
  runCleanupPass,
  startCleanupLoop,
  stopCleanupLoop,
} from "../src/api/presence.js";
import { getSessionIndex, syncSessionMeta } from "../src/api/sessions.js";

// ---------------------------------------------------------------------------
// Setup — register fake sessions in the index
// ---------------------------------------------------------------------------

beforeEach(() => {
  // Clear presence between tests
  getPresenceStore().clear();

  // Register fake sessions
  syncSessionMeta({
    id: "session-1",
    name: "Session 1",
    description: "",
    revision: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
  syncSessionMeta({
    id: "session-2",
    name: "Session 2",
    description: "",
    revision: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
});

afterEach(() => {
  stopCleanupLoop();
  vi.useRealTimers();

  // Clean up session index
  const sessions = getSessionIndex();
  sessions.delete("session-1");
  sessions.delete("session-2");
});

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("presence: basic operations", () => {
  it("stores and retrieves presence entry", () => {
    const result = handleUpdatePresence("session-1", {
      agentId: "agent-1",
      name: "Claude",
      status: "editing",
    });

    expect(result).not.toBeNull();
    expect(result!.ok).toBe(true);
    expect(result!.presence["agent-1"]).toBeDefined();
    expect(result!.presence["agent-1"].name).toBe("Claude");
    expect(result!.presence["agent-1"].status).toBe("editing");
    expect(typeof result!.presence["agent-1"].updatedAt).toBe("number");
  });

  it("returns null for non-existent session", () => {
    const result = handleUpdatePresence("nonexistent", {
      agentId: "agent-1",
    });
    expect(result).toBeNull();
  });

  it("supports multiple agents per session", () => {
    handleUpdatePresence("session-1", {
      agentId: "agent-1",
      name: "Claude",
      status: "editing",
    });
    const result = handleUpdatePresence("session-1", {
      agentId: "agent-2",
      name: "GPT",
      status: "viewing",
    });

    expect(result!.presence["agent-1"]).toBeDefined();
    expect(result!.presence["agent-2"]).toBeDefined();
    expect(result!.presence["agent-1"].name).toBe("Claude");
    expect(result!.presence["agent-2"].name).toBe("GPT");
  });

  it("update resets updatedAt", () => {
    handleUpdatePresence("session-1", {
      agentId: "agent-1",
      status: "editing",
    });
    const store = getPresenceStore().get("session-1")!;
    const firstUpdate = store.get("agent-1")!.updatedAt;

    // Wait a tick and update again
    const later = firstUpdate + 10;
    vi.useFakeTimers();
    vi.setSystemTime(later);

    handleUpdatePresence("session-1", {
      agentId: "agent-1",
      status: "typing",
    });

    const secondUpdate = store.get("agent-1")!.updatedAt;
    expect(secondUpdate).toBeGreaterThanOrEqual(firstUpdate);
  });

  it("clearPresence removes all agents for session", () => {
    handleUpdatePresence("session-1", { agentId: "agent-1" });
    handleUpdatePresence("session-1", { agentId: "agent-2" });

    clearPresence("session-1");
    expect(getPresenceStore().has("session-1")).toBe(false);
  });
});

describe("presence: cleanup loop", () => {
  it("sets status to idle after 30s", () => {
    vi.useFakeTimers();
    const now = Date.now();

    handleUpdatePresence("session-1", {
      agentId: "agent-1",
      status: "editing",
    });

    // Advance 31 seconds
    vi.setSystemTime(now + 31_000);
    const modified = runCleanupPass();

    expect(modified).toBe(1);
    const store = getPresenceStore().get("session-1")!;
    expect(store.get("agent-1")!.status).toBe("idle");
  });

  it("does NOT set to idle if already idle", () => {
    vi.useFakeTimers();
    const now = Date.now();

    handleUpdatePresence("session-1", {
      agentId: "agent-1",
      status: "idle",
    });

    vi.setSystemTime(now + 31_000);
    const modified = runCleanupPass();

    expect(modified).toBe(0);
    const store = getPresenceStore().get("session-1")!;
    expect(store.get("agent-1")!.status).toBe("idle");
  });

  it("removes entry after 120s", () => {
    vi.useFakeTimers();
    const now = Date.now();

    handleUpdatePresence("session-1", {
      agentId: "agent-1",
      status: "editing",
    });

    vi.setSystemTime(now + 121_000);
    const modified = runCleanupPass();

    expect(modified).toBe(1);
    // Session store should be cleaned up (empty = deleted)
    expect(getPresenceStore().has("session-1")).toBe(false);
  });

  it("handles mixed agents — one idle, one removed", () => {
    vi.useFakeTimers();
    const now = Date.now();

    // Agent-1 was active 35s ago (should go idle)
    handleUpdatePresence("session-1", {
      agentId: "agent-1",
      status: "editing",
    });
    const store = getPresenceStore().get("session-1")!;
    store.get("agent-1")!.updatedAt = now - 35_000;

    // Agent-2 was active 130s ago (should be removed)
    handleUpdatePresence("session-1", {
      agentId: "agent-2",
      status: "editing",
    });
    store.get("agent-2")!.updatedAt = now - 130_000;

    vi.setSystemTime(now);
    const modified = runCleanupPass();

    expect(modified).toBe(2);
    expect(store.has("agent-1")).toBe(true);
    expect(store.get("agent-1")!.status).toBe("idle");
    expect(store.has("agent-2")).toBe(false);
  });

  it("cleanup loop runs via interval", () => {
    vi.useFakeTimers();
    const now = Date.now();

    handleUpdatePresence("session-1", {
      agentId: "agent-1",
      status: "editing",
    });

    startCleanupLoop();

    // Advance 31 seconds
    vi.setSystemTime(now + 31_000);
    vi.advanceTimersByTime(10_000); // trigger interval

    const store = getPresenceStore().get("session-1")!;
    expect(store.get("agent-1")!.status).toBe("idle");

    stopCleanupLoop();
  });

  it("stopCleanupLoop prevents further cleanup", () => {
    vi.useFakeTimers();
    const now = Date.now();

    handleUpdatePresence("session-1", {
      agentId: "agent-1",
      status: "editing",
    });

    startCleanupLoop();
    stopCleanupLoop();

    vi.setSystemTime(now + 31_000);
    vi.advanceTimersByTime(10_000);

    // Should NOT have changed to idle since loop was stopped
    const store = getPresenceStore().get("session-1")!;
    expect(store.get("agent-1")!.status).toBe("editing");
  });

  it("fresh entry (under 30s) is not modified", () => {
    vi.useFakeTimers();

    handleUpdatePresence("session-1", {
      agentId: "agent-1",
      status: "editing",
    });

    // Run cleanup immediately (0 seconds elapsed)
    const modified = runCleanupPass();

    expect(modified).toBe(0);
    const store = getPresenceStore().get("session-1")!;
    expect(store.get("agent-1")!.status).toBe("editing");
  });
});
