// =============================================================================
// BridgeServer — Hocuspocus + HTTP REST API
// =============================================================================
// A single node:http server that handles REST routes and upgrades WebSocket
// connections to the Hocuspocus Yjs server.

import { Hocuspocus } from "@hocuspocus/server";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { WebSocketServer, type WebSocket as WsWebSocket } from "ws";
import { loadYDoc, saveYDoc } from "./persistence.js";
import {
  createSession,
  getSession,
  getSessionState,
  deleteSession,
  getSessionIndex,
  hasSession,
  rebuildSessionIndex,
  getSessionTtlMs,
  runSessionSweepPass,
  startSessionSweepLoop,
  stopSessionSweepLoop,
  syncSessionFromDoc,
  syncSessionMeta,
  touchSession,
  type CreateSessionBody,
} from "./api/sessions.js";
import { handleApplyOps, type ApplyOpsBody } from "./api/ops.js";
import {
  handleUpdatePresence,
  clearPresence,
  setHocuspocus as setPresenceHocuspocus,
  startCleanupLoop,
  stopCleanupLoop,
  type UpdatePresenceBody,
} from "./api/presence.js";
import { RPCBridge, type RPCResponse } from "./rpc.js";
import { readAuditLog } from "./audit.js";
import {
  HttpError,
  LIMITS,
  RateLimiter,
  assertOpsWithinLimit,
  assertSpecWithinLimit,
  getClientIp,
  rateLimitError,
} from "./limits.js";
import { templates } from "./templates/index.js";
import { specToReact } from "./codegen.js";
import { generateThemeCSS } from "./theme/generate-css.js";
import {
  yDocToMeta,
  yDocToSpec,
  yDocToTheme,
  yDocToThemeCSS,
} from "./yjs/doc-schema.js";
import { VERSION } from "./version.js";

// ---------------------------------------------------------------------------
// Options
// ---------------------------------------------------------------------------

export interface BridgeServerOptions {
  port?: number; // default 4321
  host?: string; // default "0.0.0.0"
  persistDir?: string; // default ~/.prototyper-sessions
  publicUrl?: string; // default http://localhost:{port}
  sessionTtlMs?: number; // default SESSION_TTL_MS env or 24h
}

// ---------------------------------------------------------------------------
// BridgeServer
// ---------------------------------------------------------------------------

export class BridgeServer {
  private hocuspocus: Hocuspocus;
  private wss: WebSocketServer;
  private httpServer: http.Server;
  private port: number;
  private host: string;
  private persistDir: string;
  private publicUrl: string | undefined;
  private rpcBridge: RPCBridge;
  private sessionTtlMs: number;
  private createRateLimiter: RateLimiter;
  private opsRateLimiter: RateLimiter;

