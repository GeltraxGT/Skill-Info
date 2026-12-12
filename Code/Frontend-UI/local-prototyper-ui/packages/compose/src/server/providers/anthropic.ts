// =============================================================================
// Anthropic Provider — @prototyperco/compose
// =============================================================================

import type { AIProvider } from "../types";

/**
 * Create an Anthropic AI provider that streams completions via the
 * Anthropic Messages API using raw `fetch()` and SSE parsing.
 *
 * @returns An {@link AIProvider} configured for Anthropic.
 *
 * @example
 * ```ts
 * const provider = createAnthropicProvider()
 * const stream = await provider.stream({ model: "claude-sonnet-4-20250514", ... })
 * ```
 */
export function createAnthropicProvider(): AIProvider {
  return {
    async stream({
      model,
      systemPrompt,
      userPrompt,
      maxTokens,
      apiKey,
      signal,
    }) {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
          "content-type": "application/json",
        },
        body: JSON.stringify({
          model,
          max_tokens: maxTokens,
          system: systemPrompt,
          messages: [{ role: "user", content: userPrompt }],
          stream: true,
        }),
        signal,
      });

      if (!response.ok) {
        const status = response.status;
        const body = await response.text().catch(() => "");
        throw Object.assign(new Error(`Anthropic API error: ${status}`), {
          status,
          body,
        });
      }

      return parseAnthropicSSE(response.body!);
    },
  };
}

/**
 * Options for SSE parsing behavior.
 */
export interface SSEParseOptions {
  /** Called when a malformed SSE data line cannot be parsed as JSON. */
  onError?: (error: unknown, rawData: string) => void;
}

/**
 * Parse an Anthropic SSE stream and extract text deltas from
 * `content_block_delta` events.
 *
 * @param body - The raw response body stream.
 * @param options - Optional parsing callbacks.
 * @returns A ReadableStream of text chunks.
 */
function parseAnthropicSSE(
  body: ReadableStream<Uint8Array>,
  options?: SSEParseOptions,
): ReadableStream<string> {
  const decoder = new TextDecoder();
  let buffer = "";

  return new ReadableStream<string>({
    async start(controller) {
      const reader = body.getReader();
      let currentEvent = "";
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            if (line.startsWith("event: ")) {
              currentEvent = line.slice(7).trim();
            } else if (line.startsWith("data: ")) {
              if (currentEvent === "content_block_delta") {
                const rawData = line.slice(6);
                try {
                  const data = JSON.parse(rawData);
                  if (data.delta?.text) {
                    controller.enqueue(data.delta.text);
                  }
                } catch (err) {
                  if (options?.onError) {
                    options.onError(err, rawData);
                  } else if (
                    typeof process !== "undefined" &&
                    process.env.NODE_ENV !== "production"
                  ) {
                    console.warn(
                      "[stream-ui] Malformed SSE JSON from Anthropic:",
                      rawData,
                    );
                  }
                }
              }
              currentEvent = "";
            } else if (line.startsWith("event: message_stop")) {
              // Stream complete
            }
          }
        }
      } finally {
        controller.close();
        reader.releaseLock();
      }
    },
  });
}
