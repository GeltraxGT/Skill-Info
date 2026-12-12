import { describe, it, expect, vi, afterEach } from "vitest";

describe("OpenAI SSE parsing", () => {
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
    const { createOpenAIProvider } =
      await import("../../src/server/providers/openai");
    const provider = createOpenAIProvider();
    expect(provider).toHaveProperty("stream");
  });

  it("throws on non-200 response", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 401,
      text: () => Promise.resolve("Invalid API key"),
    });

    const { createOpenAIProvider } =
      await import("../../src/server/providers/openai");
    const provider = createOpenAIProvider();

    await expect(
      provider.stream({
        model: "gpt-4o",
        systemPrompt: "test",
        userPrompt: "test",
        maxTokens: 100,
        apiKey: "bad-key",
      }),
    ).rejects.toThrow("OpenAI API error: 401");
  });

  it("sends correct headers (Bearer token)", async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      body: createSSEStream(["data: [DONE]"]),
    });
    globalThis.fetch = mockFetch;

    const { createOpenAIProvider } =
      await import("../../src/server/providers/openai");
    const provider = createOpenAIProvider();

    await provider.stream({
      model: "gpt-4o",
      systemPrompt: "sys",
      userPrompt: "user",
      maxTokens: 200,
      apiKey: "sk-test",
    });

    expect(mockFetch).toHaveBeenCalledWith(
      "https://api.openai.com/v1/chat/completions",
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: "Bearer sk-test",
        }),
      }),
    );

    const body = JSON.parse(mockFetch.mock.calls[0][1].body);
    expect(body.messages).toEqual([
      { role: "system", content: "sys" },
      { role: "user", content: "user" },
    ]);
  });

  it("extracts content deltas from choices", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      body: createSSEStream([
        'data: {"choices":[{"delta":{"content":"Hello"}}]}',
        'data: {"choices":[{"delta":{"content":" world"}}]}',
        "data: [DONE]",
      ]),
    });

    const { createOpenAIProvider } =
      await import("../../src/server/providers/openai");
    const provider = createOpenAIProvider();

    const stream = await provider.stream({
      model: "gpt-4o",
      systemPrompt: "",
      userPrompt: "",
      maxTokens: 100,
      apiKey: "key",
    });

    const chunks = await collectStream(stream);
    expect(chunks).toEqual(["Hello", " world"]);
  });

  it("skips [DONE] sentinel", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      body: createSSEStream([
        'data: {"choices":[{"delta":{"content":"text"}}]}',
        "data: [DONE]",
      ]),
    });

    const { createOpenAIProvider } =
      await import("../../src/server/providers/openai");
    const provider = createOpenAIProvider();

    const stream = await provider.stream({
      model: "gpt-4o",
      systemPrompt: "",
      userPrompt: "",
      maxTokens: 100,
      apiKey: "key",
    });

    const chunks = await collectStream(stream);
    expect(chunks).toEqual(["text"]);
  });

  it("skips empty data lines", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      body: createSSEStream([
        "data: ",
        'data: {"choices":[{"delta":{"content":"valid"}}]}',
        "data: [DONE]",
      ]),
    });

    const { createOpenAIProvider } =
      await import("../../src/server/providers/openai");
    const provider = createOpenAIProvider();

    const stream = await provider.stream({
      model: "gpt-4o",
      systemPrompt: "",
      userPrompt: "",
      maxTokens: 100,
      apiKey: "key",
    });

    const chunks = await collectStream(stream);
    expect(chunks).toEqual(["valid"]);
  });

  it("skips deltas without content field", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      body: createSSEStream([
        'data: {"choices":[{"delta":{"role":"assistant"}}]}',
        'data: {"choices":[{"delta":{"content":"actual"}}]}',
        "data: [DONE]",
      ]),
    });

    const { createOpenAIProvider } =
      await import("../../src/server/providers/openai");
    const provider = createOpenAIProvider();

    const stream = await provider.stream({
      model: "gpt-4o",
      systemPrompt: "",
      userPrompt: "",
      maxTokens: 100,
      apiKey: "key",
    });

    const chunks = await collectStream(stream);
    expect(chunks).toEqual(["actual"]);
  });

  it("handles malformed JSON gracefully", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      body: createSSEStream([
        "data: {broken",
        'data: {"choices":[{"delta":{"content":"ok"}}]}',
        "data: [DONE]",
      ]),
    });

    const { createOpenAIProvider } =
      await import("../../src/server/providers/openai");
    const provider = createOpenAIProvider();

    const stream = await provider.stream({
      model: "gpt-4o",
      systemPrompt: "",
      userPrompt: "",
      maxTokens: 100,
      apiKey: "key",
    });

    const chunks = await collectStream(stream);
    expect(chunks).toEqual(["ok"]);
  });
});
