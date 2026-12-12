import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { createStreamUIHandler } from "../../src/server/handler";
import type { StreamUIHandlerConfig } from "../../src/server/handler";

// ---------------------------------------------------------------------------
// Helpers: Mock SSE responses
// ---------------------------------------------------------------------------

function mockSSEResponse(chunks: string[]): Response {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(encoder.encode(chunk));
      }
      controller.close();
    },
  });
  return new Response(stream, {
    status: 200,
    headers: { "content-type": "text/event-stream" },
  });
}

function anthropicSSE(text: string): string {
  return `event: content_block_delta\ndata: ${JSON.stringify({
    type: "content_block_delta",
    delta: { type: "text_delta", text },
  })}\n\n`;
}

function openaiSSE(text: string): string {
  return `data: ${JSON.stringify({
    choices: [{ delta: { content: text } }],
  })}\n\n`;
}

function createRequest(body: unknown): Request {
  return new Request("http://localhost/api/stream-ui", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("createStreamUIHandler", () => {
  const originalFetch = globalThis.fetch;
  const originalEnv = { ...process.env };

  beforeEach(() => {
    vi.restoreAllMocks();
    // Set API keys in env for tests that need them
    process.env.ANTHROPIC_API_KEY = "test-anthropic-key";
    process.env.OPENAI_API_KEY = "test-openai-key";
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    process.env = { ...originalEnv };
  });

  // =========================================================================
  // 1. Happy path: Response headers
  // =========================================================================

  it("returns Response with Content-Type application/x-ndjson", async () => {
    globalThis.fetch = vi
      .fn()
      .mockResolvedValue(
        mockSSEResponse([
          anthropicSSE('{"op":"add","path":"/root","value":"main"}\n'),
        ]),
      );

    const handler = createStreamUIHandler({ provider: "anthropic" });
    const res = await handler(createRequest({ prompt: "hello" }));

    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toBe("application/x-ndjson");
  });

  // =========================================================================
  // 2. Anthropic: correct request shape
  // =========================================================================

  it("sends correct request to Anthropic API", async () => {
    const fetchSpy = vi
      .fn()
      .mockResolvedValue(mockSSEResponse([anthropicSSE("test")]));
    globalThis.fetch = fetchSpy;

    const handler = createStreamUIHandler({
      provider: "anthropic",
      model: "claude-sonnet-4-20250514",
      apiKey: "sk-test",
    });
    await handler(createRequest({ prompt: "Build a form" }));

    expect(fetchSpy).toHaveBeenCalledWith(
      "https://api.anthropic.com/v1/messages",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          "x-api-key": "sk-test",
          "anthropic-version": "2023-06-01",
          "content-type": "application/json",
        }),
      }),
    );

    const body = JSON.parse(fetchSpy.mock.calls[0][1].body);
    expect(body.model).toBe("claude-sonnet-4-20250514");
    expect(body.stream).toBe(true);
    expect(body.messages[0].role).toBe("user");
  });

  // =========================================================================
  // 3. OpenAI: correct request shape
  // =========================================================================

  it("sends correct request to OpenAI API", async () => {
    const fetchSpy = vi
      .fn()
      .mockResolvedValue(
        mockSSEResponse([openaiSSE("test"), "data: [DONE]\n\n"]),
      );
    globalThis.fetch = fetchSpy;

    const handler = createStreamUIHandler({
      provider: "openai",
      model: "gpt-4o",
      apiKey: "sk-openai-test",
    });
    await handler(createRequest({ prompt: "Build a dashboard" }));

    expect(fetchSpy).toHaveBeenCalledWith(
      "https://api.openai.com/v1/chat/completions",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          Authorization: "Bearer sk-openai-test",
          "content-type": "application/json",
        }),
      }),
    );

    const body = JSON.parse(fetchSpy.mock.calls[0][1].body);
    expect(body.model).toBe("gpt-4o");
    expect(body.stream).toBe(true);
    expect(body.messages[0].role).toBe("system");
    expect(body.messages[1].role).toBe("user");
  });

  // =========================================================================
  // 4. Anthropic SSE text extraction
  // =========================================================================

  it("extracts text from Anthropic content_block_delta events", async () => {
    const line1 = '{"op":"add","path":"/root","value":"main"}\n';
    globalThis.fetch = vi
      .fn()
      .mockResolvedValue(mockSSEResponse([anthropicSSE(line1)]));

    const handler = createStreamUIHandler({ provider: "anthropic" });
    const res = await handler(createRequest({ prompt: "hello" }));

    const text = await res.text();
    expect(text).toContain(line1);
  });

  // =========================================================================
  // 5. OpenAI SSE content extraction
  // =========================================================================

  it("extracts content from OpenAI SSE events", async () => {
    const line1 = '{"op":"add","path":"/root","value":"main"}\n';
    globalThis.fetch = vi
      .fn()
      .mockResolvedValue(
        mockSSEResponse([openaiSSE(line1), "data: [DONE]\n\n"]),
      );

    const handler = createStreamUIHandler({ provider: "openai" });
    const res = await handler(createRequest({ prompt: "hello" }));

    const text = await res.text();
    expect(text).toContain(line1);
  });

  // =========================================================================
  // 6. OpenAI [DONE] closes cleanly
  // =========================================================================

  it("handles OpenAI data: [DONE] without error", async () => {
    globalThis.fetch = vi
      .fn()
      .mockResolvedValue(
        mockSSEResponse([openaiSSE("chunk1"), "data: [DONE]\n\n"]),
      );

    const handler = createStreamUIHandler({ provider: "openai" });
    const res = await handler(createRequest({ prompt: "test" }));

    expect(res.status).toBe(200);
    const text = await res.text();
    expect(text).toContain("chunk1");
  });

  // =========================================================================
  // 7. onRequest hook modifies prompts
  // =========================================================================

  it("onRequest hook can modify system prompt and user prompt", async () => {
    const fetchSpy = vi
      .fn()
      .mockResolvedValue(mockSSEResponse([anthropicSSE("output")]));
    globalThis.fetch = fetchSpy;

    const handler = createStreamUIHandler({
      provider: "anthropic",
      onRequest: ({ prompt, systemPrompt }) => ({
        prompt: "MODIFIED: " + prompt,
        systemPrompt: "CUSTOM SYSTEM",
      }),
    });
    await handler(createRequest({ prompt: "original" }));

    const body = JSON.parse(fetchSpy.mock.calls[0][1].body);
    expect(body.system).toBe("CUSTOM SYSTEM");
    expect(body.messages[0].content).toContain("MODIFIED: original");
  });

  // =========================================================================
  // 8. onResponse hook fires with assembled spec
  // =========================================================================

  it("onResponse hook is called with assembled spec", async () => {
    const line1 = '{"op":"add","path":"/root","value":"main"}\n';
    const line2 =
      '{"op":"add","path":"/elements/main","value":{"type":"Text","props":{"content":"Hi"}}}\n';
    globalThis.fetch = vi
      .fn()
      .mockResolvedValue(mockSSEResponse([anthropicSSE(line1 + line2)]));

    const onResponse = vi.fn();
    const handler = createStreamUIHandler({
      provider: "anthropic",
      onResponse,
    });
    const res = await handler(createRequest({ prompt: "test" }));

    // Consume the stream so flush() fires
    await res.text();

    expect(onResponse).toHaveBeenCalledTimes(1);
    const { spec } = onResponse.mock.calls[0][0];
    expect(spec).not.toBeNull();
    expect(spec).toHaveProperty("root");
  });

  // =========================================================================
  // 9. Custom model is forwarded
  // =========================================================================

  it("forwards custom model to provider", async () => {
    const fetchSpy = vi
      .fn()
      .mockResolvedValue(mockSSEResponse([anthropicSSE("x")]));
    globalThis.fetch = fetchSpy;

    const handler = createStreamUIHandler({
      provider: "anthropic",
      model: "claude-opus-4-20250514",
    });
    await handler(createRequest({ prompt: "test" }));

    const body = JSON.parse(fetchSpy.mock.calls[0][1].body);
    expect(body.model).toBe("claude-opus-4-20250514");
  });

  // =========================================================================
  // 10. Custom maxTokens is forwarded
  // =========================================================================

  it("forwards custom maxTokens to provider", async () => {
    const fetchSpy = vi
      .fn()
      .mockResolvedValue(mockSSEResponse([anthropicSSE("x")]));
    globalThis.fetch = fetchSpy;

    const handler = createStreamUIHandler({
      provider: "anthropic",
      maxTokens: 8192,
    });
    await handler(createRequest({ prompt: "test" }));

    const body = JSON.parse(fetchSpy.mock.calls[0][1].body);
    expect(body.max_tokens).toBe(8192);
  });

  // =========================================================================
  // 11. Rules appended to system prompt
  // =========================================================================

  it("appends rules to system prompt and includes catalog component names", async () => {
    const fetchSpy = vi
      .fn()
      .mockResolvedValue(mockSSEResponse([anthropicSSE("x")]));
    globalThis.fetch = fetchSpy;

    const handler = createStreamUIHandler({
      provider: "anthropic",
      rules: ["Use dark theme", "Prefer cards"],
    });
    await handler(createRequest({ prompt: "test" }));

    const body = JSON.parse(fetchSpy.mock.calls[0][1].body);
    expect(body.system).toContain("ADDITIONAL RULES:");
    expect(body.system).toContain("Use dark theme");
    expect(body.system).toContain("Prefer cards");

    // The default system prompt should now contain actual catalog component names
    expect(body.system).toContain("Button");
    expect(body.system).toContain("Card");
    expect(body.system).toContain("Input");
    expect(body.system).toContain("Select");
  });

  // =========================================================================
  // 11b. System prompt includes prop schemas from catalog
  // =========================================================================

  it("system prompt includes prop schemas for catalog components", async () => {
    const fetchSpy = vi
      .fn()
      .mockResolvedValue(mockSSEResponse([anthropicSSE("x")]));
    globalThis.fetch = fetchSpy;

    const handler = createStreamUIHandler({ provider: "anthropic" });
    await handler(createRequest({ prompt: "test" }));

    const body = JSON.parse(fetchSpy.mock.calls[0][1].body);
    const system = body.system as string;

    // Button should include its prop names from the catalog schema
    expect(system).toContain("variant");
    expect(system).toContain("label");

    // Verify the AVAILABLE COMPONENTS section exists
    expect(system).toMatch(/AVAILABLE COMPONENTS/);
  });

  // =========================================================================
  // 12. Refinement mode with currentSpec
  // =========================================================================

  it("includes refinement instructions when currentSpec is in request", async () => {
    const fetchSpy = vi
      .fn()
      .mockResolvedValue(mockSSEResponse([anthropicSSE("x")]));
    globalThis.fetch = fetchSpy;

    const currentSpec = {
      root: "main",
      elements: { main: { type: "Text", props: { content: "old" } } },
    };

    const handler = createStreamUIHandler({ provider: "anthropic" });
    await handler(createRequest({ prompt: "make it blue", currentSpec }));

    const body = JSON.parse(fetchSpy.mock.calls[0][1].body);
    const userMsg = body.messages[0].content;
    expect(userMsg).toContain("CURRENT SPEC (refinement mode)");
    expect(userMsg).toContain("make it blue");
  });

  // =========================================================================
  // 13. Missing API key — 401
  // =========================================================================

  it("returns 401 when API key is missing", async () => {
    delete process.env.ANTHROPIC_API_KEY;
    const handler = createStreamUIHandler({ provider: "anthropic" });
    const res = await handler(createRequest({ prompt: "test" }));

    expect(res.status).toBe(401);
    const json = await res.json();
    expect(json.error).toContain("Missing API key");
    expect(json.error).toContain("ANTHROPIC_API_KEY");
  });

  // =========================================================================
  // 14. Invalid request body — 400
  // =========================================================================

  it("returns 400 for invalid JSON body", async () => {
    const handler = createStreamUIHandler({ provider: "anthropic" });
    const req = new Request("http://localhost/api", {
      method: "POST",
      body: "not json",
      headers: { "Content-Type": "application/json" },
    });
    const res = await handler(req);

    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.error).toBe("Invalid JSON body");
  });

  // =========================================================================
  // 15. Empty prompt — 400
  // =========================================================================

  it("returns 400 for empty prompt", async () => {
    const handler = createStreamUIHandler({ provider: "anthropic" });
    const res = await handler(createRequest({ prompt: "   " }));

    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.error).toContain("prompt");
  });

  // =========================================================================
  // 16. Null prompt — 400
  // =========================================================================

  it("returns 400 for null prompt", async () => {
    const handler = createStreamUIHandler({ provider: "anthropic" });
    const res = await handler(createRequest({ prompt: null }));

    expect(res.status).toBe(400);
  });

  // =========================================================================
  // 17. Missing prompt field — 400
  // =========================================================================

  it("returns 400 when prompt field is missing", async () => {
    const handler = createStreamUIHandler({ provider: "anthropic" });
    const res = await handler(createRequest({ message: "hello" }));

    expect(res.status).toBe(400);
  });

  // =========================================================================
  // 18. AI provider 429 → handler 429
  // =========================================================================

  it("returns 429 when AI provider returns 429", async () => {
    const error = Object.assign(new Error("Rate limited"), { status: 429 });
    globalThis.fetch = vi.fn().mockRejectedValue(error);

    const handler = createStreamUIHandler({ provider: "anthropic" });
    const res = await handler(createRequest({ prompt: "test" }));

    expect(res.status).toBe(429);
    const json = await res.json();
    expect(json.error).toContain("Rate limited");
  });

  // =========================================================================
  // 19. AI provider 500 → handler 502
  // =========================================================================

  it("returns 502 when AI provider returns 500", async () => {
    const error = Object.assign(new Error("Server error"), { status: 500 });
    globalThis.fetch = vi.fn().mockRejectedValue(error);

    const handler = createStreamUIHandler({ provider: "anthropic" });
    const res = await handler(createRequest({ prompt: "test" }));

    expect(res.status).toBe(502);
    const json = await res.json();
    expect(json.error).toBe("AI provider error");
  });

  // =========================================================================
  // 20. AbortSignal — no uncaught error
  // =========================================================================

  it("handles AbortSignal without uncaught error", async () => {
    const abortError = new DOMException(
      "The operation was aborted",
      "AbortError",
    );
    globalThis.fetch = vi.fn().mockRejectedValue(abortError);

    const handler = createStreamUIHandler({ provider: "anthropic" });
    const res = await handler(createRequest({ prompt: "test" }));

    expect(res.status).toBe(499);
  });

  // =========================================================================
  // 20b. TimeoutError — 504
  // =========================================================================

  it("returns 504 when AI provider times out", async () => {
    const error = new DOMException("The operation timed out", "TimeoutError");
    globalThis.fetch = vi.fn().mockRejectedValue(error);

    const handler = createStreamUIHandler({ provider: "anthropic" });
    const res = await handler(createRequest({ prompt: "test" }));

    expect(res.status).toBe(504);
    const json = await res.json();
    expect(json.error).toContain("timed out");
  });

  // =========================================================================
  // 21. API key NOT in error response
  // =========================================================================

  it("does not leak API key in error responses", async () => {
    const error = Object.assign(
      new Error("Error with key sk-ant-123 in message"),
      { status: 500 },
    );
    globalThis.fetch = vi.fn().mockRejectedValue(error);

    const handler = createStreamUIHandler({
      provider: "anthropic",
      apiKey: "sk-ant-123",
    });
    const res = await handler(createRequest({ prompt: "test" }));

    const text = await res.text();
    expect(text).not.toContain("sk-ant-123");
  });

  // =========================================================================
  // 22. API key NOT in streaming output
  // =========================================================================

  it("does not include API key in streaming response", async () => {
    globalThis.fetch = vi
      .fn()
      .mockResolvedValue(mockSSEResponse([anthropicSSE("some output text")]));

    const handler = createStreamUIHandler({
      provider: "anthropic",
      apiKey: "sk-secret-key-123",
    });
    const res = await handler(createRequest({ prompt: "test" }));

    const text = await res.text();
    expect(text).not.toContain("sk-secret-key-123");
  });

  // =========================================================================
  // 23. X-Content-Type-Options: nosniff header
  // =========================================================================

  it("includes X-Content-Type-Options: nosniff header", async () => {
    globalThis.fetch = vi
      .fn()
      .mockResolvedValue(mockSSEResponse([anthropicSSE("test")]));

    const handler = createStreamUIHandler({ provider: "anthropic" });
    const res = await handler(createRequest({ prompt: "test" }));

    expect(res.headers.get("X-Content-Type-Options")).toBe("nosniff");
  });

  // =========================================================================
  // 24. Prompt truncation
  // =========================================================================

  it("truncates prompt to maxPromptLength", async () => {
    const fetchSpy = vi
      .fn()
      .mockResolvedValue(mockSSEResponse([anthropicSSE("x")]));
    globalThis.fetch = fetchSpy;

    const longPrompt = "A".repeat(200);
    const handler = createStreamUIHandler({
      provider: "anthropic",
      maxPromptLength: 100,
    });
    await handler(createRequest({ prompt: longPrompt }));

    const body = JSON.parse(fetchSpy.mock.calls[0][1].body);
    const userMsg = body.messages[0].content as string;
    // The user prompt should be truncated + prefix text from buildUserPrompt
    expect(userMsg.length).toBeLessThan(250);
  });

  // =========================================================================
  // 25. Full round-trip
  // =========================================================================

  it("full round-trip: handler → mock Anthropic SSE → JSONL response", async () => {
    const jsonlLine = '{"op":"add","path":"/root","value":"main"}';
    globalThis.fetch = vi
      .fn()
      .mockResolvedValue(
        mockSSEResponse([
          anthropicSSE(jsonlLine + "\n"),
          "event: message_stop\ndata: {}\n\n",
        ]),
      );

    const handler = createStreamUIHandler({ provider: "anthropic" });
    const res = await handler(createRequest({ prompt: "Build a card" }));

    expect(res.status).toBe(200);
    const text = await res.text();
    expect(text).toContain(jsonlLine);
  });

  // =========================================================================
  // 26. Default model for Anthropic
  // =========================================================================

  it("uses default model claude-sonnet-4-20250514 for Anthropic", async () => {
    const fetchSpy = vi
      .fn()
      .mockResolvedValue(mockSSEResponse([anthropicSSE("x")]));
    globalThis.fetch = fetchSpy;

    const handler = createStreamUIHandler({ provider: "anthropic" });
    await handler(createRequest({ prompt: "test" }));

    const body = JSON.parse(fetchSpy.mock.calls[0][1].body);
    expect(body.model).toBe("claude-sonnet-4-20250514");
  });

  // =========================================================================
  // 27. Default model for OpenAI
  // =========================================================================

  it("uses default model gpt-4o for OpenAI", async () => {
    const fetchSpy = vi
      .fn()
      .mockResolvedValue(mockSSEResponse([openaiSSE("x"), "data: [DONE]\n\n"]));
    globalThis.fetch = fetchSpy;

    const handler = createStreamUIHandler({ provider: "openai" });
    await handler(createRequest({ prompt: "test" }));

    const body = JSON.parse(fetchSpy.mock.calls[0][1].body);
    expect(body.model).toBe("gpt-4o");
  });

  // =========================================================================
  // 28. Custom systemPrompt override
  // =========================================================================

  it("uses custom systemPrompt when provided", async () => {
    const fetchSpy = vi
      .fn()
      .mockResolvedValue(mockSSEResponse([anthropicSSE("x")]));
    globalThis.fetch = fetchSpy;

    const handler = createStreamUIHandler({
      provider: "anthropic",
      systemPrompt: "You are a custom assistant.",
    });
    await handler(createRequest({ prompt: "test" }));

    const body = JSON.parse(fetchSpy.mock.calls[0][1].body);
    expect(body.system).toBe("You are a custom assistant.");
  });

  // =========================================================================
  // 29. API key from env (Anthropic)
  // =========================================================================

  it("reads API key from ANTHROPIC_API_KEY env variable", async () => {
    process.env.ANTHROPIC_API_KEY = "env-anthropic-key";
    const fetchSpy = vi
      .fn()
      .mockResolvedValue(mockSSEResponse([anthropicSSE("x")]));
    globalThis.fetch = fetchSpy;

    const handler = createStreamUIHandler({ provider: "anthropic" });
    await handler(createRequest({ prompt: "test" }));

    expect(fetchSpy.mock.calls[0][1].headers["x-api-key"]).toBe(
      "env-anthropic-key",
    );
  });

  // =========================================================================
  // 30. API key from env (OpenAI)
  // =========================================================================

  it("reads API key from OPENAI_API_KEY env variable", async () => {
    process.env.OPENAI_API_KEY = "env-openai-key";
    const fetchSpy = vi
      .fn()
      .mockResolvedValue(mockSSEResponse([openaiSSE("x"), "data: [DONE]\n\n"]));
    globalThis.fetch = fetchSpy;

    const handler = createStreamUIHandler({ provider: "openai" });
    await handler(createRequest({ prompt: "test" }));

    expect(fetchSpy.mock.calls[0][1].headers.Authorization).toBe(
      "Bearer env-openai-key",
    );
  });
});
