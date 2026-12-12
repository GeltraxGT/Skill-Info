// =============================================================================
// RPC Bridge — Bidirectional RPC over Hocuspocus Stateless Messages
// =============================================================================
// Allows the REST API to call methods on connected browser clients and await
// their responses. Uses Hocuspocus stateless messaging for transport.

import type { Hocuspocus } from "@hocuspocus/server";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface RPCRequest {
  type: "rpc.request";
  requestId: string;
  method: string;
  params: unknown;
}

export interface RPCResponse {
  type: "rpc.response";
  requestId: string;
  ok: boolean;
  result?: unknown;
  error?: string;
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

// ---------------------------------------------------------------------------
// RPCBridge
// ---------------------------------------------------------------------------

const DEFAULT_TIMEOUT_MS = 10_000;

interface PendingEntry {
  sessionId: string;
  resolve: (value: RPCResult) => void;
  reject: (reason: RPCError) => void;
  timer: ReturnType<typeof setTimeout>;
}

export class RPCBridge {
  private pending = new Map<string, PendingEntry>();
  private hocuspocus: Hocuspocus | null = null;

  setHocuspocus(hp: Hocuspocus): void {
    this.hocuspocus = hp;
  }

  /**
   * Send an RPC request to all browser clients connected to a session
   * and await the first response.
   */
  call(
    sessionId: string,
    method: string,
    params: unknown,
    timeoutMs?: number,
  ): Promise<RPCResult> {
    if (!this.hocuspocus) {
      return Promise.reject({
        ok: false,
        error: "Hocuspocus not initialized",
        code: "INTERNAL",
      } satisfies RPCError);
    }

    // Check if any clients are connected to this session
    const connectionCount = this.getConnectionCount(sessionId);
    if (connectionCount === 0) {
      return Promise.reject({
        ok: false,
        error: "No viewers connected to this session",
        code: "NO_VIEWERS",
      } satisfies RPCError);
    }

    const requestId = crypto.randomUUID();
    const timeout = timeoutMs ?? DEFAULT_TIMEOUT_MS;

    const promise = new Promise<RPCResult>((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(requestId);
        reject({
          ok: false,
          error: `RPC timed out after ${timeout}ms`,
          code: "RPC_TIMEOUT",
        } satisfies RPCError);
      }, timeout);

      this.pending.set(requestId, { sessionId, resolve, reject, timer });
    });

    // Broadcast RPC request to all clients in this session via stateless message
    const message: RPCRequest = {
      type: "rpc.request",
      requestId,
      method,
      params,
    };

    const payload = JSON.stringify(message);

    // Send to all connections on this document
    const doc = this.hocuspocus.documents.get(sessionId);
    if (doc) {
      doc.getConnections().forEach((connection) => {
        try {
          connection.sendStateless(payload);
        } catch {
          // Connection may have closed; ignore
        }
      });
    }

    return promise;
  }

  /**
   * Handle an RPC response from a browser client.
   */
  handleResponse(msg: RPCResponse): void {
    const entry = this.pending.get(msg.requestId);
    if (!entry) return; // Unknown or already resolved — ignore

    clearTimeout(entry.timer);
    this.pending.delete(msg.requestId);

    if (msg.ok) {
      entry.resolve({ ok: true, result: msg.result });
    } else {
      entry.reject({
        ok: false,
        error: msg.error ?? "Unknown RPC error",
        code: "RPC_ERROR",
      });
    }
  }

  /**
   * Clear all pending RPCs for a specific session.
   */
  cleanup(sessionId: string): void {
    for (const [requestId, entry] of this.pending) {
      if (entry.sessionId === sessionId) {
        clearTimeout(entry.timer);
        entry.reject({
          ok: false,
          error: "Session closed",
          code: "SESSION_CLOSED",
        });
        this.pending.delete(requestId);
      }
    }
  }

  /**
   * Get the number of pending RPC calls (useful for testing).
   */
  getPendingCount(): number {
    return this.pending.size;
  }

  private getConnectionCount(sessionId: string): number {
    if (!this.hocuspocus) return 0;
    const doc = this.hocuspocus.documents.get(sessionId);
    return doc ? doc.getConnections().length : 0;
  }
}
