// =============================================================================
// Audit Log — JSONL-based operation history per session
// =============================================================================
// Stores a JSONL file per session at {persistDir}/{sessionId}.audit.jsonl

import * as fs from "node:fs";
import * as path from "node:path";
import type { SpecOp } from "./types.js";
import type { OpReceipt } from "./yjs/ops.js";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface AuditEntry {
  revision: number;
  ops: SpecOp[];
  agentId?: string;
  idempotencyKey?: string;
  timestamp: string;
  applied: number;
  errors: string[];
  receipts: OpReceipt[];
}

// ---------------------------------------------------------------------------
// Functions
// ---------------------------------------------------------------------------

function auditPath(persistDir: string, sessionId: string): string {
  return path.join(persistDir, `${sessionId}.audit.jsonl`);
}

/**
 * Append an audit entry to the session's JSONL audit log.
 */
export function appendAuditEntry(
  persistDir: string,
  sessionId: string,
  entry: AuditEntry,
): void {
  fs.mkdirSync(persistDir, { recursive: true });
  const filePath = auditPath(persistDir, sessionId);
  const line = JSON.stringify(entry) + "\n";
  fs.appendFileSync(filePath, line, "utf-8");
}

/**
 * Read audit entries from the session's JSONL audit log.
 * Supports optional `from` (0-based index) and `limit` parameters.
 */
export function readAuditLog(
  persistDir: string,
  sessionId: string,
  from?: number,
  limit?: number,
): AuditEntry[] {
  const filePath = auditPath(persistDir, sessionId);
  if (!fs.existsSync(filePath)) {
    return [];
  }

  const content = fs.readFileSync(filePath, "utf-8").trim();
  if (!content) {
    return [];
  }

  const lines = content.split("\n");
  const entries: AuditEntry[] = lines.map((line) => JSON.parse(line));

  const start = from ?? 0;
  const end = limit !== undefined ? start + limit : entries.length;

  return entries.slice(start, end);
}

/**
 * Delete the audit log file for a session.
 */
export function deleteAuditLog(persistDir: string, sessionId: string): void {
  const filePath = auditPath(persistDir, sessionId);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}
