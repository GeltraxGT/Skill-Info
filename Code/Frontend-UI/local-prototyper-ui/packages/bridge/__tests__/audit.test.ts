// =============================================================================
// Tests — Audit Log
// =============================================================================

import { describe, it, expect, beforeEach, afterAll } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import * as os from "node:os";
import {
  appendAuditEntry,
  readAuditLog,
  deleteAuditLog,
  type AuditEntry,
} from "../src/audit.js";

let tmpDir: string;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bridge-audit-"));
});

afterAll(() => {
  // Clean up any remaining temp dirs
  try {
    if (tmpDir && fs.existsSync(tmpDir)) {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  } catch {
    // Ignore
  }
});

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function makeEntry(revision: number): AuditEntry {
  return {
    revision,
    ops: [{ op: "set_root", root: "container" }],
    agentId: "agent-1",
    timestamp: new Date().toISOString(),
    applied: 1,
    errors: [],
    receipts: [{ op: "set_root", ok: true }],
  };
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("audit log", () => {
  it("append and read entries", () => {
    appendAuditEntry(tmpDir, "session-1", makeEntry(1));
    appendAuditEntry(tmpDir, "session-1", makeEntry(2));
    appendAuditEntry(tmpDir, "session-1", makeEntry(3));

    const entries = readAuditLog(tmpDir, "session-1");
    expect(entries.length).toBe(3);
    expect(entries[0].revision).toBe(1);
    expect(entries[1].revision).toBe(2);
    expect(entries[2].revision).toBe(3);
  });

  it("read with from/limit", () => {
    for (let i = 1; i <= 10; i++) {
      appendAuditEntry(tmpDir, "session-2", makeEntry(i));
    }

    // from=3, limit=4 should return entries 4,5,6,7 (0-indexed: entries[3..6])
    const entries = readAuditLog(tmpDir, "session-2", 3, 4);
    expect(entries.length).toBe(4);
    expect(entries[0].revision).toBe(4);
    expect(entries[3].revision).toBe(7);
  });

  it("read with from only", () => {
    for (let i = 1; i <= 5; i++) {
      appendAuditEntry(tmpDir, "session-3", makeEntry(i));
    }

    const entries = readAuditLog(tmpDir, "session-3", 2);
    expect(entries.length).toBe(3);
    expect(entries[0].revision).toBe(3);
  });

  it("delete removes file", () => {
    appendAuditEntry(tmpDir, "session-del", makeEntry(1));

    const filePath = path.join(tmpDir, "session-del.audit.jsonl");
    expect(fs.existsSync(filePath)).toBe(true);

    deleteAuditLog(tmpDir, "session-del");
    expect(fs.existsSync(filePath)).toBe(false);
  });

  it("empty log returns empty array", () => {
    const entries = readAuditLog(tmpDir, "nonexistent");
    expect(entries).toEqual([]);
  });

  it("preserves idempotencyKey in entries", () => {
    const entry = makeEntry(1);
    entry.idempotencyKey = "idem-key-1";
    appendAuditEntry(tmpDir, "session-idem", entry);

    const entries = readAuditLog(tmpDir, "session-idem");
    expect(entries[0].idempotencyKey).toBe("idem-key-1");
  });

  it("preserves error information in entries", () => {
    const entry = makeEntry(1);
    entry.errors = ["set_prop: element not found"];
    entry.applied = 0;
    entry.receipts = [
      { op: "set_prop", key: "missing", ok: false, error: "element not found" },
    ];
    appendAuditEntry(tmpDir, "session-err", entry);

    const entries = readAuditLog(tmpDir, "session-err");
    expect(entries[0].errors).toEqual(["set_prop: element not found"]);
    expect(entries[0].receipts[0].ok).toBe(false);
  });

  it("delete non-existent log does not throw", () => {
    expect(() => deleteAuditLog(tmpDir, "nonexistent")).not.toThrow();
  });
});
