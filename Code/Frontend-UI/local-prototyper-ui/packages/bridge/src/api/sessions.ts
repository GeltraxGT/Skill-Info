// =============================================================================
// REST Handlers — Session CRUD
// =============================================================================

import type { Hocuspocus } from "@hocuspocus/server";
import * as fs from "node:fs";
import { setTimeout as delay } from "node:timers/promises";
import * as Y from "yjs";
import type { SessionMeta, ThemeParams, Spec } from "../types.js";
import { DEFAULT_SPEC, DEFAULT_THEME } from "../types.js";
import { getTemplateSpec } from "../templates/index.js";
import {
  specToYDoc,
  yDocToSpec,
  yDocToTheme,
  yDocToMeta,
  yDocToThemeCSS,
} from "../yjs/doc-schema.js";
import { saveYDoc, deleteYDoc } from "../persistence.js";
import { deleteAuditLog } from "../audit.js";

export interface SessionIndexEntry {
  meta: SessionMeta;
  lastActivityAt: number;
  status: "active" | "deleting";
}

interface DeleteSessionOptions {
  onDeleted?: (id: string) => void | Promise<void>;
  unloadPollMs?: number;
  unloadTimeoutMs?: number;
}

interface SessionSweepOptions {
  hocuspocus: Hocuspocus;
  persistDir: string;
  ttlMs?: number;
  onDeleted?: (id: string) => void | Promise<void>;
  now?: number;
}

interface HocuspocusDocument {
  getConnectionsCount(): number;
}

const DEFAULT_SESSION_TTL_MS = 6 * 60 * 60 * 1000;
const SESSION_SWEEP_INTERVAL_MS = 5 * 60 * 1000;

// In-memory session index with metadata for fast listing and cleanup decisions.
const sessions = new Map<string, SessionIndexEntry>();
let sessionSweepTimer: ReturnType<typeof setInterval> | null = null;

export function getSessionIndex(): Map<string, SessionIndexEntry> {
  return sessions;
}

export function getSessionEntry(id: string): SessionIndexEntry | undefined {
  return sessions.get(id);
}

export function hasSession(id: string): boolean {
  return sessions.get(id)?.status === "active";
}

export function touchSession(id: string, timestamp = Date.now()): void {
  const entry = sessions.get(id);
  if (!entry || entry.status !== "active") return;
  entry.lastActivityAt = timestamp;
}

export function syncSessionMeta(
  meta: SessionMeta,
  options?: { lastActivityAt?: number; status?: SessionIndexEntry["status"] },
): SessionIndexEntry {
  const current = sessions.get(meta.id);
  const next: SessionIndexEntry = {
    meta,
    lastActivityAt:
      options?.lastActivityAt ??
      current?.lastActivityAt ??
      parseTimestamp(meta.updatedAt) ??
      Date.now(),
    status: options?.status ?? current?.status ?? "active",
  };
  sessions.set(meta.id, next);
  return next;
}

export function syncSessionFromDoc(
  id: string,
  doc: Pick<Y.Doc, "getMap" | "getText">,
  options?: { lastActivityAt?: number; status?: SessionIndexEntry["status"] },
): SessionIndexEntry {
  const rawMeta = yDocToMeta(doc as Y.Doc);
  const meta: SessionMeta = {
    ...rawMeta,
    id,
    name: rawMeta.name || "Untitled",
    description: rawMeta.description ?? "",
    revision: rawMeta.revision ?? 0,
    createdAt: rawMeta.createdAt || new Date().toISOString(),
    updatedAt: rawMeta.updatedAt || new Date().toISOString(),
  };

  return syncSessionMeta(meta, options);
}

export function getSessionTtlMs(): number {
  const raw = process.env.SESSION_TTL_MS;
  if (!raw) return DEFAULT_SESSION_TTL_MS;

  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed > 0
    ? parsed
    : DEFAULT_SESSION_TTL_MS;
}

/**
 * Rebuild the in-memory session index from persisted .ydoc files on disk.
 * Called on server startup so sessions survive restarts.
 * Returns the number of sessions found.
 */