  constructor(options?: BridgeServerOptions) {
    this.port = options?.port ?? 4321;
    this.host = options?.host ?? "0.0.0.0";
    this.persistDir =
      options?.persistDir ?? path.join(os.homedir(), ".prototyper-sessions");
    this.publicUrl = options?.publicUrl;
    this.sessionTtlMs = options?.sessionTtlMs ?? getSessionTtlMs();

    this.rpcBridge = new RPCBridge();
    this.createRateLimiter = new RateLimiter(
      LIMITS.createRateLimit,
      LIMITS.rateLimitWindowMs,
    );
    this.opsRateLimiter = new RateLimiter(
      LIMITS.opsRateLimit,
      LIMITS.rateLimitWindowMs,
    );

    this.hocuspocus = new Hocuspocus({
      // Disable Hocuspocus's built-in WebSocket server — we'll handle upgrades ourselves
      port: undefined as unknown as number,
      address: undefined as unknown as string,
      quiet: true,

      onLoadDocument: async ({ documentName, document }) => {
        // documentName is the sessionId
        if (!loadYDoc(this.persistDir, documentName, document)) {
          getSessionIndex().delete(documentName);
          throw new Error(`Session "${documentName}" not found`);
        }

        syncSessionFromDoc(documentName, document);
      },

      onStoreDocument: async ({ documentName, document }) => {
        if (!hasSession(documentName)) {
          return;
        }

        saveYDoc(this.persistDir, documentName, document);
        syncSessionFromDoc(documentName, document);
      },

      onConnect: async ({ documentName }) => {
        if (!hasSession(documentName)) {
          throw new Error(`Session "${documentName}" not found`);
        }
        touchSession(documentName);
      },

      onChange: async ({ documentName, document }) => {
        if (!hasSession(documentName)) return;
        syncSessionFromDoc(documentName, document, {
          lastActivityAt: Date.now(),
        });
      },

      onDisconnect: async ({ documentName, clientsCount, document }) => {
        if (!hasSession(documentName)) return;

        const meta = yDocToMeta(document);
        syncSessionMeta(
          {
            ...meta,
            id: documentName,
            name: meta.name || "Untitled",
            description: meta.description ?? "",
            revision: meta.revision ?? 0,
            createdAt: meta.createdAt || new Date().toISOString(),
            updatedAt: meta.updatedAt || new Date().toISOString(),
          },
          {
            lastActivityAt: clientsCount === 0 ? Date.now() : undefined,
          },
        );
      },

      onStateless: async ({ payload }: { payload: string }) => {
        // Route RPC responses from browser clients
        try {
          const msg = JSON.parse(payload);
          if (msg.type === "rpc.response") {
            this.rpcBridge.handleResponse(msg as RPCResponse);
          }
        } catch {
          // Invalid JSON — ignore
        }
      },
    });

    // Give RPC bridge and presence access to Hocuspocus
    this.rpcBridge.setHocuspocus(this.hocuspocus);
    setPresenceHocuspocus(this.hocuspocus);

    // ws WebSocketServer in noServer mode — we manually upgrade
    this.wss = new WebSocketServer({ noServer: true });

    this.httpServer = http.createServer((req, res) => {
      this.handleRequest(req, res);
    });

    // WebSocket upgrade: use ws to upgrade, then hand the socket to Hocuspocus
    this.httpServer.on("upgrade", (req, socket, head) => {
      if (req.url === "/ws" || req.url?.startsWith("/ws?")) {
        this.wss.handleUpgrade(req, socket, head, (ws) => {
          this.hocuspocus.handleConnection(
            ws as unknown as import("ws").WebSocket,
            req,
          );
        });
      } else {
        socket.destroy();
      }
    });
  }

  // -------------------------------------------------------------------------
  // Start / Stop
  // -------------------------------------------------------------------------

  async start(): Promise<number> {
    rebuildSessionIndex(this.persistDir);
    startCleanupLoop();
    startSessionSweepLoop({
      hocuspocus: this.hocuspocus,
      persistDir: this.persistDir,
      ttlMs: this.sessionTtlMs,
      onDeleted: async (id) => {
        clearPresence(id);
        this.rpcBridge.cleanup(id);
      },
    });
    return new Promise((resolve, reject) => {
      this.httpServer.listen(this.port, this.host, () => {
        const addr = this.httpServer.address();
        const actualPort =
          typeof addr === "object" && addr ? addr.port : this.port;
        this.port = actualPort;
        resolve(actualPort);
      });
      this.httpServer.on("error", reject);
    });
  }

  stop(): void {
    stopCleanupLoop();
    stopSessionSweepLoop();
    this.httpServer.close();
    this.hocuspocus.destroy();
  }

  async runSessionSweep(now?: number): Promise<{ deletedIds: string[] }> {
    return runSessionSweepPass({
      hocuspocus: this.hocuspocus,
      persistDir: this.persistDir,
      ttlMs: this.sessionTtlMs,
      now,
      onDeleted: async (id) => {
        clearPresence(id);
        this.rpcBridge.cleanup(id);
      },
    });
  }

  /** Get the Hocuspocus instance (useful for testing). */
  getHocuspocus(): Hocuspocus {
    return this.hocuspocus;
  }

  /** Get the RPCBridge instance. */
  getRPCBridge(): RPCBridge {
    return this.rpcBridge;
  }

  // -------------------------------------------------------------------------
  // HTTP Request Router
  // -------------------------------------------------------------------------

