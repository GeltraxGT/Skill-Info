// =============================================================================
// Server Types — @prototyperco/compose
// =============================================================================

/**
 * Provider abstraction — returns a ReadableStream of text chunks from the AI.
 *
 * Each provider (Anthropic, OpenAI) implements this interface so the handler
 * can work with any backend without SDK dependencies.
 */
export interface AIProvider {
  /**
   * Start a streaming completion and return a ReadableStream of text chunks.
   *
   * @param params - The completion parameters.
   * @returns A ReadableStream that yields text chunks as strings.
   */
  stream(params: {
    /** Model identifier (e.g. "claude-sonnet-4-20250514"). */
    model: string;
    /** System prompt describing the spec format and available components. */
    systemPrompt: string;
    /** User prompt with the generation request. */
    userPrompt: string;
    /** Maximum tokens for the response. */
    maxTokens: number;
    /** API key for the provider. */
    apiKey: string;
    /** Optional abort signal for cancellation. */
    signal?: AbortSignal;
  }): Promise<ReadableStream<string>>;
}
