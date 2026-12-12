// =============================================================================
// Bridge Client — Zero-dependency HTTP client for the Live Canvas server
// =============================================================================

export type { UIElement, Spec, ThemeParams, SpecOp } from "./types.js";
export { generateThemeCSS } from "./theme.js";
import type { Spec, ThemeParams, SpecOp } from "./types.js";

// ---------------------------------------------------------------------------
// Client Options & Input/Output Types
// ---------------------------------------------------------------------------

export interface BridgeClientOptions {
  baseUrl: string; // e.g. "http://localhost:4321"
  token?: string; // future: auth token
  previewBaseUrl?: string; // e.g. "https://prototyper-ui.com" — defaults to that
}

export interface CreateSessionInput {
  name: string;
  spec?: Spec;
  theme?: ThemeParams;
  description?: string;
  template?: string;
}

export interface TemplateInfo {
  id: string;
  name: string;
  description: string;
  elementCount: number;
  category: "page" | "app" | "form" | "utility";
}

export interface CreateSessionResult {
  id: string;
  name: string;
  previewUrl: string;
  revision: number;
}

export interface ApplyOpsInput {
  ops: SpecOp[];
  agentId?: string;
  idempotencyKey?: string;
}

export interface ApplyOpsResult {
  ok: boolean;
  revision: number;
  applied: number;
  errors: string[];
}

export interface SessionState {
  spec: Spec;
  theme: ThemeParams;
  themeCSS: string;
  meta: SessionMeta;
}

export interface SessionMeta {
  id: string;
  name: string;
  description: string;
  revision: number;
  createdAt: string;
  updatedAt: string;
}

export interface SessionListEntry {
  id: string;
  name: string;
  revision: number;
}

export interface PresenceInput {
  agentId: string;
  status: "idle" | "thinking" | "working" | "done" | "error";
  summary?: string;
  name?: string;
  color?: string;
}

export interface RPCResult {
  ok: true;
  result: unknown;
}

export interface RPCError {
  ok: false;
  error: string;
  code: string;
}

export interface AuditEntry {
  revision: number;
  ops: SpecOp[];
  agentId?: string;
  idempotencyKey?: string;
  timestamp: string;
  applied: number;
  errors: string[];
}

