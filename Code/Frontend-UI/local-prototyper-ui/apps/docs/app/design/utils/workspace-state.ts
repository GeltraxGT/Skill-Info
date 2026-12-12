export interface SessionWithId {
  id: string;
}

export interface StoredDesignSession extends SessionWithId {
  bridgeUrl: string;
  name?: string;
  description?: string;
  revision?: number;
  createdAt?: string;
  updatedAt?: string;
  lastOpenedAt: string;
}

interface SearchParamReader {
  get(name: string): string | null;
}

const DESIGN_SESSIONS_STORAGE_KEY = "prototyper:design-sessions:v1";

export function dedupeSessionsById<T extends SessionWithId>(
  sessions: T[],
): T[] {
  const seen = new Set<string>();
  const unique: T[] = [];

  for (const session of sessions) {
    if (seen.has(session.id)) continue;
    seen.add(session.id);
    unique.push(session);
  }

  return unique;
}

function canUseLocalStorage(): boolean {
  return (
    typeof window !== "undefined" && typeof window.localStorage !== "undefined"
  );
}

function normalizeBridgeUrl(bridgeUrl: string): string {
  return bridgeUrl.replace(/\/+$/, "");
}

function isStoredDesignSession(value: unknown): value is StoredDesignSession {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.bridgeUrl === "string" &&
    typeof record.lastOpenedAt === "string"
  );
}

function readStoredDesignSessions(): StoredDesignSession[] {
  if (!canUseLocalStorage()) return [];

  try {
    const raw = window.localStorage.getItem(DESIGN_SESSIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isStoredDesignSession);
  } catch {
    return [];
  }
}

function writeStoredDesignSessions(sessions: StoredDesignSession[]): void {
  if (!canUseLocalStorage()) return;

  try {
    window.localStorage.setItem(
      DESIGN_SESSIONS_STORAGE_KEY,
      JSON.stringify(sessions),
    );
  } catch {
    // localStorage can be unavailable or full.
  }
}

export function getStoredDesignSessions(
  bridgeUrl: string,
): StoredDesignSession[] {
  const normalizedBridgeUrl = normalizeBridgeUrl(bridgeUrl);
  return dedupeSessionsById(
    readStoredDesignSessions()
      .filter((session) => session.bridgeUrl === normalizedBridgeUrl)
      .sort(
        (a, b) =>
          Date.parse(b.lastOpenedAt || "") - Date.parse(a.lastOpenedAt || ""),
      ),
  );
}

export function hasStoredDesignSession(id: string, bridgeUrl: string): boolean {
  const normalizedBridgeUrl = normalizeBridgeUrl(bridgeUrl);
  return readStoredDesignSessions().some(
    (session) => session.id === id && session.bridgeUrl === normalizedBridgeUrl,
  );
}

export function rememberDesignSession(
  session: SessionWithId & Partial<Omit<StoredDesignSession, "id">>,
  bridgeUrl: string,
): StoredDesignSession {
  const normalizedBridgeUrl = normalizeBridgeUrl(bridgeUrl);
  const now = new Date().toISOString();
  const stored = readStoredDesignSessions();
  const existing = stored.find(
    (item) => item.id === session.id && item.bridgeUrl === normalizedBridgeUrl,
  );
  const next: StoredDesignSession = {
    ...existing,
    ...session,
    bridgeUrl: normalizedBridgeUrl,
    lastOpenedAt: now,
  };

  writeStoredDesignSessions([
    next,
    ...stored.filter(
      (item) =>
        item.id !== session.id || item.bridgeUrl !== normalizedBridgeUrl,
    ),
  ]);

  return next;
}

export function forgetDesignSession(id: string, bridgeUrl: string): void {
  const normalizedBridgeUrl = normalizeBridgeUrl(bridgeUrl);
  writeStoredDesignSessions(
    readStoredDesignSessions().filter(
      (session) =>
        session.id !== id || session.bridgeUrl !== normalizedBridgeUrl,
    ),
  );
}

export function buildDesignSessionSearch(
  sessionId: string,
  bridgeUrl: string,
  extra?: Record<string, string>,
): string {
  const search = new URLSearchParams();
  search.set("api", normalizeBridgeUrl(bridgeUrl));
  search.set("session", sessionId);

  for (const [key, value] of Object.entries(extra ?? {})) {
    search.set(key, value);
  }

  return search.toString();
}

const SESSION_SWITCH_PRESERVED_QUERY_KEYS = ["api"] as const;

export function buildSessionSwitchSearch(
  searchParams: SearchParamReader,
  sessionId: string,
): string {
  const nextSearchParams = new URLSearchParams();

  for (const key of SESSION_SWITCH_PRESERVED_QUERY_KEYS) {
    const value = searchParams.get(key);
    if (value) {
      nextSearchParams.set(key, value);
    }
  }

  nextSearchParams.set("session", sessionId);

  return nextSearchParams.toString();
}

export function resolveDesignThemeMode(
  queryMode: "light" | "dark",
  selectedTheme: string | undefined,
  resolvedTheme: string | undefined,
  hasExplicitMode: boolean,
): "light" | "dark" {
  if (hasExplicitMode) return queryMode;
  if (selectedTheme === "dark" || selectedTheme === "light") {
    return selectedTheme;
  }
  return resolvedTheme === "dark" ? "dark" : "light";
}
