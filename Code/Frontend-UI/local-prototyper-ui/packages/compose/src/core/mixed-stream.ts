// =============================================================================
// Mixed Stream Parser — text interleaved with JSONL patches
// =============================================================================

import type { JsonPatch } from "./types";
import { parseStreamLine } from "./stream";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

/** Callbacks for the mixed stream parser. */
export interface MixedStreamCallbacks {
  /** Called when a text (non-JSONL) chunk is received. */
  onText: (text: string) => void;
  /** Called when a JSONL patch line is parsed. */
  onPatch: (patch: JsonPatch) => void;
  /** Called when an invalid JSON line is encountered inside a fence. */
  onError?: (error: Error) => void;
}

/**
 * A stateful parser for mixed streams that contain both text and JSONL patches.
 * Used in chat + GenUI scenarios where an LLM responds with conversational text
 * interleaved with JSONL patch operations.
 */
export interface MixedStreamParser {
  /** Push a chunk of streamed data. Calls onPatch/onText for each complete line. */
  push(chunk: string): void;
  /** Flush any remaining buffered content. Call when the stream ends. */
  flush(): void;
  /** Reset internal buffer and fence state. */
  reset(): void;
}

// -----------------------------------------------------------------------------
// Implementation
// -----------------------------------------------------------------------------

/**
 * Create a parser for mixed text + JSONL streams.
 *
 * Detection modes:
 * 1. **Fence mode** — Between ` ```spec ` and ` ``` ` markers, lines are JSONL
 *    patches. Everything outside is text.
 * 2. **Heuristic mode** — Lines starting with `{` that parse as valid JSON with
 *    an `op` field are treated as patches. Everything else is text.
 * 3. Parser starts in heuristic mode. A fence opening switches to fence mode.
 *    A fence closing switches back to heuristic mode.
 *
 * Edge cases:
 * - Chunks may split mid-line — incomplete lines are buffered.
 * - Empty lines between fences are ignored.
 * - Invalid JSON inside fences calls `onError` and skips the line.
 * - Fence markers themselves are never passed to `onText` or `onPatch`.
 *
 * @example
 * ```ts
 * const parser = createMixedStreamParser({
 *   onText: (text) => appendToMessage(text),
 *   onPatch: (patch) => compiler.push(JSON.stringify(patch) + "\n"),
 * })
 *
 * for await (const chunk of stream) {
 *   parser.push(chunk)
 * }
 * parser.flush()
 * ```
 */
export function createMixedStreamParser(
  callbacks: MixedStreamCallbacks,
): MixedStreamParser {
  let buffer = "";
  let inFence = false;

  function processLine(line: string): void {
    const trimmed = line.trim();

    // --- Fence detection ---
    if (!inFence && trimmed.startsWith("```spec")) {
      inFence = true;
      return;
    }
    if (inFence && trimmed === "```") {
      inFence = false;
      return;
    }

    // --- Inside fence: everything is a patch candidate ---
    if (inFence) {
      // Skip empty lines inside fences
      if (trimmed === "") return;

      const patch = parseStreamLine(trimmed);
      if (patch) {
        callbacks.onPatch(patch);
      } else {
        // Invalid JSON inside a fence — report error, skip line
        callbacks.onError?.(
          new Error(`Invalid JSON patch inside fence: ${trimmed}`),
        );
      }
      return;
    }

    // --- Heuristic mode: outside fences ---
    // Lines starting with { that parse as a valid patch → onPatch
    if (trimmed.startsWith("{")) {
      const patch = parseStreamLine(trimmed);
      if (patch) {
        callbacks.onPatch(patch);
        return;
      }
    }

    // Everything else is text (including empty lines, passed as-is)
    callbacks.onText(line);
  }

  return {
    push(chunk: string): void {
      buffer += chunk;

      // Split on newlines, keeping the last (possibly incomplete) segment
      const segments = buffer.split("\n");
      buffer = segments.pop() ?? "";

      for (const segment of segments) {
        processLine(segment);
      }
    },

    flush(): void {
      if (buffer.length > 0) {
        processLine(buffer);
        buffer = "";
      }
    },

    reset(): void {
      buffer = "";
      inFence = false;
    },
  };
}
