// =============================================================================
// Preview HTTP Server — serves the design preview page and SSE events
// =============================================================================

import http from "node:http";
import fs from "node:fs";
import { SSEManager } from "./sse.js";
import { readSession } from "../session/ipc.js";
import { generatePreviewHTML } from "./page.js";
import type { SessionEvent } from "../session/types.js";

export interface PreviewServerOptions {
  sessionsDir: string;
  port: number;
}

export class PreviewServer {
  private server: http.Server;
  private sse: SSEManager;
  private sessionsDir: string;
  private fileWatchers = new Map<string, () => void>(); // sessionId -> unwatch

  constructor(options: PreviewServerOptions) {
    this.sessionsDir = options.sessionsDir;
    this.sse = new SSEManager();
    this.server = http.createServer((req, res) => this.handleRequest(req, res));
    this.watchSessionsDir();
  }

  async start(port: number): Promise<void> {
    return new Promise((resolve, reject) => {
      this.server.listen(port, () => resolve());
      this.server.on("error", reject);
    });
  }

  stop(): void {
    this.sse.close();
    for (const unwatch of this.fileWatchers.values()) unwatch();
    this.fileWatchers.clear();
    this.server.close();
  }

  getSSEManager(): SSEManager {
    return this.sse;
  }

  private handleRequest(
    req: http.IncomingMessage,
    res: http.ServerResponse,
  ): void {
    try {
      const url = new URL(req.url || "/", `http://localhost`);
      const pathname = url.pathname;

      // CORS headers
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");

      if (req.method === "OPTIONS") {
        res.writeHead(204);
        res.end();
        return;
      }

      // Route matching
      if (pathname === "/" || pathname === "/index.html") {
        return this.servePreviewPage(res);
      }
      if (pathname === "/events") {
        const sessionId = url.searchParams.get("session");
        if (!sessionId) {
          res.writeHead(400);
          res.end("Missing session parameter");
          return;
        }
        return this.serveSSE(sessionId, res);
      }
      if (pathname === "/health") {
        return this.serveHealth(res);
      }
      if (pathname.startsWith("/api/session/")) {
        const id = pathname.slice("/api/session/".length);
        return this.serveSessionMeta(id, res);
      }
      if (pathname.startsWith("/api/spec/")) {
        const id = pathname.slice("/api/spec/".length);
        return this.serveSpec(id, res);
      }
      if (pathname.startsWith("/api/theme/")) {
        const id = pathname.slice("/api/theme/".length);
        return this.serveTheme(id, res);
      }

      res.writeHead(404);
      res.end("Not found");
    } catch (error) {
      // Catch-all: prevent unhandled errors from crashing the server
      console.error(
        "[preview-server] Unhandled error:",
        error instanceof Error ? error.message : String(error),
      );
      if (!res.headersSent) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            error: "Internal server error",
            message: error instanceof Error ? error.message : String(error),
          }),
        );
      }
    }
  }

  private servePreviewPage(res: http.ServerResponse): void {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(generatePreviewHTML());
  }

  private serveSSE(sessionId: string, res: http.ServerResponse): void {
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    });
    res.write(":connected\n\n");
    this.sse.addConnection(sessionId, res);
    this.ensureWatching(sessionId);
  }

  private serveHealth(res: http.ServerResponse): void {
    let sessionCount = 0;
    try {
      const files = fs.readdirSync(this.sessionsDir);
      sessionCount = files.filter((f) => f.endsWith(".json")).length;
    } catch {
      // Directory may not exist yet
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        ok: true,
        sessions: sessionCount,
        connections: this.sse.getConnectionCount(),
      }),
    );
  }

  private serveSessionMeta(id: string, res: http.ServerResponse): void {
    const session = readSession(this.sessionsDir, id);
    if (!session) {
      res.writeHead(404);
      res.end(JSON.stringify({ error: "Session not found" }));
      return;
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        id: session.id,
        name: session.name,
        description: session.description,
        revision: session.revision,
        componentCount: Object.keys(session.spec.elements).length,
        createdAt: session.createdAt,
        updatedAt: session.updatedAt,
      }),
    );
  }

  private serveSpec(id: string, res: http.ServerResponse): void {
    const session = readSession(this.sessionsDir, id);
    if (!session) {
      res.writeHead(404);
      res.end(JSON.stringify({ error: "Session not found" }));
      return;
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(session.spec));
  }

  private serveTheme(id: string, res: http.ServerResponse): void {
    const session = readSession(this.sessionsDir, id);
    if (!session) {
      res.writeHead(404);
      res.end(JSON.stringify({ error: "Session not found" }));
      return;
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ theme: session.theme, css: session.themeCSS }));
  }

  /**
   * Watch the events JSONL file for a session and broadcast changes via SSE.
   * Starts a file watcher if one isn't already running for this session.
   * Creates the events file if it doesn't exist yet so fs.watch works immediately.
   */
  private ensureWatching(sessionId: string): void {
    if (this.fileWatchers.has(sessionId)) return;

    const eventsFile = `${this.sessionsDir}/${sessionId}.events.jsonl`;

    // Ensure the file exists so fs.watch can attach immediately
    try {
      if (!fs.existsSync(eventsFile)) {
        fs.writeFileSync(eventsFile, "", "utf-8");
      }
    } catch {
      // If we can't create the file, fall back to polling
      this.watchForFileCreation(sessionId, eventsFile);
      return;
    }

    let lastLineCount = 0;
    try {
      const content = fs.readFileSync(eventsFile, "utf-8");
      lastLineCount = content.split("\n").filter((l) => l.trim()).length;
    } catch {
      // File may have been removed between existence check and read
    }

    try {
      const watcher = fs.watch(eventsFile, () => {
        try {
          const content = fs.readFileSync(eventsFile, "utf-8");
          const lines = content.split("\n").filter((l) => l.trim());
          if (lines.length > lastLineCount) {
            const newLines = lines.slice(lastLineCount);
            lastLineCount = lines.length;
            for (const line of newLines) {
              try {
                const event = JSON.parse(line) as SessionEvent;
                this.handleSessionEvent(event);
              } catch {
                // Skip malformed lines
              }
            }
          }
        } catch {
          // Ignore transient read errors
        }
      });
      this.fileWatchers.set(sessionId, () => watcher.close());
    } catch {
      // fs.watch failed — fall back to polling
      this.watchForFileCreation(sessionId, eventsFile);
    }
  }

  private watchForFileCreation(sessionId: string, eventsFile: string): void {
    let lastLineCount = 0;

    const interval = setInterval(() => {
      try {
        const content = fs.readFileSync(eventsFile, "utf-8");
        const lines = content.split("\n").filter((l) => l.trim());
        if (lines.length > lastLineCount) {
          const newLines = lines.slice(lastLineCount);
          lastLineCount = lines.length;
          for (const line of newLines) {
            try {
              const event = JSON.parse(line) as SessionEvent;
              this.handleSessionEvent(event);
            } catch {
              // Skip malformed lines
            }
          }
        }
      } catch {
        // File doesn't exist yet — keep polling
      }
    }, 100);
    // Stop polling after 60s
    const timeout = setTimeout(() => clearInterval(interval), 60_000);
    this.fileWatchers.set(sessionId, () => {
      clearInterval(interval);
      clearTimeout(timeout);
    });
  }

  private handleSessionEvent(event: SessionEvent): void {
    const session = readSession(this.sessionsDir, event.sessionId);

    // Session file may have been deleted between the event write and this read.
    // Log a warning but continue — the SSE event will carry null-ish data, and
    // the browser client is expected to handle that gracefully.
    if (!session && event.type !== "session.closed") {
      console.error(
        `[preview-server] Session file missing for ${event.sessionId} during ${event.type} event`,
      );
    }

    switch (event.type) {
      case "spec.updated":
        this.sse.broadcast(event.sessionId, {
          type: "spec.updated",
          data: {
            spec: session?.spec ?? null,
            revision: event.revision,
            patches: event.patches,
          },
        });
        break;
      case "theme.updated":
        this.sse.broadcast(event.sessionId, {
          type: "theme.updated",
          data: {
            theme: session?.theme ?? null,
            css: session?.themeCSS ?? "",
            revision: event.revision,
          },
        });
        break;
      case "session.closed":
        this.sse.broadcast(event.sessionId, {
          type: "session.closed",
          data: {},
        });
        // Cleanup watcher for this session
        const unwatch = this.fileWatchers.get(event.sessionId);
        if (unwatch) {
          unwatch();
          this.fileWatchers.delete(event.sessionId);
        }
        break;
    }
  }

  /**
   * Ensure the sessions directory exists on startup.
   */
  private watchSessionsDir(): void {
    try {
      fs.mkdirSync(this.sessionsDir, { recursive: true });
    } catch {
      // Directory may already exist
    }
  }
}
