// =============================================================================
// AI SDK Data Transform — @prototyperco/compose/ai-sdk
// =============================================================================

import { parseStreamLine } from "../core/stream";
import { SPEC_DATA_PART_TYPE } from "./types";

// -----------------------------------------------------------------------------
// Options
// -----------------------------------------------------------------------------

export interface ComposeDataTransformOptions {
  /**
   * When true, use mixed stream parser (fence/heuristic detection) to
   * separate text from patches. When false, treat every line as a potential
   * patch. Default: `true`.
   */
  mixed?: boolean;
}

// -----------------------------------------------------------------------------
// createComposeDataTransform
// -----------------------------------------------------------------------------

/**
 * Create a `TransformStream<string, string>` that detects JSONL patches in
 * the AI text output and emits them as AI SDK data part annotations while
 * passing text through unmodified.
 *
 * Use on the server with `streamText()`:
 * ```ts
 * import { streamText } from "ai"
 * import { createComposeDataTransform } from "@prototyperco/compose/ai-sdk"
 *
 * const result = streamText({ model, messages })
 * const transformed = result.textStream.pipeThrough(createComposeDataTransform())
 * ```
 *
 * Detected patches are emitted as data annotations following the AI SDK
 * data stream protocol (`2:[type, payload]\n`).
 */
export function createComposeDataTransform(
  options?: ComposeDataTransformOptions,
): TransformStream<string, string> {
  const mixed = options?.mixed ?? true;
  let lineBuffer = "";
  let inFence = false;

  return new TransformStream<string, string>({
    transform(chunk, controller) {
      lineBuffer += chunk;
      const lines = lineBuffer.split("\n");
      lineBuffer = lines.pop() ?? "";

      for (const line of lines) {
        const trimmed = line.trim();

        if (mixed) {
          // Fence detection
          if (!inFence && trimmed.startsWith("```spec")) {
            inFence = true;
            continue;
          }
          if (inFence && trimmed === "```") {
            inFence = false;
            continue;
          }

          if (inFence) {
            if (trimmed === "") continue;
            emitPatchOrText(trimmed, line, controller);
            continue;
          }

          // Heuristic: lines starting with { might be patches
          if (trimmed.startsWith("{")) {
            const patch = parseStreamLine(trimmed);
            if (patch) {
              emitDataAnnotation(trimmed, controller);
              continue;
            }
          }

          // Pass through as text
          controller.enqueue(line + "\n");
        } else {
          // Non-mixed: every line is a potential patch
          if (trimmed === "") {
            continue;
          }
          emitPatchOrText(trimmed, line, controller);
        }
      }
    },

    flush(controller) {
      if (lineBuffer.trim()) {
        const trimmed = lineBuffer.trim();
        const patch = parseStreamLine(trimmed);
        if (patch) {
          emitDataAnnotation(trimmed, controller);
        } else if (trimmed) {
          controller.enqueue(lineBuffer);
        }
      }
      lineBuffer = "";
    },
  });
}

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function emitPatchOrText(
  trimmed: string,
  originalLine: string,
  controller: TransformStreamDefaultController<string>,
): void {
  const patch = parseStreamLine(trimmed);
  if (patch) {
    emitDataAnnotation(trimmed, controller);
  } else {
    controller.enqueue(originalLine + "\n");
  }
}

function emitDataAnnotation(
  patchJson: string,
  controller: TransformStreamDefaultController<string>,
): void {
  // AI SDK data stream protocol: type 2 = data annotation
  const annotation = `2:${JSON.stringify([
    SPEC_DATA_PART_TYPE,
    { patch: patchJson },
  ])}\n`;
  controller.enqueue(annotation);
}

// =============================================================================
// Deprecated aliases
// =============================================================================

/** @deprecated Use `ComposeDataTransformOptions` instead. */
export type StreamUIDataTransformOptions = ComposeDataTransformOptions;

/** @deprecated Use `createComposeDataTransform` instead. */
export const createStreamUIDataTransform = createComposeDataTransform;