export function rebuildSessionIndex(persistDir: string): number {
  // Clear any stale entries
  sessions.clear();

  let files: string[];
  try {
    files = fs.readdirSync(persistDir);
  } catch {
    // Directory doesn't exist yet — no sessions to rebuild
    return 0;
  }

  for (const file of files) {
    if (file.endsWith(".ydoc")) {
      const id = file.slice(0, -5); // strip ".ydoc"
      const doc = new Y.Doc();
      const loaded = loadPersistedSessionDoc(persistDir, id, doc);
      if (!loaded) {
        doc.destroy();
        continue;
      }

      const stat = fs.statSync(`${persistDir}/${file}`);
      syncSessionFromDoc(id, doc, {
        lastActivityAt:
          parseTimestamp(yDocToMeta(doc).updatedAt) ??
          stat.mtimeMs ??
          Date.now(),
      });
      doc.destroy();
    }
  }

  return sessions.size;
}

// ---------------------------------------------------------------------------
// POST /api/sessions — Create session
// ---------------------------------------------------------------------------

export interface CreateSessionBody {
  name?: string;
  description?: string;
  spec?: Spec;
  theme?: ThemeParams;
  template?: string;
}

export interface CreateSessionResponse {
  ok: true;
  session: SessionMeta;
}

export async function createSession(
  _hocuspocus: Hocuspocus,
  persistDir: string,
  body: CreateSessionBody,
): Promise<CreateSessionResponse> {
  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  const meta: SessionMeta = {
    id,
    name: body.name ?? "Untitled",
    description: body.description ?? "",
    revision: 0,
    createdAt: now,
    updatedAt: now,
  };

  const templateSpec = body.template ? getTemplateSpec(body.template) : null;
  const spec = body.spec ?? templateSpec ?? DEFAULT_SPEC;
  const theme = body.theme ?? DEFAULT_THEME;

  // Create and populate a Y.Doc directly, then open it in Hocuspocus
  const doc = new Y.Doc();
  specToYDoc(doc, spec, theme, meta);

  // Persist immediately
  saveYDoc(persistDir, id, doc);

  syncSessionMeta(meta, { lastActivityAt: Date.now() });
  doc.destroy();

  return { ok: true, session: meta };
}

// ---------------------------------------------------------------------------
// GET /api/sessions — List sessions
// ---------------------------------------------------------------------------

export interface ListSessionsResponse {
  ok: true;
  sessions: SessionMeta[];
}

export async function listSessions(): Promise<ListSessionsResponse> {
  const result: SessionMeta[] = [];
  const seen = new Set<string>();

  for (const [id, entry] of sessions) {
    if (entry.status !== "active" || seen.has(id)) continue;
    seen.add(id);
    result.push(entry.meta);
  }

  return { ok: true, sessions: result };
}

// ---------------------------------------------------------------------------
// GET /api/sessions/:id — Get session metadata
// ---------------------------------------------------------------------------

export interface GetSessionResponse {
  ok: true;
  session: SessionMeta;
}

export async function getSession(
  _hocuspocus: Hocuspocus,
  id: string,
): Promise<GetSessionResponse | null> {
  const entry = sessions.get(id);
  if (!entry || entry.status !== "active") return null;

  return { ok: true, session: entry.meta };
}

// ---------------------------------------------------------------------------
// GET /api/sessions/:id/state — Get full spec + theme
// ---------------------------------------------------------------------------

export interface GetSessionStateResponse {
  ok: true;
  spec: Spec;
  theme: ThemeParams;
  themeCSS: string;
  meta: SessionMeta;
}

export async function getSessionState(
  hocuspocus: Hocuspocus,
  id: string,
): Promise<GetSessionStateResponse | null> {
  if (!hasSession(id)) return null;

  const conn = await hocuspocus.openDirectConnection(id);
  const doc = conn.document!;
  const spec = yDocToSpec(doc);
  const theme = yDocToTheme(doc);
  const themeCSS = yDocToThemeCSS(doc);
  const meta = sessions.get(id)?.meta ?? yDocToMeta(doc);
  await conn.disconnect();

  return { ok: true, spec, theme, themeCSS, meta };
}

