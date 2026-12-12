import { describe, it, expect, vi, afterEach } from "vitest";
import { MAX_RESPONSE_SIZE } from "../src/fetch.js";

/**
 * Tests for MCP response size limits (M1.5).
 * Responses larger than 5MB must be rejected.
 */

describe("fetch response size limits", () => {
  const originalFetch = globalThis.fetch;

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it("MAX_RESPONSE_SIZE is 5MB", () => {
    expect(MAX_RESPONSE_SIZE).toBe(5_242_880);
  });

  it("rejects response with Content-Length > 5MB", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      headers: new Headers({
        "content-length": "10000000", // 10MB
      }),
      body: null,
      text: vi.fn().mockResolvedValue("x"),
    });

    // Re-import to use the mocked fetch
    const { fetchText } = await import("../src/fetch.js");

    await expect(fetchText("https://example.com/large")).rejects.toThrow(
      "Response too large",
    );
  });

  it("allows response with Content-Length < 5MB", async () => {
    const smallBody = "hello world";
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      headers: new Headers({
        "content-length": String(smallBody.length),
      }),
      body: null,
      text: vi.fn().mockResolvedValue(smallBody),
    });

    const { fetchText } = await import("../src/fetch.js");

    const result = await fetchText("https://example.com/small");
    expect(result).toBe(smallBody);
  });

  it("rejects streaming response exceeding 5MB (no Content-Length)", async () => {
    // Create a ReadableStream that produces more than 5MB
    const chunkSize = 1_000_000; // 1MB chunks
    let chunksSent = 0;
    const stream = new ReadableStream<Uint8Array>({
      pull(controller) {
        if (chunksSent >= 6) {
          controller.close();
          return;
        }
        controller.enqueue(new Uint8Array(chunkSize));
        chunksSent++;
      },
    });

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      headers: new Headers({}), // No Content-Length
      body: stream,
    });

    const { fetchText } = await import("../src/fetch.js");

    await expect(fetchText("https://example.com/stream")).rejects.toThrow(
      "Response too large",
    );
  });

  it("fetchJSON also enforces size limit", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      headers: new Headers({
        "content-length": "10000000",
      }),
      body: null,
      text: vi.fn().mockResolvedValue("{}"),
    });

    const { fetchJSON } = await import("../src/fetch.js");

    await expect(fetchJSON("https://example.com/large.json")).rejects.toThrow(
      "Response too large",
    );
  });
});
