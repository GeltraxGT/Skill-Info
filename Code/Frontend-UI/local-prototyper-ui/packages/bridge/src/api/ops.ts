// =============================================================================
// REST Handler — Apply Operations
// =============================================================================

import type { Hocuspocus } from "@hocuspocus/server";
import type { SpecOp } from "../types.js";
import { applyOps, type OpReceipt } from "../yjs/ops.js";
import { saveYDoc } from "../persistence.js";
import { hasSession, syncSessionFromDoc } from "./sessions.js";
import { appendAuditEntry } from "../audit.js";

// ---------------------------------------------------------------------------
// Idempotency Cache — LRU Map with TTL
// ---------------------------------------------------------------------------

const IDEMPOTENCY_MAX_SIZE = 1000;
const IDEMPOTENCY_TTL_MS = 5 * 60 * 1000; // 5 minutes

interface CachedResult {
  response: ApplyOpsResponse;
  expiresAt: number;
}

const idempotencyCache = new Map<string, CachedResult>();

/**
 * Evict expired entries and enforce max size (LRU = oldest insertion order).
 */
function pruneCache(): void {
  const now = Date.now();
  // Remove expired entries
  for (const [key, entry] of idempotencyCache) {
    if (entry.expiresAt <= now) {
      idempotencyCache.delete(key);
    }
  }
  // Enforce max size — delete oldest entries first (Map preserves insertion order)
  while (idempotencyCache.size > IDEMPOTENCY_MAX_SIZE) {
    const firstKey = idempotencyCache.keys().next().value;
    if (firstKey !== undefined) {
      idempotencyCache.delete(firstKey);
    }
  }
}

/** Exposed for testing — clear the idempotency cache. */
export function clearIdempotencyCache(): void {
  idempotencyCache.clear();
}

/** Exposed for testing — get cache size. */
export function getIdempotencyCacheSize(): number {
  return idempotencyCache.size;
}

// ---------------------------------------------------------------------------
// POST /api/sessions/:id/ops
// ---------------------------------------------------------------------------

export interface ApplyOpsBody {
  ops: SpecOp[];
  agentId?: string;
  idempotencyKey?: string;
}

export interface ApplyOpsResponse {
  ok: true;
  revision: number;
  applied: number;
  receipts: OpReceipt[];
  errors: string[];
}

export async function handleApplyOps(
  hocuspocus: Hocuspocus,
  persistDir: string,
  id: string,
  body: ApplyOpsBody,
): Promise<ApplyOpsResponse | null> {
  if (!hasSession(id)) return null;

  // --- Idempotency check ---
  if (body.idempotencyKey) {
    const cached = idempotencyCache.get(body.idempotencyKey);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.response;
    }
    // Expired entry — remove it
    if (cached) {
      idempotencyCache.delete(body.idempotencyKey);
    }
  }

  const conn = await hocuspocus.openDirectConnection(id);
  const doc = conn.document!;

  // Apply ops
  const { applied, errors, receipts } = applyOps(doc, body.ops);

  // Increment revision
  const yMeta = doc.getMap("meta");
  const currentRevision = (yMeta.get("revision") as number) ?? 0;
  const newRevision = currentRevision + 1;
  doc.transact(() => {
    yMeta.set("revision", newRevision);
    yMeta.set("updatedAt", new Date().toISOString());
  });

  // Persist
  saveYDoc(persistDir, id, doc);
  syncSessionFromDoc(id, doc, { lastActivityAt: Date.now() });
  await conn.disconnect();

  const response: ApplyOpsResponse = {
    ok: true,
    revision: newRevision,
    applied,
    receipts,
    errors,
  };

  // --- Idempotency store ---
  if (body.idempotencyKey) {
    pruneCache();
    idempotencyCache.set(body.idempotencyKey, {
      response,
      expiresAt: Date.now() + IDEMPOTENCY_TTL_MS,
    });
  }

  // --- Audit log ---
  appendAuditEntry(persistDir, id, {
    revision: newRevision,
    ops: body.ops,
    agentId: body.agentId,
    idempotencyKey: body.idempotencyKey,
    timestamp: new Date().toISOString(),
    applied,
    errors,
    receipts,
  });

  return response;
}
