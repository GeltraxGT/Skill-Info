import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

// We test the SSE parsing logic directly since the provider function
// wraps fetch which we need to mock.

describe("Anthropic SSE parsing", () => {
  const originalFetch = globalThis.fetch;

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  function createSSEStream(lines: string[]): ReadableStream<Uint8Array> {
    const encoder = new TextEncoder();
    let index = 0;
    return new ReadableStream<Uint8Array>({
      pull(controller) {
        if (index < lines.length) {
          controller.enqueue(encoder.encode(lines[index]! + "\n"));
          index++;
        } else {
          controller.close();
        }
      },
    });
  }

  async function collectStream(
    stream: ReadableStream<string>,
  ): Promise<string[]> {
    const reader = stream.getReader();
    const chunks: string[] = [];
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
    }
    return chunks;
  }

  it("creates provider with stream method", async () => {
    const { createAnthropicProvider } =
      await import("../../src/server/providers/anthropic");
    const provider = createAnthropicProvider();
    expect(provider).toHaveProperty("stream");
    expect(typeof provider.stream).toBe("function");
  });

  it("throws on non-200 response", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 401,
      text: () => Promise.resolve("Unauthorized"),
    });

    const { createAnthropicProvider } =
      await import("../../src/server/providers/anthropic");
    const provider = createAnthropicProvider();

    await expect(
      provider.stream({
        model: "claude-sonnet-4-20250514",
        systemPrompt: "test",
        userPrompt: "test",
        maxTokens: 100,
        apiKey: "bad-key",
      }),
    ).rejects.toThrow("Anthropic API error: 401");
  });

  it("throws with status and body on error", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 429,
      text: () => Promise.resolve("Rate limited"),
    });

    const { createAnthropicProvider } =
      await import("../../src/server/providers/anthropic");
    const provider = createAnthropicProvider();

    try {
      await provider.stream({
        model: "claude-sonnet-4-20250514",
        systemPrompt: "test",
        userPrompt: "test",
        maxTokens: 100,
        apiKey: "key",
      });
      expect.unreachable("Should have thrown");
    } catch (err: any) {
      expect(err.status).toBe(429);
      expect(err.body).toBe("Rate limited");
    }
  });

  it("sends correct headers and body", async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      body: createSSEStream(["event: message_stop", "data: {}"]),
    });
    globalThis.fetch = mockFetch;

    const { createAnthropicProvider } =
      await import("../../src/server/providers/anthropic");
    const provider = createAnthropicProvider();

    await provider.stream({
      model: "claude-sonnet-4-20250514",
      systemPrompt: "sys",
      userPrompt: "user",
      maxTokens: 200,
      apiKey: "sk-test-key",
    });

    expect(mockFetch).toHaveBeenCalledWith(
      "https://api.anthropic.com/v1/messages",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          "x-api-key": "sk-test-key",
          "anthropic-version": "2023-06-01",
          "content-type": "application/json",
        }),
      }),
    );

    const body = JSON.parse(mockFetch.mock.calls[0][1].body);
    expect(body.model).toBe("claude-sonnet-4-20250514");
    expect(body.max_tokens).toBe(200);
    expect(body.system).toBe("sys");
    expect(body.stream).toBe(true);
    expect(body.messages).toEqual([{ role: "user", content: "user" }]);
  });

  it("extracts text deltas from content_block_delta events", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      body: createSSEStream([
        "event: content_block_delta",
        'data: {"delta":{"text":"Hello"}}',
        "",
        "event: content_block_delta",
        'data: {"delta":{"text":" world"}}',
        "",
        "event: message_stop",
        "data: {}",
      ]),
    });

    const { createAnthropicProvider } =
      await import("../../src/server/providers/anthropic");
    const provider = createAnthropicProvider();

    const stream = await provider.stream({
      model: "claude-sonnet-4-20250514",
      systemPrompt: "",
      userPrompt: "",
      maxTokens: 100,
      apiKey: "key",
    });

    const chunks = await collectStream(stream);
    expect(chunks).toEqual(["Hello", " world"]);
  });

  it("ignores non-content_block_delta events", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      body: createSSEStream([
        "event: message_start",
        'data: {"id":"msg_123"}',
        "",
        "event: content_block_start",
        'data: {"content_block":{"type":"text"}}',
        "",
        "event: content_block_delta",
        'data: {"delta":{"text":"Only this"}}',
        "",
        "event: content_block_stop",
        "data: {}",
        "",
        "event: message_stop",
        "data: {}",
      ]),
    });

    const { createAnthropicProvider } =
      await import("../../src/server/providers/anthropic");
    const provider = createAnthropicProvider();

    const stream = await provider.stream({
      model: "test",
      systemPrompt: "",
      userPrompt: "",
      maxTokens: 100,
      apiKey: "key",
    });

    const chunks = await collectStream(stream);
    expect(chunks).toEqual(["Only this"]);
  });

  it("handles malformed JSON in SSE data gracefully", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      body: createSSEStream([
        "event: content_block_delta",
        "data: {broken json",
        "",
        "event: content_block_delta",
        'data: {"delta":{"text":"after error"}}',
        "",
      ]),
    });

    const { createAnthropicProvider } =
      await import("../../src/server/providers/anthropic");
    const provider = createAnthropicProvider();

    const stream = await provider.stream({
      model: "test",
      systemPrompt: "",
      userPrompt: "",
      maxTokens: 100,
      apiKey: "key",
    });

    const chunks = await collectStream(stream);
    expect(chunks).toEqual(["after error"]);
  });

  it("handles chunks split across boundaries", async () => {
    // Simulate data arriving in partial chunks
    const encoder = new TextEncoder();
    const fullData =
      'event: content_block_delta\ndata: {"delta":{"text":"split"}}\n\n';
    const midpoint = Math.floor(fullData.length / 2);
    let readCount = 0;

    const body = new ReadableStream<Uint8Array>({
      pull(controller) {
        if (readCount === 0) {
          controller.enqueue(encoder.encode(fullData.slice(0, midpoint)));
          readCount++;
        } else if (readCount === 1) {
          controller.enqueue(encoder.encode(fullData.slice(midpoint)));
          readCount++;
        } else {
          controller.close();
        }
      },
    });

    globalThis.fetch = vi.fn().mockResolvedValue({ ok: true, body });

    const { createAnthropicProvider } =
      await import("../../src/server/providers/anthropic");
    const provider = createAnthropicProvider();

    const stream = await provider.stream({
      model: "test",
      systemPrompt: "",
      userPrompt: "",
      maxTokens: 100,
      apiKey: "key",
    });

    const chunks = await collectStream(stream);
    expect(chunks).toEqual(["split"]);
  });

  it("passes signal to fetch for cancellation", async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      body: createSSEStream([]),
    });
    globalThis.fetch = mockFetch;

    const controller = new AbortController();

    const { createAnthropicProvider } =
      await import("../../src/server/providers/anthropic");
    const provider = createAnthropicProvider();

    await provider.stream({
      model: "test",
      systemPrompt: "",
      userPrompt: "",
      maxTokens: 100,
      apiKey: "key",
      signal: controller.signal,
    });

    expect(mockFetch.mock.calls[0][1].signal).toBe(controller.signal);
  });
});
