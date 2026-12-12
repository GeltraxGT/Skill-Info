// =============================================================================
// AI SDK Integration Helpers — @prototyperco/compose
// =============================================================================

import type { Spec, JsonPatch } from "./types";
import type { StreamCompiler } from "./stream";
import { createStreamCompiler, parseStreamLine } from "./stream";
import { createMixedStreamParser } from "./mixed-stream";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

/** Options for configuring a compose transform. */
export interface AIComposeOptions {
  /** Called when the first valid spec is produced. */
  onSpec?: (spec: Spec) => void;
  /** Called for each patch applied, with the patch and current spec. */
  onPatch?: (patch: JsonPatch, spec: Spec) => void;
  /** Called for text chunks in mixed mode. */
  onText?: (text: string) => void;
  /** Called when flush() completes with an existing spec. */
  onComplete?: (spec: Spec) => void;
  /** Called when an invalid JSON line is encountered. */
  onError?: (error: Error) => void;
  /** When true, use mixed stream parser (text + patches). */
  mixed?: boolean;
}

/**
 * A stateful transform that ingests streamed text chunks and produces
 * UI specs via patch compilation.
 */
export interface ComposeTransform {
  /** Push a text chunk. Returns updated spec if any patches applied, null otherwise. */
  push(chunk: string): Spec | null;
  /** Get the current compiled spec, or null if no patches received. */
  getSpec(): Spec | null;
  /** Reset all internal state. */
  reset(): void;
  /** Flush any buffered content and fire onComplete. Returns final spec or null. */
  flush(): Spec | null;
}

// -----------------------------------------------------------------------------
// createComposeTransform
// -----------------------------------------------------------------------------

/**
 * Create a stateful transform that converts streamed text chunks into
 * compiled UI specs. Supports both pure JSONL mode and mixed text+patch mode.
 *
 * In non-mixed mode, chunks are split line-by-line and each valid JSON patch
 * line is fed to a stream compiler. In mixed mode, text and patches are
 * separated using fence/heuristic detection before compilation.
 *
 * @param options - Configuration options for callbacks and mode selection.
 * @returns A `ComposeTransform` object with push/flush/reset/getSpec methods.
 *
 * @example
 * ```ts
 * const transform = createComposeTransform({
 *   onSpec: (spec) => console.log("First spec:", spec),
 *   onPatch: (patch, spec) => console.log("Patch applied:", patch),
 *   onComplete: (spec) => console.log("Stream complete:", spec),
 * })
 *
 * for await (const chunk of stream) {
 *   transform.push(chunk)
 * }
 * transform.flush()
 * ```
 */
export function createComposeTransform(
  options: AIComposeOptions = {},
): ComposeTransform {
  const hasSpec = false;

  if (options.mixed) {
    return createMixedTransform(options, hasSpec);
  }

  return createPureTransform(options, hasSpec);
}

/**
 * Internal: create a transform for pure JSONL streams.
 */
function createPureTransform(
  options: AIComposeOptions,
  hasSpec: boolean,
): ComposeTransform {
  const compiler = createStreamCompiler();
  let lineBuffer = "";

  return {
    push(chunk: string): Spec | null {
      lineBuffer += chunk;
      const lines = lineBuffer.split("\n");
      lineBuffer = lines.pop() ?? "";

      let lastResult: Spec | null = null;

      for (const line of lines) {
        const patch = parseStreamLine(line);
        if (patch) {
          const result = compiler.push(JSON.stringify(patch) + "\n");
          if (result) {
            if (!hasSpec) {
              hasSpec = true;
              options.onSpec?.(result);
            }
            options.onPatch?.(patch, result);
            lastResult = result;
          }
        } else if (line.trim() !== "") {
          options.onError?.(new Error(`Invalid JSON line: ${line.trim()}`));
        }
      }

      return lastResult;
    },

    getSpec(): Spec | null {
      return compiler.getSpec();
    },

    reset(): void {
      compiler.reset();
      lineBuffer = "";
      hasSpec = false;
    },

    flush(): Spec | null {
      // Flush the remaining buffer by processing it as a final line
      if (lineBuffer.length > 0) {
        const patch = parseStreamLine(lineBuffer);
        if (patch) {
          const result = compiler.push(JSON.stringify(patch) + "\n");
          if (result) {
            if (!hasSpec) {
              hasSpec = true;
              options.onSpec?.(result);
            }
            options.onPatch?.(patch, result);
          }
        } else if (lineBuffer.trim() !== "") {
          options.onError?.(
            new Error(`Invalid JSON line: ${lineBuffer.trim()}`),
          );
        }
        lineBuffer = "";
      }

      const spec = compiler.getSpec();
      if (spec) {
        options.onComplete?.(spec);
      }
      return spec;
    },
  };
}

