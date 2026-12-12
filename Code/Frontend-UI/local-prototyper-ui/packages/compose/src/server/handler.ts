// =============================================================================
// Server Handler — @prototyperco/compose
// =============================================================================

import type { Spec } from "../core/types";
import type { Catalog } from "../catalog/types";
import type { AIProvider } from "./types";
import { createAnthropicProvider } from "./providers/anthropic";
import { createOpenAIProvider } from "./providers/openai";
import { buildUserPrompt, buildSystemPrompt } from "../catalog/prompt";
import { catalog as builtinCatalog } from "../components/catalog.generated";
import { createStreamCompiler } from "../core/stream";

// =============================================================================
// Types
// =============================================================================

/**
 * Configuration for `createComposeHandler()`.
 */
export interface ComposeHandlerConfig {
  /** AI provider: `"anthropic"` or `"openai"`. */
  provider: "anthropic" | "openai";
  /** Component catalog — overrides the built-in catalog when provided. */
  catalog?: Catalog;
  /** API key (or reads from env: `ANTHROPIC_API_KEY` / `OPENAI_API_KEY`). */
  apiKey?: string;
  /** Model identifier (defaults: `claude-sonnet-4-20250514` / `gpt-4o`). */
  model?: string;
  /** Max tokens (default: `4096`). */
  maxTokens?: number;
  /** Additional rules appended to the system prompt. */
  rules?: string[];
  /** Full system prompt override (bypasses default prompt generation). */
  systemPrompt?: string;
  /** Prompt mode — `"generate"` (default) or `"chat"`. */
  mode?: "generate" | "chat";
  /**
   * Called before sending to the AI — modify prompts.
   *
   * @param params - The current prompt and system prompt.
   * @returns Modified prompts, or void to use defaults.
   */
  onRequest?: (params: {
    prompt: string;
    systemPrompt: string;
    currentSpec?: Spec;
  }) => { prompt: string; systemPrompt: string } | void;
  /**
   * Called after the AI response stream completes.
   * `spec` is the assembled spec from the JSONL output, or `null` if parsing failed.
   *
   * @param params - The response parameters including the parsed spec.
   */
  onResponse?: (params: { spec: Spec | null }) => void;
  /** Max prompt length in characters (default: `50000`). */
  maxPromptLength?: number;
  /**
   * Custom theme parameters. When provided, injects OKLCH token overrides
   * into the system prompt so AI-generated UIs match the user's design system.
   */
  theme?: {
    hue?: number;
    chroma?: number;
    grayChroma?: number;
    radius?: number;
    font?: string;
  };
}

// =============================================================================
// Default System Prompt
// =============================================================================

/**
 * Build a system prompt from the generated component catalog describing the
 * spec format, available components with prop schemas, expression types,
 * built-in actions, and output rules.
 *
 * @param mode - Prompt mode: `"generate"` or `"chat"`.
 * @returns A complete system prompt string derived from the catalog.
 *
 * @example
 * ```ts
 * const prompt = buildDefaultSystemPrompt("generate")
 * // prompt contains component definitions like Button { label, variant, ... }
 * ```
 */
function buildDefaultSystemPrompt(
  cat: Catalog,
  mode?: "generate" | "chat",
): string {
  return buildSystemPrompt(cat, { mode: mode ?? "generate" });
}

// =============================================================================
// Handler Factory
// =============================================================================

/**
 * Create a Next.js-compatible API route handler that generates streaming UI
 * specs via an AI provider (Anthropic or OpenAI).
 *
 * The handler accepts `POST` requests with `{ prompt, currentSpec?, stateContext? }`
 * and returns a streaming JSONL response.
 *
 * @param config - Handler configuration.
 * @returns A `(req: Request) => Promise<Response>` handler function.
 *
 * @example
 * ```ts
 * // app/api/compose/route.ts
 * import { createComposeHandler } from "@prototyperco/compose/server"
 *
 * export const POST = createComposeHandler({
 *   provider: "anthropic",
 *   model: "claude-sonnet-4-20250514",
 * })
 * ```
 */