// ---------------------------------------------------------------------------
// DELETE /api/sessions/:id — Close session
// ---------------------------------------------------------------------------

export interface DeleteSessionResponse {
  ok: true;
}

export async function deleteSession(
  hocuspocus: Hocuspocus,
  persistDir: string,
  id: string,
  options?: DeleteSessionOptions,
): Promise<DeleteSessionResponse | null> {
  const entry = sessions.get(id);
  if (!entry || entry.status !== "active") return null;

  const previousEntry = {
    ...entry,
    meta: { ...entry.meta },
  };

  entry.status = "deleting";

  try {
    hocuspocus.closeConnections(id);

    const document = hocuspocus.documents.get(id) as
      | (typeof hocuspocus.documents extends Map<string, infer T> ? T : never)
      | undefined;

    if (document) {
      const drained = await waitForDocumentConnectionsToClose(
        document as unknown as HocuspocusDocument,
        options?.unloadTimeoutMs,
        options?.unloadPollMs,
      );

      if (!drained) {
        throw new Error(
          `Failed to close active connections for session "${id}"`,
        );
      }

      await hocuspocus.unloadDocument(document);
    }

    deleteYDoc(persistDir, id);
    deleteAuditLog(persistDir, id);
    await options?.onDeleted?.(id);
    sessions.delete(id);

    return { ok: true };
  } catch (error) {
    sessions.set(id, previousEntry);
    throw error;
  }
}

export async function runSessionSweepPass(
  options: SessionSweepOptions,
): Promise<{ deletedIds: string[] }> {
  const now = options.now ?? Date.now();
  const ttlMs = options.ttlMs ?? getSessionTtlMs();
  const deletedIds: string[] = [];

  for (const [id, entry] of Array.from(sessions.entries())) {
    if (entry.status !== "active") continue;

    const document = options.hocuspocus.documents.get(id) as
      | (typeof options.hocuspocus.documents extends Map<string, infer T>
          ? T
          : never)
      | undefined;
    const connections = document?.getConnectionsCount() ?? 0;
    const lastUpdatedAt = parseTimestamp(entry.meta.updatedAt) ?? 0;
    const lastActivityAt = Math.max(entry.lastActivityAt, lastUpdatedAt);

    if (connections > 0 || now - lastActivityAt < ttlMs) {
      continue;
    }

    const deleted = await deleteSession(
      options.hocuspocus,
      options.persistDir,
      id,
      { onDeleted: options.onDeleted },
    );
    if (deleted) {
      deletedIds.push(id);
    }
  }

  return { deletedIds };
}

export function startSessionSweepLoop(options: SessionSweepOptions): void {
  if (sessionSweepTimer) return;

  sessionSweepTimer = setInterval(() => {
    void runSessionSweepPass(options).catch((error) => {
      console.error("[session-sweep]", error);
    });
  }, SESSION_SWEEP_INTERVAL_MS);
}

export function stopSessionSweepLoop(): void {
  if (sessionSweepTimer) {
    clearInterval(sessionSweepTimer);
    sessionSweepTimer = null;
  }
}

function loadPersistedSessionDoc(dir: string, id: string, doc: Y.Doc): boolean {
  const filePath = `${dir}/${id}.ydoc`;
  if (!fs.existsSync(filePath)) return false;
  const data = fs.readFileSync(filePath);
  Y.applyUpdate(doc, new Uint8Array(data));
  return true;
}

function parseTimestamp(value: string | undefined): number | null {
  if (!value) return null;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? parsed : null;
}

async function waitForDocumentConnectionsToClose(
  document: HocuspocusDocument,
  timeoutMs = 5_000,
  pollMs = 50,
): Promise<boolean> {
  const deadline = Date.now() + timeoutMs;

  while (document.getConnectionsCount() > 0 && Date.now() < deadline) {
    await delay(pollMs);
  }

  return document.getConnectionsCount() === 0;
}