export interface HistoryResult {
  ok: boolean;
  entries: AuditEntry[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function expectRecord(
  value: unknown,
  context: string,
): Record<string, unknown> {
  if (!isRecord(value)) {
    throw new Error(`${context} must be an object`);
  }
  return value;
}

function expectString(value: unknown, context: string): string {
  if (typeof value !== "string") {
    throw new Error(`${context} must be a string`);
  }
  return value;
}

function expectNumber(value: unknown, context: string): number {
  if (typeof value !== "number") {
    throw new Error(`${context} must be a number`);
  }
  return value;
}

function expectBoolean(value: unknown, context: string): boolean {
  if (typeof value !== "boolean") {
    throw new Error(`${context} must be a boolean`);
  }
  return value;
}

function expectArray(value: unknown, context: string): unknown[] {
  if (!Array.isArray(value)) {
    throw new Error(`${context} must be an array`);
  }
  return value;
}

function parseSessionMeta(value: unknown, context = "session"): SessionMeta {
  const record = expectRecord(value, context);
  return {
    id: expectString(record.id, `${context}.id`),
    name: expectString(record.name, `${context}.name`),
    description: expectString(record.description, `${context}.description`),
    revision: expectNumber(record.revision, `${context}.revision`),
    createdAt: expectString(record.createdAt, `${context}.createdAt`),
    updatedAt: expectString(record.updatedAt, `${context}.updatedAt`),
  };
}

function parseSessionListEntry(
  value: unknown,
  context = "session",
): SessionListEntry {
  const record = expectRecord(value, context);
  return {
    id: expectString(record.id, `${context}.id`),
    name: expectString(record.name, `${context}.name`),
    revision: expectNumber(record.revision, `${context}.revision`),
  };
}

function parseSpec(value: unknown, context = "spec"): Spec {
  const record = expectRecord(value, context);
  return {
    root: expectString(record.root, `${context}.root`),
    elements: expectRecord(
      record.elements,
      `${context}.elements`,
    ) as Spec["elements"],
    ...(record.state && isRecord(record.state)
      ? { state: record.state as Record<string, unknown> }
      : {}),
  };
}

function parseTheme(value: unknown, context = "theme"): ThemeParams {
  const record = expectRecord(value, context);
  return {
    hue: expectNumber(record.hue, `${context}.hue`),
    chroma: expectNumber(record.chroma, `${context}.chroma`),
    ...(record.lightness !== undefined
      ? { lightness: expectNumber(record.lightness, `${context}.lightness`) }
      : {}),
    grayChroma: expectNumber(record.grayChroma, `${context}.grayChroma`),
    radius: expectNumber(record.radius, `${context}.radius`),
    ...(record.font !== undefined
      ? { font: expectString(record.font, `${context}.font`) }
      : {}),
  };
}

function parseCreateSessionResponse(value: unknown): {
  ok: boolean;
  session: { id: string; name: string; revision: number };
} {
  const record = expectRecord(value, "createSession response");
  const session = expectRecord(
    record.session,
    "createSession response.session",
  );
  return {
    ok: expectBoolean(record.ok, "createSession response.ok"),
    session: {
      id: expectString(session.id, "createSession response.session.id"),
      name: expectString(session.name, "createSession response.session.name"),
      revision: expectNumber(
        session.revision,
        "createSession response.session.revision",
      ),
    },
  };
}

function parseSessionState(value: unknown): SessionState {
  const record = expectRecord(value, "session state");
  return {
    spec: parseSpec(record.spec, "session state.spec"),
    theme: parseTheme(record.theme, "session state.theme"),
    themeCSS: expectString(record.themeCSS, "session state.themeCSS"),
    meta: parseSessionMeta(record.meta, "session state.meta"),
  };
}

function parseSessionMetaResponse(value: unknown): SessionMeta {
  const record = expectRecord(value, "session meta response");
  expectBoolean(record.ok, "session meta response.ok");
  return parseSessionMeta(record.session, "session meta response.session");
}

function parseSessionListResponse(value: unknown): {
  sessions: SessionListEntry[];
} {
  const record = expectRecord(value, "listSessions response");
  return {
    sessions: expectArray(
      record.sessions,
      "listSessions response.sessions",
    ).map((entry, index) => parseSessionListEntry(entry, `sessions[${index}]`)),
  };
}

function parseApplyOpsResponse(value: unknown): ApplyOpsResult {
  const record = expectRecord(value, "applyOps response");
  return {
    ok: expectBoolean(record.ok, "applyOps response.ok"),
    revision: expectNumber(record.revision, "applyOps response.revision"),
    applied: expectNumber(record.applied, "applyOps response.applied"),
    errors: expectArray(record.errors, "applyOps response.errors").map(
      (error, index) =>
        expectString(error, `applyOps response.errors[${index}]`),
    ),
  };
}

function parseOkResponse(value: unknown, context: string): { ok: boolean } {
  const record = expectRecord(value, context);
  return { ok: expectBoolean(record.ok, `${context}.ok`) };
}

function parseRpcResponse(value: unknown): RPCResult | RPCError {
  const record = expectRecord(value, "rpc response");
  const ok = expectBoolean(record.ok, "rpc response.ok");
  if (ok) {
    return { ok: true, result: record.result };
  }
  return {
    ok: false,
    error: expectString(record.error, "rpc response.error"),
    code: expectString(record.code, "rpc response.code"),
  };
}

function parseHistoryResult(value: unknown): HistoryResult {
  const record = expectRecord(value, "history response");
  return {
    ok: expectBoolean(record.ok, "history response.ok"),
    entries: expectArray(record.entries, "history response.entries").map(
      (entry, index) => {
        const item = expectRecord(entry, `history response.entries[${index}]`);
        return {
          revision: expectNumber(
            item.revision,
            `history entry ${index}.revision`,
          ),
          ops: expectArray(item.ops, `history entry ${index}.ops`) as SpecOp[],
          agentId:
            item.agentId !== undefined
              ? expectString(item.agentId, `history entry ${index}.agentId`)
              : undefined,
          idempotencyKey:
            item.idempotencyKey !== undefined
              ? expectString(
                  item.idempotencyKey,
                  `history entry ${index}.idempotencyKey`,
                )
              : undefined,
          timestamp: expectString(
            item.timestamp,
            `history entry ${index}.timestamp`,
          ),
          applied: expectNumber(item.applied, `history entry ${index}.applied`),
          errors: expectArray(item.errors, `history entry ${index}.errors`).map(
            (error, errorIndex) =>
              expectString(
                error,
                `history entry ${index}.errors[${errorIndex}]`,
              ),
          ),
        };
      },
    ),
  };
}

function parseTemplateInfo(value: unknown, context: string): TemplateInfo {
  const record = expectRecord(value, context);
  const category = expectString(record.category, `${context}.category`);
  if (!["page", "app", "form", "utility"].includes(category)) {
    throw new Error(
      `${context}.category must be a supported template category`,
    );
  }
  return {
    id: expectString(record.id, `${context}.id`),
    name: expectString(record.name, `${context}.name`),
    description: expectString(record.description, `${context}.description`),
    elementCount: expectNumber(record.elementCount, `${context}.elementCount`),
    category: category as TemplateInfo["category"],
  };
}

function parseTemplatesResponse(value: unknown): {
  ok: boolean;
  templates: TemplateInfo[];
} {
  const record = expectRecord(value, "templates response");
  return {
    ok: expectBoolean(record.ok, "templates response.ok"),
    templates: expectArray(
      record.templates,
      "templates response.templates",
    ).map((template, index) =>
      parseTemplateInfo(template, `templates response.templates[${index}]`),
    ),
  };
}

// ---------------------------------------------------------------------------
// Client Factory
// ---------------------------------------------------------------------------

export function createBridgeClient(options: BridgeClientOptions) {
  const { baseUrl, token, previewBaseUrl } = options;

  function headers(): Record<string, string> {
    const h: Record<string, string> = { "Content-Type": "application/json" };
    if (token) h["Authorization"] = `Bearer ${token}`;
    return h;
  }

  async function request(method: string, path: string, body?: unknown) {
    const res = await fetch(`${baseUrl}${path}`, {
      method,
      headers: headers(),
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Bridge ${method} ${path} failed: ${res.status} ${text}`);
    }
    return res.json() as Promise<unknown>;
  }

  return {
    async createSession(
      input: CreateSessionInput,
    ): Promise<CreateSessionResult> {
      const raw = parseCreateSessionResponse(
        await request("POST", "/api/sessions", input),
      );
      const session = raw.session;
      const preview = previewBaseUrl
        ? `${previewBaseUrl}/design?session=${session.id}&api=${encodeURIComponent(baseUrl)}`
        : `${baseUrl}/design?session=${session.id}`;
      return {
        id: session.id,
        name: session.name,
        previewUrl: preview,
        revision: session.revision,
      };
    },

    async getSession(id: string): Promise<SessionState> {
      return parseSessionState(
        await request("GET", `/api/sessions/${id}/state`),
      );
    },

    async getSessionMeta(id: string): Promise<SessionMeta> {
      return parseSessionMetaResponse(
        await request("GET", `/api/sessions/${id}`),
      );
    },

    async listSessions(): Promise<{
      sessions: SessionListEntry[];
    }> {
      return parseSessionListResponse(await request("GET", "/api/sessions"));
    },

    async applyOps(
      sessionId: string,
      input: ApplyOpsInput,
    ): Promise<ApplyOpsResult> {
      return parseApplyOpsResponse(
        await request("POST", `/api/sessions/${sessionId}/ops`, input),
      );
    },

    async setPresence(sessionId: string, input: PresenceInput): Promise<void> {
      parseOkResponse(
        await request("POST", `/api/sessions/${sessionId}/presence`, input),
        "presence response",
      );
    },

    async closeSession(sessionId: string): Promise<void> {
      parseOkResponse(
        await request("DELETE", `/api/sessions/${sessionId}`),
        "closeSession response",
      );
    },

    async rpc(
      sessionId: string,
      method: string,
      params?: unknown,
      timeoutMs?: number,
    ): Promise<RPCResult | RPCError> {
      return parseRpcResponse(
        await request("POST", `/api/sessions/${sessionId}/rpc`, {
          method,
          params,
          timeoutMs,
        }),
      );
    },

    async getHistory(
      sessionId: string,
      from?: number,
      limit?: number,
    ): Promise<HistoryResult> {
      const searchParams = new URLSearchParams();
      if (from !== undefined) searchParams.set("from", String(from));
      if (limit !== undefined) searchParams.set("limit", String(limit));
      const qs = searchParams.toString();
      const path = `/api/sessions/${sessionId}/history${qs ? `?${qs}` : ""}`;
      return parseHistoryResult(await request("GET", path));
    },

    async getTemplates(): Promise<{ ok: boolean; templates: TemplateInfo[] }> {
      return parseTemplatesResponse(await request("GET", "/api/templates"));
    },

    async health(): Promise<{ ok: boolean }> {
      return parseOkResponse(
        await request("GET", "/health"),
        "health response",
      );
    },
  };
}

export type BridgeClient = ReturnType<typeof createBridgeClient>;
