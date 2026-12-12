import pc from "picocolors";
import { logger } from "./logger.js";

// ---------------------------------------------------------------------------
// Shared types for API responses
// ---------------------------------------------------------------------------

interface SessionMeta {
  id: string;
  name: string;
  description: string;
  revision: number;
  createdAt: string;
  updatedAt: string;
}

interface SessionState {
  ok: boolean;
  spec: { root: string; elements: Record<string, unknown> };
  theme: unknown;
  themeCSS: string;
  meta: SessionMeta;
}

interface SessionInfo {
  meta: SessionMeta;
  elementCount: number;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const DEFAULT_PORT = 4321;
const DEFAULT_PREVIEW_HOST =
  process.env.PROTOTYPER_PREVIEW_BASE_URL || "https://prototyper-ui.com";

function parsePort(raw?: string): number {
  const port = raw ? parseInt(raw, 10) : DEFAULT_PORT;
  if (isNaN(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid port number: ${raw}`);
  }
  return port;
}

function bridgeUrl(port: number): string {
  return `http://localhost:${port}`;
}

function previewUrl(sessionId: string, bridgePort?: number): string {
  const apiUrl = bridgePort
    ? `http://localhost:${bridgePort}`
    : `http://localhost:${DEFAULT_PORT}`;
  return `${DEFAULT_PREVIEW_HOST}/design?session=${sessionId}&api=${encodeURIComponent(apiUrl)}`;
}

/**
 * Fetch session list with element counts from the bridge API.
 * Returns null if the bridge is not reachable.
 */
async function fetchSessions(port: number): Promise<SessionInfo[] | null> {
  const base = bridgeUrl(port);

  // 1. List sessions
  let sessions: SessionMeta[];
  try {
    const res = await fetch(`${base}/api/sessions`);
    if (!res.ok) return null;
    const body = (await res.json()) as { ok: boolean; sessions: SessionMeta[] };
    sessions = body.sessions;
  } catch {
    return null;
  }

  // 2. For each session, fetch state to get element count
  const infos: SessionInfo[] = [];
  for (const meta of sessions) {
    let elementCount = 0;
    try {
      const stateRes = await fetch(`${base}/api/sessions/${meta.id}/state`);
      if (stateRes.ok) {
        const state = (await stateRes.json()) as SessionState;
        elementCount = Object.keys(state.spec.elements).length;
      }
    } catch {
      // If we can't fetch state, still show the session with 0 elements
    }
    infos.push({ meta, elementCount });
  }

  return infos;
}

/**
 * Format and print a session list to the terminal.
 */
function printSessionList(sessions: SessionInfo[], port: number): void {
  if (sessions.length === 0) {
    logger.log(pc.dim("  No active sessions."));
    return;
  }

  for (let i = 0; i < sessions.length; i++) {
    const { meta, elementCount } = sessions[i];
    const isLast = i === sessions.length - 1;
    const connector = isLast ? "\u2514\u2500" : "\u251C\u2500";
    const name = pc.bold(meta.name);
    const count = pc.dim(
      `${elementCount} element${elementCount !== 1 ? "s" : ""}`,
    );
    const url = pc.cyan(previewUrl(meta.id, port));
    logger.log(`  ${connector} ${name}  ${count}   ${url}`);
  }
}

// ---------------------------------------------------------------------------
// bridge start
// ---------------------------------------------------------------------------

interface BridgeStartOptions {
  port?: string;
}

export async function bridgeStart(options: BridgeStartOptions): Promise<void> {
  const port = parsePort(options.port);

  let BridgeServer: typeof import("@prototyperco/bridge").BridgeServer;
  try {
    ({ BridgeServer } = await import("@prototyperco/bridge"));
  } catch {
    throw new Error(
      "Failed to import @prototyperco/bridge. Make sure it is installed.",
    );
  }

  const server = new BridgeServer({ port });
  const actualPort = await server.start();
  const base = bridgeUrl(actualPort);

  logger.break();
  logger.log(`Prototyper Bridge starting on port ${actualPort}...`);
  logger.log(`Bridge ready: ${pc.cyan(base)}`);
  logger.log(
    `Preview:      ${pc.cyan(`${DEFAULT_PREVIEW_HOST}/design?api=${encodeURIComponent(base)}`)}`,
  );
  logger.break();
  logger.log("Create a session:");
  logger.log(`  In Claude Code: ${pc.dim("use design_create tool")}`);
  logger.log(
    `  Via API:        ${pc.dim(`curl -X POST ${base}/api/sessions -H "Content-Type: application/json" -d '{"name": "My Design"}'`)}`,
  );
  logger.break();
  logger.log(`Press ${pc.dim("Ctrl+C")} to stop.`);

  // Keep process alive — the HTTP server already does this, but handle SIGINT
  // gracefully so the user gets a clean exit.
  const shutdown = () => {
    logger.log("\nShutting down bridge server...");
    server.stop();
    process.exit(0);
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

// ---------------------------------------------------------------------------
// bridge status
// ---------------------------------------------------------------------------

interface BridgeStatusOptions {
  port?: string;
  json?: boolean;
}

export async function bridgeStatus(
  options: BridgeStatusOptions,
): Promise<void> {
  const port = parsePort(options.port);
  const base = bridgeUrl(port);
  const healthUrl = `${base}/health`;

  try {
    const response = await fetch(healthUrl);
    if (!response.ok) {
      if (options.json) {
        console.log(JSON.stringify({ running: false, port }));
      } else {
        logger.warn(`Bridge server returned status ${response.status}`);
      }
      return;
    }

    // Bridge is running — fetch session details
    const sessions = await fetchSessions(port);

    if (options.json) {
      console.log(
        JSON.stringify({
          running: true,
          port,
          url: base,
          sessions:
            sessions?.map((s) => ({
              id: s.meta.id,
              name: s.meta.name,
              description: s.meta.description,
              elementCount: s.elementCount,
              revision: s.meta.revision,
              previewUrl: previewUrl(s.meta.id, port),
              createdAt: s.meta.createdAt,
              updatedAt: s.meta.updatedAt,
            })) ?? [],
        }),
      );
      return;
    }

    logger.break();
    logger.log(`Bridge Status: ${pc.green("Running")} on ${pc.cyan(base)}`);
    logger.break();

    if (sessions && sessions.length > 0) {
      logger.log(`Active Sessions (${sessions.length}):`);
      printSessionList(sessions, port);
    } else {
      logger.log(pc.dim("No active sessions."));
    }
    logger.break();
  } catch {
    if (options.json) {
      console.log(JSON.stringify({ running: false, port, sessions: [] }));
    } else {
      logger.log(`Bridge Status: ${pc.red("Not running")} on :${port}`);
    }
  }
}

// ---------------------------------------------------------------------------
// bridge sessions
// ---------------------------------------------------------------------------

interface BridgeSessionsOptions {
  port?: string;
  json?: boolean;
}

export async function bridgeSessions(
  options: BridgeSessionsOptions,
): Promise<void> {
  const port = parsePort(options.port);
  const base = bridgeUrl(port);

  // Check health first
  try {
    const healthRes = await fetch(`${base}/health`);
    if (!healthRes.ok) {
      throw new Error("unhealthy");
    }
  } catch {
    if (options.json) {
      console.log(
        JSON.stringify({ error: "Bridge is not running", sessions: [] }),
      );
    } else {
      logger.log(
        `Bridge is ${pc.red("not running")} on :${port}. Agents normally auto-start it on ${pc.cyan("design_create")}; use ${pc.cyan("bunx @prototyperco/cli bridge start")} for manual debugging.`,
      );
    }
    return;
  }

  const sessions = await fetchSessions(port);

  if (options.json) {
    console.log(
      JSON.stringify({
        sessions:
          sessions?.map((s) => ({
            id: s.meta.id,
            name: s.meta.name,
            description: s.meta.description,
            elementCount: s.elementCount,
            revision: s.meta.revision,
            previewUrl: previewUrl(s.meta.id, port),
            createdAt: s.meta.createdAt,
            updatedAt: s.meta.updatedAt,
          })) ?? [],
      }),
    );
    return;
  }

  if (!sessions || sessions.length === 0) {
    logger.log(pc.dim("No active sessions."));
    return;
  }

  logger.break();
  logger.log(`Active Sessions (${sessions.length}):`);
  printSessionList(sessions, port);
  logger.break();
}

// ---------------------------------------------------------------------------
// bridge stop
// ---------------------------------------------------------------------------

interface BridgeStopOptions {
  port?: string;
}

export async function bridgeStop(options: BridgeStopOptions): Promise<void> {
  const port = parsePort(options.port);
  const healthUrl = `${bridgeUrl(port)}/health`;

  try {
    const response = await fetch(healthUrl);
    if (response.ok) {
      logger.info(`Bridge server is running on :${port}.`);
      logger.info(
        `To stop it, press ${pc.cyan("Ctrl+C")} in the terminal where it was started.`,
      );
    } else {
      logger.info("Bridge server is not running.");
    }
  } catch {
    logger.info("Bridge server is not running.");
  }
}
