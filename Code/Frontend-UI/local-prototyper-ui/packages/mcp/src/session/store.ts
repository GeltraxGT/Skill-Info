// =============================================================================
// SessionStore — in-memory session management with file-based persistence
// =============================================================================

import type {
  DesignSession,
  JsonPatch,
  SessionEvent,
  Spec,
  ThemeParams,
} from "./types.js";
import { DEFAULT_SPEC, DEFAULT_THEME, MAX_HISTORY } from "./types.js";
import {
  writeSession,
  readSession,
  appendEvent,
  writeActivePointer,
  readActivePointer,
  cleanup,
} from "./ipc.js";
import fs from "node:fs";
import path from "node:path";

export class SessionStore {
  private sessions: Map<string, DesignSession> = new Map();
  private activeId: string | null = null;
  private readonly sessionsDir: string;

  constructor(sessionsDir: string) {
    this.sessionsDir = sessionsDir;
    fs.mkdirSync(sessionsDir, { recursive: true });
  }

  /**
   * Create a new design session.
   * Automatically sets it as the active session.
   */
  create(name: string, spec?: Spec, theme?: ThemeParams): DesignSession {
    const now = new Date().toISOString();
    const session: DesignSession = {
      id: crypto.randomUUID(),
      name,
      spec: spec ?? structuredClone(DEFAULT_SPEC),
      theme: theme ?? { ...DEFAULT_THEME },
      themeCSS: "",
      revision: 0,
      createdAt: now,
      updatedAt: now,
      history: [],
    };

    this.sessions.set(session.id, session);
    this.activeId = session.id;

    this.persist(session);
    writeActivePointer(this.sessionsDir, session.id);
    this.emit({
      type: "session.created",
      sessionId: session.id,
      revision: session.revision,
      timestamp: now,
    });

    return session;
  }

  /**
   * Get a session by id.
   */
  get(id: string): DesignSession | undefined {
    return this.sessions.get(id);
  }

  /**
   * Get the currently active session.
   */
  getActive(): DesignSession | undefined {
    if (this.activeId === null) return undefined;
    return this.sessions.get(this.activeId);
  }

  /**
   * Set the active session. Throws if the session does not exist.
   */
  setActive(id: string): void {
    if (!this.sessions.has(id)) {
      throw new Error(`Session not found: ${id}`);
    }
    this.activeId = id;
    writeActivePointer(this.sessionsDir, id);
  }

  /**
   * Update a session's spec. Pushes the current spec to history before
   * overwriting, caps history at MAX_HISTORY entries.
   */
  updateSpec(id: string, spec: Spec, patches?: JsonPatch[]): DesignSession {
    const session = this.sessions.get(id);
    if (!session) {
      throw new Error(`Session not found: ${id}`);
    }

    // Push current spec to history
    session.history.push({
      spec: structuredClone(session.spec),
      revision: session.revision,
      timestamp: session.updatedAt,
    });

    // Cap history at MAX_HISTORY
    if (session.history.length > MAX_HISTORY) {
      session.history = session.history.slice(
        session.history.length - MAX_HISTORY,
      );
    }

    const now = new Date().toISOString();
    session.spec = spec;
    session.revision += 1;
    session.updatedAt = now;

    this.persist(session);
    this.emit({
      type: "spec.updated",
      sessionId: id,
      revision: session.revision,
      timestamp: now,
      patches,
    });

    return session;
  }

  /**
   * Update a session's theme. If `css` is provided it is stored directly;
   * otherwise themeCSS is set to empty string (callers can generate CSS
   * externally and pass it here).
   */
  updateTheme(id: string, theme: ThemeParams, css?: string): DesignSession {
    const session = this.sessions.get(id);
    if (!session) {
      throw new Error(`Session not found: ${id}`);
    }

    const now = new Date().toISOString();
    session.theme = theme;
    session.themeCSS = css ?? "";
    session.revision += 1;
    session.updatedAt = now;

    this.persist(session);
    this.emit({
      type: "theme.updated",
      sessionId: id,
      revision: session.revision,
      timestamp: now,
    });

    return session;
  }

  /**
   * List all sessions.
   */
  list(): DesignSession[] {
    return Array.from(this.sessions.values());
  }

  /**
   * Close (remove) a session.
   */
  close(id: string): void {
    const session = this.sessions.get(id);
    if (!session) return;

    this.sessions.delete(id);

    if (this.activeId === id) {
      this.activeId = null;
      writeActivePointer(this.sessionsDir, null);
    }

    this.emit({
      type: "session.closed",
      sessionId: id,
      revision: session.revision,
      timestamp: new Date().toISOString(),
    });

    cleanup(this.sessionsDir, id);
  }

  /**
   * Persist a session to disk.
   */
  persist(session: DesignSession): void {
    writeSession(this.sessionsDir, session);
  }

  /**
   * Emit a session event (appended to JSONL).
   */
  emit(event: SessionEvent): void {
    appendEvent(this.sessionsDir, event);
  }

  /**
   * Restore sessions from disk. Reads all .json files in the sessions dir
   * and re-populates the in-memory map.
   */
  restore(): void {
    this.sessions.clear();
    this.activeId = null;

    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(this.sessionsDir, { withFileTypes: true });
    } catch {
      return;
    }

    for (const entry of entries) {
      if (!entry.isFile() || !entry.name.endsWith(".json")) continue;
      const id = entry.name.replace(/\.json$/, "");
      // readSession returns null for missing or corrupted (invalid JSON) files,
      // so corrupted session files are silently skipped rather than crashing.
      const session = readSession(this.sessionsDir, id);
      if (session) {
        this.sessions.set(session.id, session);
      }
    }

    const activeId = readActivePointer(this.sessionsDir);
    if (activeId && this.sessions.has(activeId)) {
      this.activeId = activeId;
    }
  }
}
