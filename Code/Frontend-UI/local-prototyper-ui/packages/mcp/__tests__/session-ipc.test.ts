import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import {
  getSessionsDir,
  writeSession,
  readSession,
  appendEvent,
  readEvents,
  writeActivePointer,
  readActivePointer,
  cleanup,
} from "../src/session/ipc.js";
import type { DesignSession, SessionEvent } from "../src/session/types.js";
import { DEFAULT_SPEC, DEFAULT_THEME } from "../src/session/types.js";

/** Create a temporary directory for each test */
function makeTmpDir(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), "prototyper-ipc-test-"));
}

/** Build a minimal DesignSession for testing */
function makeSession(overrides?: Partial<DesignSession>): DesignSession {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    name: "Test Session",
    spec: structuredClone(DEFAULT_SPEC),
    theme: { ...DEFAULT_THEME },
    themeCSS: "",
    revision: 0,
    createdAt: now,
    updatedAt: now,
    history: [],
    ...overrides,
  };
}

describe("session IPC", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = makeTmpDir();
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  // -------------------------------------------------------------------------
  // getSessionsDir
  // -------------------------------------------------------------------------

  it("getSessionsDir creates directory", () => {
    // getSessionsDir uses ~/.prototyper-sessions — we just verify it returns
    // a string and the directory exists after the call.
    const dir = getSessionsDir();
    expect(typeof dir).toBe("string");
    expect(fs.existsSync(dir)).toBe(true);
  });

  // -------------------------------------------------------------------------
  // writeSession + readSession
  // -------------------------------------------------------------------------

  it("writeSession + readSession round-trip", () => {
    const session = makeSession();
    writeSession(tmpDir, session);
    const loaded = readSession(tmpDir, session.id);
    expect(loaded).not.toBeNull();
    expect(loaded!.id).toBe(session.id);
    expect(loaded!.name).toBe(session.name);
    expect(loaded!.spec).toEqual(session.spec);
    expect(loaded!.theme).toEqual(session.theme);
  });

  it("writeSession is atomic (temp + rename)", () => {
    const session = makeSession();
    writeSession(tmpDir, session);

    // After write, only the final file should exist — no .tmp files
    const files = fs.readdirSync(tmpDir);
    const tmpFiles = files.filter((f) => f.includes(".tmp."));
    expect(tmpFiles).toHaveLength(0);
    expect(files).toContain(`${session.id}.json`);
  });

  it("readSession returns null for missing file", () => {
    const result = readSession(tmpDir, "nonexistent-id");
    expect(result).toBeNull();
  });

  // -------------------------------------------------------------------------
  // appendEvent + readEvents
  // -------------------------------------------------------------------------

  it("appendEvent creates JSONL file", () => {
    const sessionId = crypto.randomUUID();
    const event: SessionEvent = {
      type: "session.created",
      sessionId,
      revision: 0,
      timestamp: new Date().toISOString(),
    };
    appendEvent(tmpDir, event);

    const filePath = path.join(tmpDir, `${sessionId}.events.jsonl`);
    expect(fs.existsSync(filePath)).toBe(true);
  });

  it("appendEvent appends multiple events", () => {
    const sessionId = crypto.randomUUID();
    const e1: SessionEvent = {
      type: "session.created",
      sessionId,
      revision: 0,
      timestamp: new Date().toISOString(),
    };
    const e2: SessionEvent = {
      type: "spec.updated",
      sessionId,
      revision: 1,
      timestamp: new Date().toISOString(),
    };
    appendEvent(tmpDir, e1);
    appendEvent(tmpDir, e2);

    const filePath = path.join(tmpDir, `${sessionId}.events.jsonl`);
    const lines = fs
      .readFileSync(filePath, "utf-8")
      .split("\n")
      .filter((l) => l.trim() !== "");
    expect(lines).toHaveLength(2);
  });

  it("readEvents returns all events", () => {
    const sessionId = crypto.randomUUID();
    const events: SessionEvent[] = [
      {
        type: "session.created",
        sessionId,
        revision: 0,
        timestamp: new Date().toISOString(),
      },
      {
        type: "spec.updated",
        sessionId,
        revision: 1,
        timestamp: new Date().toISOString(),
      },
      {
        type: "theme.updated",
        sessionId,
        revision: 2,
        timestamp: new Date().toISOString(),
      },
    ];
    for (const e of events) appendEvent(tmpDir, e);

    const loaded = readEvents(tmpDir, sessionId);
    expect(loaded).toHaveLength(3);
    expect(loaded[0].type).toBe("session.created");
    expect(loaded[2].type).toBe("theme.updated");
  });

  it("readEvents with afterLine skips earlier events", () => {
    const sessionId = crypto.randomUUID();
    for (let i = 0; i < 5; i++) {
      appendEvent(tmpDir, {
        type: "spec.updated",
        sessionId,
        revision: i,
        timestamp: new Date().toISOString(),
      });
    }

    const after2 = readEvents(tmpDir, sessionId, 2);
    expect(after2).toHaveLength(3);
    expect(after2[0].revision).toBe(2);
  });

  it("readEvents returns empty array for missing file", () => {
    const events = readEvents(tmpDir, "nonexistent");
    expect(events).toEqual([]);
  });

  // -------------------------------------------------------------------------
  // writeActivePointer + readActivePointer
  // -------------------------------------------------------------------------

  it("writeActivePointer + readActivePointer round-trip", () => {
    const id = crypto.randomUUID();
    writeActivePointer(tmpDir, id);
    const loaded = readActivePointer(tmpDir);
    expect(loaded).toBe(id);
  });

  it("writeActivePointer with null removes the file", () => {
    const id = crypto.randomUUID();
    writeActivePointer(tmpDir, id);
    expect(readActivePointer(tmpDir)).toBe(id);

    writeActivePointer(tmpDir, null);
    expect(readActivePointer(tmpDir)).toBeNull();
  });

  it("readActivePointer returns null when no pointer file", () => {
    expect(readActivePointer(tmpDir)).toBeNull();
  });

  // -------------------------------------------------------------------------
  // cleanup
  // -------------------------------------------------------------------------

  it("cleanup removes session and events files", () => {
    const session = makeSession();
    writeSession(tmpDir, session);
    appendEvent(tmpDir, {
      type: "session.created",
      sessionId: session.id,
      revision: 0,
      timestamp: new Date().toISOString(),
    });

    const jsonPath = path.join(tmpDir, `${session.id}.json`);
    const eventsPath = path.join(tmpDir, `${session.id}.events.jsonl`);
    expect(fs.existsSync(jsonPath)).toBe(true);
    expect(fs.existsSync(eventsPath)).toBe(true);

    cleanup(tmpDir, session.id);
    expect(fs.existsSync(jsonPath)).toBe(false);
    expect(fs.existsSync(eventsPath)).toBe(false);
  });

  it("cleanup is safe to call for nonexistent files", () => {
    expect(() => cleanup(tmpDir, "nonexistent")).not.toThrow();
  });
});