  private async handleRequest(
    req: http.IncomingMessage,
    res: http.ServerResponse,
  ): Promise<void> {
    const url = new URL(req.url ?? "/", `http://localhost:${this.port}`);
    const method = req.method ?? "GET";
    const pathname = url.pathname;

    // CORS headers
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (method === "OPTIONS") {
      res.writeHead(204);
      res.end();
      return;
    }

    try {
      // GET /health
      if (method === "GET" && pathname === "/health") {
        this.json(res, 200, { ok: true });
        return;
      }

      // GET /.well-known/agent.json — Agent discovery
      if (method === "GET" && pathname === "/.well-known/agent.json") {
        this.json(res, 200, {
          name: "Prototyper Live Canvas",
          description:
            "Real-time AI-to-browser design system. Create and iterate on UI designs with live preview.",
          version: VERSION,
          capabilities: [
            "design-sessions",
            "real-time-preview",
            "theme-engine",
            "export",
          ],
          api: {
            base: this.publicUrl ?? `http://localhost:${this.port}`,
            websocket:
              (this.publicUrl ?? `http://localhost:${this.port}`).replace(
                /^http/,
                "ws",
              ) + "/ws",
            docs: "https://prototyper-ui.com/docs/design-bridge",
          },
          quickstart: {
            create:
              "POST /api/sessions with { name: string, spec?: Spec, theme?: ThemeParams }",
            preview:
              "Connect to /ws?documentName={sessionId} for real-time Yjs sync",
            update: "POST /api/sessions/{id}/ops with { ops: SpecOp[] }",
            theme:
              "POST /api/sessions/{id}/ops with { ops: [{ op: 'set_theme', theme }] }",
            export: "GET /api/sessions/{id}/export?format=react|css|json",
          },
        });
        return;
      }

      // GET /api/templates
      if (method === "GET" && pathname === "/api/templates") {
        this.json(res, 200, { ok: true, templates });
        return;
      }

      // POST /api/sessions
      if (method === "POST" && pathname === "/api/sessions") {
        this.checkRateLimit(
          req,
          res,
          this.createRateLimiter,
          "sessions:create",
        );
        const body = await this.readBody<CreateSessionBody>(req);
        assertSpecWithinLimit(body.spec);
        const result = await createSession(
          this.hocuspocus,
          this.persistDir,
          body,
        );
        this.json(res, 201, result);
        return;
      }

      // GET /api/sessions
      // Session discovery is intentionally disabled for hosted scratchpad use.
      // Browsers keep their own recent sessions in localStorage and fetch known
      // sessions by id.
      if (method === "GET" && pathname === "/api/sessions") {
        this.json(res, 200, { ok: true, sessions: [] });
        return;
      }

      // Match /api/sessions/:id routes
      const sessionMatch = pathname.match(/^\/api\/sessions\/([^/]+)(\/.*)?$/);
      if (sessionMatch) {
        const id = sessionMatch[1];
        const sub = sessionMatch[2] ?? "";

        // GET /api/sessions/:id
        if (method === "GET" && sub === "") {
          const result = await getSession(this.hocuspocus, id);
          if (!result) {
            this.json(res, 404, { error: "Session not found" });
            return;
          }
          this.json(res, 200, result);
          return;
        }

        // GET /api/sessions/:id/state
        if (method === "GET" && sub === "/state") {
          const result = await getSessionState(this.hocuspocus, id);
          if (!result) {
            this.json(res, 404, { error: "Session not found" });
            return;
          }
          this.json(res, 200, result);
          return;
        }

        // POST /api/sessions/:id/ops
        if (method === "POST" && sub === "/ops") {
          this.checkRateLimit(req, res, this.opsRateLimiter, "sessions:ops");
          const body = await this.readBody<ApplyOpsBody>(req);
          assertOpsWithinLimit(body.ops);
          const result = await handleApplyOps(
            this.hocuspocus,
            this.persistDir,
            id,
            body,
          );
          if (!result) {
            this.json(res, 404, { error: "Session not found" });
            return;
          }
          this.json(res, 200, result);
          return;
        }

        // POST /api/sessions/:id/presence
        if (method === "POST" && sub === "/presence") {
          const body = await this.readBody<UpdatePresenceBody>(req);
          const result = handleUpdatePresence(id, body);
          if (!result) {
            this.json(res, 404, { error: "Session not found" });
            return;
          }
          this.json(res, 200, result);
          return;
        }

        // POST /api/sessions/:id/rpc
        if (method === "POST" && sub === "/rpc") {
          if (!hasSession(id)) {
            this.json(res, 404, {
              ok: false,
              error: "Session not found",
              code: "SESSION_NOT_FOUND",
            });
            return;
          }

          const body = await this.readBody<{
            method: string;
            params?: unknown;
            timeoutMs?: number;
          }>(req);

          try {
            const result = await this.rpcBridge.call(
              id,
              body.method,
              body.params,
              body.timeoutMs,
            );
            this.json(res, 200, result);
          } catch (err) {
            const rpcErr = err as {
              ok: boolean;
              error: string;
              code: string;
            };
            this.json(res, 200, rpcErr);
          }
          return;
        }

        // GET /api/sessions/:id/history
        if (method === "GET" && sub === "/history") {
          if (!hasSession(id)) {
            this.json(res, 404, { error: "Session not found" });
            return;
          }

          const from = url.searchParams.has("from")
            ? parseInt(url.searchParams.get("from")!, 10)
            : undefined;
          const limit = url.searchParams.has("limit")
            ? parseInt(url.searchParams.get("limit")!, 10)
            : undefined;

          const entries = readAuditLog(this.persistDir, id, from, limit);
          this.json(res, 200, { ok: true, entries });
          return;
        }

        // GET /api/sessions/:id/export?format=react|css|json
        if (method === "GET" && sub === "/export") {
          if (!hasSession(id)) {
            this.json(res, 404, { error: "Session not found" });
            return;
          }

          const format = url.searchParams.get("format") || "react";
          const conn = await this.hocuspocus.openDirectConnection(id);
          const doc = conn.document!;

          try {
            if (format === "react") {
              const spec = yDocToSpec(doc);
              const code = specToReact(spec);
              await conn.disconnect();
              this.json(res, 200, {
                ok: true,
                code,
                format: "react",
                filename: "GeneratedUI.tsx",
              });
            } else if (format === "css") {
              const theme = yDocToTheme(doc);
              const code = generateThemeCSS(theme);
              await conn.disconnect();
              this.json(res, 200, {
                ok: true,
                code,
                format: "css",
                filename: "theme.css",
              });
            } else if (format === "json") {
              const spec = yDocToSpec(doc);
              const theme = yDocToTheme(doc);
              const code = JSON.stringify({ spec, theme }, null, 2);
              await conn.disconnect();
              this.json(res, 200, {
                ok: true,
                code,
                format: "json",
                filename: "design.json",
              });
            } else {
              await conn.disconnect();
              this.json(res, 400, {
                error: `Invalid format "${format}". Use react, css, or json.`,
              });
            }
          } catch (err) {
            await conn.disconnect();
            throw err;
          }
          return;
        }

        // DELETE /api/sessions/:id
        if (method === "DELETE" && sub === "") {
          const result = await deleteSession(
            this.hocuspocus,
            this.persistDir,
            id,
            {
              onDeleted: async (deletedId) => {
                clearPresence(deletedId);
                this.rpcBridge.cleanup(deletedId);
              },
            },
          );
          if (!result) {
            this.json(res, 404, { error: "Session not found" });
            return;
          }
          this.json(res, 200, result);
          return;
        }
      }

      // 404
      this.json(res, 404, { error: "Not found" });
    } catch (err) {
      if (err instanceof HttpError) {
        this.json(res, err.status, {
          ok: false,
          error: err.message,
          code: err.code,
        });
        return;
      }

      const message = err instanceof Error ? err.message : String(err);
      this.json(res, 500, { error: message });
    }
  }

