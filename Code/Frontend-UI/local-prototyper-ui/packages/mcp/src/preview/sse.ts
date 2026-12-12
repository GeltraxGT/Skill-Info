// =============================================================================
// SSE Connection Manager — manages Server-Sent Events connections per session
// =============================================================================

import type { ServerResponse } from "node:http";

export class SSEManager {
  private connections = new Map<string, Set<ServerResponse>>();
  private keepaliveInterval: ReturnType<typeof setInterval> | null = null;

  constructor() {
    // Send keepalive comments every 15s to prevent proxy/browser timeouts
    this.keepaliveInterval = setInterval(() => {
      for (const [sessionId, clients] of this.connections) {
        for (const res of clients) {
          try {
            res.write(":keepalive\n\n");
          } catch {
            this.removeConnection(sessionId, res);
          }
        }
      }
    }, 15_000);
  }

  /**
   * Register an SSE client for a given session.
   * Automatically removes the connection when the response closes.
   */
  addConnection(sessionId: string, res: ServerResponse): void {
    if (!this.connections.has(sessionId)) {
      this.connections.set(sessionId, new Set());
    }
    this.connections.get(sessionId)!.add(res);

    // Auto-cleanup on close
    res.on("close", () => this.removeConnection(sessionId, res));
  }

  /**
   * Remove a specific client connection.
   */
  removeConnection(sessionId: string, res: ServerResponse): void {
    const clients = this.connections.get(sessionId);
    if (clients) {
      clients.delete(res);
      if (clients.size === 0) this.connections.delete(sessionId);
    }
  }

  /**
   * Broadcast a named event to all clients connected to a session.
   */
  broadcast(sessionId: string, event: { type: string; data: unknown }): void {
    const clients = this.connections.get(sessionId);
    if (!clients) return;
    const payload = `event: ${event.type}\ndata: ${JSON.stringify(event.data)}\n\n`;
    for (const res of clients) {
      try {
        res.write(payload);
      } catch {
        this.removeConnection(sessionId, res);
      }
    }
  }

  /**
   * Return the number of active connections, optionally filtered by session.
   */
  getConnectionCount(sessionId?: string): number {
    if (sessionId) return this.connections.get(sessionId)?.size ?? 0;
    let total = 0;
    for (const clients of this.connections.values()) total += clients.size;
    return total;
  }

  /**
   * Close all connections and stop the keepalive timer.
   */
  close(): void {
    if (this.keepaliveInterval) clearInterval(this.keepaliveInterval);
    this.keepaliveInterval = null;
    for (const [, clients] of this.connections) {
      for (const res of clients) {
        try {
          res.end();
        } catch {
          // Ignore — client may already be gone
        }
      }
    }
    this.connections.clear();
  }
}
