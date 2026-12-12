import { describe, it, expect, afterEach } from "vitest";
import { SSEManager } from "../src/preview/sse.js";
import { ServerResponse } from "node:http";
import { EventEmitter } from "node:events";

/**
 * Create a mock ServerResponse that captures written data.
 */
function createMockResponse(): ServerResponse & {
  chunks: string[];
  ended: boolean;
} {
  const emitter = new EventEmitter();
  const mock = Object.assign(emitter, {
    chunks: [] as string[],
    ended: false,
    write(chunk: string) {
      mock.chunks.push(chunk);
      return true;
    },
    end() {
      mock.ended = true;
    },
    // Needed for type compatibility
    writeHead: () => mock,
    setHeader: () => mock,
  }) as unknown as ServerResponse & { chunks: string[]; ended: boolean };
  return mock;
}

describe("SSEManager", () => {
  let sse: SSEManager;

  afterEach(() => {
    sse?.close();
  });

  it("addConnection tracks client", () => {
    sse = new SSEManager();
    const res = createMockResponse();
    sse.addConnection("session-1", res);
    expect(sse.getConnectionCount("session-1")).toBe(1);
  });

  it("broadcast sends to connected clients", () => {
    sse = new SSEManager();
    const res = createMockResponse();
    sse.addConnection("session-1", res);
    sse.broadcast("session-1", { type: "test", data: { hello: "world" } });

    expect(res.chunks.length).toBeGreaterThan(0);
    const payload = res.chunks.join("");
    expect(payload).toContain("event: test");
    expect(payload).toContain('"hello":"world"');
  });

  it("broadcast sends named events with JSON data", () => {
    sse = new SSEManager();
    const res = createMockResponse();
    sse.addConnection("session-1", res);
    sse.broadcast("session-1", {
      type: "spec.updated",
      data: { revision: 5, spec: { root: "r" } },
    });

    const payload = res.chunks.join("");
    expect(payload).toContain("event: spec.updated\n");
    expect(payload).toContain("data: ");
    // Verify JSON is parseable
    const dataLine = payload.split("\n").find((l) => l.startsWith("data: "));
    expect(dataLine).toBeDefined();
    const parsed = JSON.parse(dataLine!.slice("data: ".length));
    expect(parsed.revision).toBe(5);
  });

  it("broadcast does nothing for unknown session", () => {
    sse = new SSEManager();
    // Should not throw
    sse.broadcast("nonexistent", { type: "test", data: {} });
  });

  it("removeConnection cleans up", () => {
    sse = new SSEManager();
    const res = createMockResponse();
    sse.addConnection("session-1", res);
    expect(sse.getConnectionCount("session-1")).toBe(1);

    sse.removeConnection("session-1", res);
    expect(sse.getConnectionCount("session-1")).toBe(0);
  });

  it("removeConnection for unknown session is safe", () => {
    sse = new SSEManager();
    const res = createMockResponse();
    expect(() => sse.removeConnection("nonexistent", res)).not.toThrow();
  });

  it("getConnectionCount returns correct count", () => {
    sse = new SSEManager();
    expect(sse.getConnectionCount()).toBe(0);

    const res1 = createMockResponse();
    const res2 = createMockResponse();
    const res3 = createMockResponse();

    sse.addConnection("session-1", res1);
    sse.addConnection("session-1", res2);
    sse.addConnection("session-2", res3);

    expect(sse.getConnectionCount("session-1")).toBe(2);
    expect(sse.getConnectionCount("session-2")).toBe(1);
    expect(sse.getConnectionCount()).toBe(3);
  });

  it("getConnectionCount returns 0 for unknown session", () => {
    sse = new SSEManager();
    expect(sse.getConnectionCount("nonexistent")).toBe(0);
  });

  it("close ends all connections", () => {
    sse = new SSEManager();
    const res1 = createMockResponse();
    const res2 = createMockResponse();

    sse.addConnection("session-1", res1);
    sse.addConnection("session-2", res2);

    sse.close();

    expect(res1.ended).toBe(true);
    expect(res2.ended).toBe(true);
    expect(sse.getConnectionCount()).toBe(0);
  });

  it("auto-removes connection on close event", () => {
    sse = new SSEManager();
    const res = createMockResponse();
    sse.addConnection("session-1", res);
    expect(sse.getConnectionCount("session-1")).toBe(1);

    // Simulate the response closing
    res.emit("close");
    expect(sse.getConnectionCount("session-1")).toBe(0);
  });

  it("broadcast to multiple clients", () => {
    sse = new SSEManager();
    const res1 = createMockResponse();
    const res2 = createMockResponse();

    sse.addConnection("session-1", res1);
    sse.addConnection("session-1", res2);

    sse.broadcast("session-1", { type: "update", data: { v: 1 } });

    expect(res1.chunks.length).toBeGreaterThan(0);
    expect(res2.chunks.length).toBeGreaterThan(0);
    expect(res1.chunks.join("")).toBe(res2.chunks.join(""));
  });
});
