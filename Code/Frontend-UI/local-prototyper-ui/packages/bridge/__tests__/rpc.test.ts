// =============================================================================
// Tests — RPC Bridge
// =============================================================================

import { describe, it, expect, beforeEach } from "vitest";
import { RPCBridge, type RPCResponse, type RPCError } from "../src/rpc.js";

// ---------------------------------------------------------------------------
// Helpers — Minimal mock Hocuspocus
// ---------------------------------------------------------------------------

interface MockConnection {
  sendStateless: (payload: string) => void;
  sentMessages: string[];
}

function createMockConnection(): MockConnection {
  const conn: MockConnection = {
    sentMessages: [],
    sendStateless(payload: string) {
      conn.sentMessages.push(payload);
    },
  };
  return conn;
}

function createMockHocuspocus(connections: Map<string, MockConnection[]>) {
  const documents = new Map<
    string,
    { name: string; getConnections: () => MockConnection[] }
  >();
  for (const [name, conns] of connections) {
    documents.set(name, {
      name,
      getConnections: () => conns,
    });
  }
  return { documents } as unknown as import("@hocuspocus/server").Hocuspocus;
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("RPCBridge", () => {
  let bridge: RPCBridge;

  beforeEach(() => {
    bridge = new RPCBridge();
  });

  it("rejects when hocuspocus is not set", async () => {
    await expect(bridge.call("session-1", "ping", {})).rejects.toMatchObject({
      ok: false,
      code: "INTERNAL",
    });
  });

  it("rejects with NO_VIEWERS when no connections exist", async () => {
    const hp = createMockHocuspocus(new Map());
    bridge.setHocuspocus(hp);

    await expect(bridge.call("session-1", "ping", {})).rejects.toMatchObject({
      ok: false,
      code: "NO_VIEWERS",
    });
  });

  it("rejects with NO_VIEWERS when session has no document", async () => {
    // Document exists but for a different session
    const conn = createMockConnection();
    const hp = createMockHocuspocus(new Map([["other-session", [conn]]]));
    bridge.setHocuspocus(hp);

    await expect(bridge.call("session-1", "ping", {})).rejects.toMatchObject({
      ok: false,
      code: "NO_VIEWERS",
    });
  });

  it("sends RPC request to connected clients", async () => {
    const conn = createMockConnection();
    const hp = createMockHocuspocus(new Map([["session-1", [conn]]]));
    bridge.setHocuspocus(hp);

    // Start call (don't await — it will timeout)
    const promise = bridge.call("session-1", "getRect", { selector: "#box" });

    // Verify message was sent
    expect(conn.sentMessages.length).toBe(1);
    const sent = JSON.parse(conn.sentMessages[0]);
    expect(sent.type).toBe("rpc.request");
    expect(sent.method).toBe("getRect");
    expect(sent.params).toEqual({ selector: "#box" });
    expect(sent.requestId).toBeTruthy();

    // Respond to resolve
    bridge.handleResponse({
      type: "rpc.response",
      requestId: sent.requestId,
      ok: true,
      result: { width: 100, height: 50 },
    });

    const result = await promise;
    expect(result.ok).toBe(true);
    expect(result.result).toEqual({ width: 100, height: 50 });
  });

  it("resolves when response is received", async () => {
    const conn = createMockConnection();
    const hp = createMockHocuspocus(new Map([["s1", [conn]]]));
    bridge.setHocuspocus(hp);

    const promise = bridge.call("s1", "echo", { msg: "hello" });

    const sent = JSON.parse(conn.sentMessages[0]);
    bridge.handleResponse({
      type: "rpc.response",
      requestId: sent.requestId,
      ok: true,
      result: "hello",
    });

    const result = await promise;
    expect(result).toEqual({ ok: true, result: "hello" });
  });

  it("rejects on timeout", async () => {
    const conn = createMockConnection();
    const hp = createMockHocuspocus(new Map([["s1", [conn]]]));
    bridge.setHocuspocus(hp);

    const promise = bridge.call("s1", "slow", {}, 50);

    await expect(promise).rejects.toMatchObject({
      ok: false,
      code: "RPC_TIMEOUT",
    });
  });

  it("rejects when browser reports error", async () => {
    const conn = createMockConnection();
    const hp = createMockHocuspocus(new Map([["s1", [conn]]]));
    bridge.setHocuspocus(hp);

    const promise = bridge.call("s1", "fail", {});
    const sent = JSON.parse(conn.sentMessages[0]);

    bridge.handleResponse({
      type: "rpc.response",
      requestId: sent.requestId,
      ok: false,
      error: "Element not found",
    });

    await expect(promise).rejects.toMatchObject({
      ok: false,
      error: "Element not found",
      code: "RPC_ERROR",
    });
  });

  it("handles multiple concurrent RPCs independently", async () => {
    const conn = createMockConnection();
    const hp = createMockHocuspocus(new Map([["s1", [conn]]]));
    bridge.setHocuspocus(hp);

    const p1 = bridge.call("s1", "method1", {});
    const p2 = bridge.call("s1", "method2", {});

    expect(conn.sentMessages.length).toBe(2);
    const sent1 = JSON.parse(conn.sentMessages[0]);
    const sent2 = JSON.parse(conn.sentMessages[1]);

    // Respond in reverse order
    bridge.handleResponse({
      type: "rpc.response",
      requestId: sent2.requestId,
      ok: true,
      result: "result2",
    });
    bridge.handleResponse({
      type: "rpc.response",
      requestId: sent1.requestId,
      ok: true,
      result: "result1",
    });

    expect(await p1).toEqual({ ok: true, result: "result1" });
    expect(await p2).toEqual({ ok: true, result: "result2" });
  });

  it("cleanup rejects pending RPCs for session", async () => {
    const conn = createMockConnection();
    const hp = createMockHocuspocus(new Map([["s1", [conn]]]));
    bridge.setHocuspocus(hp);

    const promise = bridge.call("s1", "method", {});
    expect(bridge.getPendingCount()).toBe(1);

    bridge.cleanup("s1");
    expect(bridge.getPendingCount()).toBe(0);

    await expect(promise).rejects.toMatchObject({
      ok: false,
      code: "SESSION_CLOSED",
    });
  });

  it("cleanup does not affect other sessions", async () => {
    const conn1 = createMockConnection();
    const conn2 = createMockConnection();
    const hp = createMockHocuspocus(
      new Map([
        ["s1", [conn1]],
        ["s2", [conn2]],
      ]),
    );
    bridge.setHocuspocus(hp);

    const p1 = bridge.call("s1", "m1", {});
    const p2 = bridge.call("s2", "m2", {});
    expect(bridge.getPendingCount()).toBe(2);

    bridge.cleanup("s1");
    expect(bridge.getPendingCount()).toBe(1);

    // s2 still pending
    const sent2 = JSON.parse(conn2.sentMessages[0]);
    bridge.handleResponse({
      type: "rpc.response",
      requestId: sent2.requestId,
      ok: true,
      result: "ok",
    });
    expect(await p2).toEqual({ ok: true, result: "ok" });

    await expect(p1).rejects.toMatchObject({ code: "SESSION_CLOSED" });
  });

  it("ignores unknown requestId", () => {
    // Should not throw
    bridge.handleResponse({
      type: "rpc.response",
      requestId: "unknown-id",
      ok: true,
      result: "whatever",
    });
    expect(bridge.getPendingCount()).toBe(0);
  });

  it("ignores duplicate responses", async () => {
    const conn = createMockConnection();
    const hp = createMockHocuspocus(new Map([["s1", [conn]]]));
    bridge.setHocuspocus(hp);

    const promise = bridge.call("s1", "echo", {});
    const sent = JSON.parse(conn.sentMessages[0]);

    bridge.handleResponse({
      type: "rpc.response",
      requestId: sent.requestId,
      ok: true,
      result: "first",
    });

    // Second response should be ignored (no error)
    bridge.handleResponse({
      type: "rpc.response",
      requestId: sent.requestId,
      ok: true,
      result: "second",
    });

    const result = await promise;
    expect(result.result).toBe("first");
  });

  it("sends to multiple connections", async () => {
    const conn1 = createMockConnection();
    const conn2 = createMockConnection();
    const hp = createMockHocuspocus(new Map([["s1", [conn1, conn2]]]));
    bridge.setHocuspocus(hp);

    const promise = bridge.call("s1", "broadcast", {});

    expect(conn1.sentMessages.length).toBe(1);
    expect(conn2.sentMessages.length).toBe(1);

    // First response wins
    const sent = JSON.parse(conn1.sentMessages[0]);
    bridge.handleResponse({
      type: "rpc.response",
      requestId: sent.requestId,
      ok: true,
      result: "from-conn1",
    });

    const result = await promise;
    expect(result.result).toBe("from-conn1");
  });

  it("handles connection.sendStateless throwing", async () => {
    const badConn: MockConnection = {
      sentMessages: [],
      sendStateless() {
        throw new Error("Connection closed");
      },
    };
    const goodConn = createMockConnection();
    const hp = createMockHocuspocus(new Map([["s1", [badConn, goodConn]]]));
    bridge.setHocuspocus(hp);

    const promise = bridge.call("s1", "resilient", {});

    // Good connection received the message
    expect(goodConn.sentMessages.length).toBe(1);

    const sent = JSON.parse(goodConn.sentMessages[0]);
    bridge.handleResponse({
      type: "rpc.response",
      requestId: sent.requestId,
      ok: true,
      result: "ok",
    });

    const result = await promise;
    expect(result.result).toBe("ok");
  });
});