/**
 * Internal: create a transform for mixed text + JSONL streams.
 */
function createMixedTransform(
  options: AIComposeOptions,
  hasSpec: boolean,
): ComposeTransform {
  const compiler = createStreamCompiler();

  const parser = createMixedStreamParser({
    onText: (text) => options.onText?.(text),
    onPatch: (patch) => {
      const result = compiler.push(JSON.stringify(patch) + "\n");
      if (result) {
        if (!hasSpec) {
          hasSpec = true;
          options.onSpec?.(result);
        }
        options.onPatch?.(patch, result);
      }
    },
    onError: (error) => options.onError?.(error),
  });

  return {
    push(chunk: string): Spec | null {
      const prevSpec = compiler.getSpec();
      parser.push(chunk);
      const newSpec = compiler.getSpec();
      // Return new spec reference if it changed (new patches were applied)
      if (newSpec && newSpec !== prevSpec) {
        return { ...newSpec };
      }
      return null;
    },

    getSpec(): Spec | null {
      return compiler.getSpec();
    },

    reset(): void {
      compiler.reset();
      parser.reset();
      hasSpec = false;
    },

    flush(): Spec | null {
      parser.flush();
      const spec = compiler.getSpec();
      if (spec) {
        options.onComplete?.(spec);
      }
      return spec;
    },
  };
}

// -----------------------------------------------------------------------------
// pipeCompose
// -----------------------------------------------------------------------------

/**
 * Async generator that pipes a `ReadableStream<string>` through a compose
 * transform, yielding each updated spec as patches are applied.
 *
 * @param stream - A `ReadableStream` of string chunks (e.g. from `fetch` + `TextDecoderStream`).
 * @param options - Optional configuration for callbacks and mode selection.
 * @returns An async generator that yields `Spec` objects.
 *
 * @example
 * ```ts
 * const response = await fetch("/api/compose")
 * const textStream = response.body!.pipeThrough(new TextDecoderStream())
 *
 * for await (const spec of pipeCompose(textStream, {
 *   onComplete: (spec) => console.log("Done:", spec),
 * })) {
 *   renderUI(spec)
 * }
 * ```
 */
export async function* pipeCompose(
  stream: ReadableStream<string>,
  options?: AIComposeOptions,
): AsyncGenerator<Spec, void, undefined> {
  const transform = createComposeTransform(options);
  const reader = stream.getReader();

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const result = transform.push(value);
      if (result) yield result;
    }
    const final = transform.flush();
    if (final) yield final;
  } finally {
    reader.releaseLock();
  }
}

// =============================================================================
// Deprecated aliases
// =============================================================================

/** @deprecated Use `AIComposeOptions` instead. */
export type AIStreamUIOptions = AIComposeOptions;

/** @deprecated Use `ComposeTransform` instead. */
export type StreamUITransform = ComposeTransform;

/** @deprecated Use `createComposeTransform` instead. */
export const createStreamUITransform = createComposeTransform;

/** @deprecated Use `pipeCompose` instead. */
export const pipeStreamUI = pipeCompose;
