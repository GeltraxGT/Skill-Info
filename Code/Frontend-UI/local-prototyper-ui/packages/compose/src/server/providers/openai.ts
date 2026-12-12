// =============================================================================
// OpenAI Provider — @prototyperco/compose
// =============================================================================

import type { AIProvider } from "../types";

/**
 * Create an OpenAI AI provider that streams completions via the
 * OpenAI Chat Completions API using raw `fetch()` and SSE parsing.
 *
 * @returns An {@link AIProvider} configured for OpenAI.
 *
 * @example
 * ```ts
 * const provider = createOpenAIProvider()
 * const stream = await provider.stream({ model: "gpt-4o", ... })
 * ```
 */
export function createOpenAIProvider(): AIProvider {
  return {
    async stream({
      model,
      systemPrompt,
      userPrompt,
      maxTokens,
      apiKey,
      signal,
    }) {
      const response = await fetch(
        "https://api.openai.com/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "content-type": "application/json",
          },
          body: JSON.stringify({
            model,
            max_tokens: maxTokens,
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: userPrompt },
            ],
            stream: true,
          }),
          signal,
        },
      );

      if (!response.ok) {
        const status = response.status;
        const body = await response.text().catch(() => "");
        throw Object.assign(new Error(`OpenAI API error: ${status}`), {
          status,
          body,
        });
      }

      return parseOpenAISSE(response.body!);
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
 * Parse an OpenAI SSE stream and extract content deltas from
 * `choices[0].delta.content` fields.
 *
 * @param body - The raw response body stream.
 * @param options - Optional parsing callbacks.
 * @returns A ReadableStream of text chunks.
 */
function parseOpenAISSE(
  body: ReadableStream<Uint8Array>,
  options?: SSEParseOptions,
): ReadableStream<string> {
  const decoder = new TextDecoder();
  let buffer = "";

  return new ReadableStream<string>({
    async start(controller) {
      const reader = body.getReader();
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.slice(6).trim();

              // Skip empty data and stream-complete sentinel
              if (!data || data === "[DONE]") continue;

              try {
                const parsed = JSON.parse(data);
                const content = parsed.choices?.[0]?.delta?.content;
                if (content) {
                  controller.enqueue(content);
                }
              } catch (err) {
                if (options?.onError) {
                  options.onError(err, data);
                } else if (
                  typeof process !== "undefined" &&
                  process.env.NODE_ENV !== "production"
                ) {
                  console.warn(
                    "[stream-ui] Malformed SSE JSON from OpenAI:",
                    data,
                  );
                }
              }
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