export function createComposeHandler(
  config: ComposeHandlerConfig,
): (req: Request) => Promise<Response> {
  const provider: AIProvider =
    config.provider === "anthropic"
      ? createAnthropicProvider()
      : createOpenAIProvider();

  const activeCatalog = config.catalog ?? builtinCatalog;

  const defaultModel =
    config.provider === "anthropic" ? "claude-sonnet-4-20250514" : "gpt-4o";

  return async (req: Request): Promise<Response> => {
    // 1. Parse request body
    let body: {
      prompt?: string;
      currentSpec?: Spec;
      stateContext?: Record<string, unknown>;
    };
    try {
      body = await req.json();
    } catch {
      return Response.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    // 2. Validate prompt
    if (
      !body.prompt ||
      typeof body.prompt !== "string" ||
      body.prompt.trim().length === 0
    ) {
      return Response.json(
        { error: "Missing or empty 'prompt' field" },
        { status: 400 },
      );
    }

    // 3. Get API key
    const env = process.env as Record<string, string | undefined>;
    const apiKey =
      config.apiKey ??
      (config.provider === "anthropic"
        ? env.ANTHROPIC_API_KEY
        : env.OPENAI_API_KEY);

    if (!apiKey) {
      return Response.json(
        {
          error: `Missing API key. Set ${
            config.provider === "anthropic"
              ? "ANTHROPIC_API_KEY"
              : "OPENAI_API_KEY"
          } environment variable.`,
        },
        { status: 401 },
      );
    }

    // 4. Build system prompt
    let systemPrompt =
      config.systemPrompt ??
      buildDefaultSystemPrompt(activeCatalog, config.mode);
    if (config.rules?.length) {
      systemPrompt +=
        "\n\nADDITIONAL RULES:\n" +
        config.rules.map((r) => `- ${r}`).join("\n");
    }
    if (config.theme) {
      const t = config.theme;
      const tokenLines: string[] = [];
      if (t.hue !== undefined) tokenLines.push(`  --primary hue: ${t.hue}`);
      if (t.chroma !== undefined)
        tokenLines.push(`  --primary chroma: ${t.chroma}`);
      if (t.grayChroma !== undefined)
        tokenLines.push(`  --gray chroma: ${t.grayChroma}`);
      if (t.radius !== undefined) tokenLines.push(`  --radius: ${t.radius}px`);
      if (t.font !== undefined) tokenLines.push(`  --font: ${t.font}`);
      if (tokenLines.length > 0) {
        systemPrompt +=
          "\n\nCUSTOM THEME TOKENS (OKLCH color system — use these values):\n" +
          tokenLines.join("\n");
      }
    }

    // 5. Build user prompt
    let userPrompt = body.prompt;
    if (config.maxPromptLength && userPrompt.length > config.maxPromptLength) {
      userPrompt = userPrompt.slice(0, config.maxPromptLength);
    }
    if (body.currentSpec) {
      userPrompt = buildUserPrompt(userPrompt, {
        currentSpec: body.currentSpec,
        stateContext: body.stateContext,
      });
    }

    // 6. onRequest hook
    if (config.onRequest) {
      const override = config.onRequest({
        prompt: userPrompt,
        systemPrompt,
        currentSpec: body.currentSpec,
      });
      if (override) {
        userPrompt = override.prompt;
        systemPrompt = override.systemPrompt;
      }
    }

    // 7. Call provider
    try {
      const aiStream = await provider.stream({
        model: config.model ?? defaultModel,
        systemPrompt,
        userPrompt,
        maxTokens: config.maxTokens ?? 4096,
        apiKey,
        signal: req.signal,
      });

      // Convert string stream to Uint8Array for Response body,
      // collecting chunks so onResponse receives the assembled spec.
      const encoder = new TextEncoder();
      const collectedChunks: string[] = [];
      const onResponseCallback = config.onResponse;

      const byteStream = aiStream.pipeThrough(
        new TransformStream<string, Uint8Array>({
          transform(chunk, controller) {
            controller.enqueue(encoder.encode(chunk));
            if (onResponseCallback) collectedChunks.push(chunk);
          },
          flush() {
            if (onResponseCallback) {
              try {
                const compiler = createStreamCompiler();
                const fullText = collectedChunks.join("");
                for (const line of fullText
                  .split("\n")
                  .filter((l) => l.trim())) {
                  compiler.push(line + "\n");
                }
                onResponseCallback({ spec: compiler.getSpec() });
              } catch {
                onResponseCallback({ spec: null });
              }
            }
          },
        }),
      );

      return new Response(byteStream, {
        headers: {
          "Content-Type": "application/x-ndjson",
          "Cache-Control": "no-cache",
          "X-Content-Type-Options": "nosniff",
        },
      });
    } catch (err) {
      const error = err as Error & { status?: number };

      if (error.status === 429) {
        return Response.json(
          { error: "Rate limited. Try again later." },
          { status: 429 },
        );
      }

      if (error.name === "AbortError") {
        return new Response(null, { status: 499 });
      }

      if (error.name === "TimeoutError" || error.message?.includes("timeout")) {
        return Response.json(
          { error: "AI provider timed out. Try again." },
          { status: 504 },
        );
      }

      return Response.json({ error: "AI provider error" }, { status: 502 });
    }
  };
}

// =============================================================================
// Deprecated aliases
// =============================================================================

/** @deprecated Use `ComposeHandlerConfig` instead. */
export type StreamUIHandlerConfig = ComposeHandlerConfig;

/** @deprecated Use `createComposeHandler` instead. */
export const createStreamUIHandler = createComposeHandler;
