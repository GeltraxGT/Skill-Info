// =============================================================================
// File-based IPC — persist sessions and events to disk
// =============================================================================

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import type { DesignSession, SessionEvent } from "./types.js";

/**
 * Returns the default sessions directory (~/.prototyper-sessions).
 * Creates the directory if it does not exist.
 */
export function getSessionsDir(): string {
  const dir = path.join(os.homedir(), ".prototyper-sessions");
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

/**
 * Atomically write a session to disk (write to temp, then rename).
 */
export function writeSession(
  sessionsDir: string,
  session: DesignSession,
): void {
  const target = path.join(sessionsDir, `${session.id}.json`);
  const tmp = `${target}.tmp.${Date.now()}`;
  fs.writeFileSync(tmp, JSON.stringify(session, null, 2), "utf-8");
  fs.renameSync(tmp, target);
}

/**
 * Read and parse a session file. Returns null if missing or invalid.
 */
export function readSession(
  sessionsDir: string,
  id: string,
): DesignSession | null {
  const filePath = path.join(sessionsDir, `${id}.json`);
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw) as DesignSession;
  } catch {
    return null;
  }
}

/**
 * Append a JSON-line event to the session's events file.
 */
export function appendEvent(sessionsDir: string, event: SessionEvent): void {
  const filePath = path.join(sessionsDir, `${event.sessionId}.events.jsonl`);
  fs.appendFileSync(filePath, JSON.stringify(event) + "\n", "utf-8");
}

/**
 * Read events from a JSONL file.
 * If `afterLine` is provided, skip that many lines from the start.
 */
export function readEvents(
  sessionsDir: string,
  id: string,
  afterLine?: number,
): SessionEvent[] {
  const filePath = path.join(sessionsDir, `${id}.events.jsonl`);
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    const lines = raw.split("\n").filter((l) => l.trim() !== "");
    const start = afterLine ?? 0;
    return lines.slice(start).map((line) => JSON.parse(line) as SessionEvent);
  } catch {
    return [];
  }
}

/**
 * Watch a session's events file for new events.
 * Calls `callback` with newly appended events whenever the file changes.
 * Returns an unwatch function.
 */
export function watchEvents(
  sessionsDir: string,
  id: string,
  callback: (events: SessionEvent[]) => void,
): () => void {
  const filePath = path.join(sessionsDir, `${id}.events.jsonl`);

  // Track how many lines we've already read
  let lastLineCount = 0;
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    lastLineCount = raw.split("\n").filter((l) => l.trim() !== "").length;
  } catch {
    // File may not exist yet — that's fine
  }

  const watcher = fs.watch(filePath, () => {
    try {
      const raw = fs.readFileSync(filePath, "utf-8");
      const lines = raw.split("\n").filter((l) => l.trim() !== "");
      if (lines.length > lastLineCount) {
        const newLines = lines.slice(lastLineCount);
        lastLineCount = lines.length;
        const events = newLines.map((line) => JSON.parse(line) as SessionEvent);
        callback(events);
      }
    } catch {
      // Ignore read errors during watch
    }
  });

  return () => {
    watcher.close();
  };
}

/**
 * Write the active session pointer file.
 * Pass `null` to remove the pointer.
 */
export function writeActivePointer(
  sessionsDir: string,
  id: string | null,
): void {
  const filePath = path.join(sessionsDir, "active");
  if (id === null) {
    try {
      fs.unlinkSync(filePath);
    } catch {
      // Ignore if file doesn't exist
    }
  } else {
    fs.writeFileSync(filePath, id, "utf-8");
  }
}

/**
 * Read the active session pointer. Returns null if missing.
 */
export function readActivePointer(sessionsDir: string): string | null {
  const filePath = path.join(sessionsDir, "active");
  try {
    return fs.readFileSync(filePath, "utf-8").trim();
  } catch {
    return null;
  }
}

/**
 * Remove a session's JSON and events files.
 */
export function cleanup(sessionsDir: string, id: string): void {
  const sessionFile = path.join(sessionsDir, `${id}.json`);
  const eventsFile = path.join(sessionsDir, `${id}.events.jsonl`);
  try {
    fs.unlinkSync(sessionFile);
  } catch {
    // Ignore if already removed
  }
  try {
    fs.unlinkSync(eventsFile);
  } catch {
    // Ignore if already removed
  }
}