  // -------------------------------------------------------------------------
  // Helpers
  // -------------------------------------------------------------------------

  private json(res: http.ServerResponse, status: number, body: unknown): void {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(body));
  }

  private checkRateLimit(
    req: http.IncomingMessage,
    res: http.ServerResponse,
    limiter: RateLimiter,
    scope: string,
  ): void {
    const result = limiter.check(`${scope}:${getClientIp(req)}`);
    res.setHeader("RateLimit-Limit", String(result.limit));
    res.setHeader("RateLimit-Remaining", String(result.remaining));
    res.setHeader("RateLimit-Reset", String(Math.ceil(result.resetAt / 1000)));

    if (!result.ok) {
      throw rateLimitError(result);
    }
  }

  private readBody<T>(req: http.IncomingMessage): Promise<T> {
    return new Promise((resolve, reject) => {
      const chunks: Buffer[] = [];
      let bytes = 0;
      let settled = false;

      req.on("data", (chunk: Buffer) => {
        if (settled) return;

        bytes += chunk.byteLength;
        if (bytes > LIMITS.maxJsonBodyBytes) {
          settled = true;
          reject(
            new HttpError(
              413,
              `JSON body is too large. Limit is ${LIMITS.maxJsonBodyBytes} bytes.`,
              "BODY_TOO_LARGE",
            ),
          );
          return;
        }
        chunks.push(chunk);
      });
      req.on("end", () => {
        if (settled) return;

        try {
          const raw = Buffer.concat(chunks).toString("utf-8");
          settled = true;
          resolve(raw ? JSON.parse(raw) : ({} as T));
        } catch (err) {
          settled = true;
          reject(new HttpError(400, "Invalid JSON body", "INVALID_JSON"));
        }
      });
      req.on("error", reject);
    });
  }
}
