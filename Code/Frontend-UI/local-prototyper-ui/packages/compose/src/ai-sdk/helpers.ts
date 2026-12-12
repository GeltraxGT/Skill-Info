// =============================================================================
// AI SDK Helpers — @prototyperco/compose/ai-sdk
// =============================================================================

import type { Spec } from "../core/types";
import { createStreamCompiler } from "../core/stream";
import { SPEC_DATA_PART_TYPE } from "./types";
import type { SpecDataPart, UIMessagePart } from "./types";

// -----------------------------------------------------------------------------
// buildSpecFromParts
// -----------------------------------------------------------------------------

/**
 * Extract spec data parts from AI SDK message parts and compile them
 * into a `Spec`. Returns `null` if no spec patches are found.
 *
 * @param parts - Array of AI SDK message parts (from `message.parts`).
 * @returns The compiled spec, or `null` if no patches found.
 */
export function buildSpecFromParts(parts: UIMessagePart[]): Spec | null {
  const compiler = createStreamCompiler();

  for (const part of parts) {
    if (isSpecDataPart(part)) {
      compiler.push(part.patch + "\n");
    }
  }

  return compiler.getSpec();
}

/**
 * Extract all text content from AI SDK message parts.
 *
 * @param parts - Array of AI SDK message parts.
 * @returns Concatenated text from all text parts.
 */
export function getTextFromParts(parts: UIMessagePart[]): string {
  const texts: string[] = [];

  for (const part of parts) {
    if (part.type === "text" && "text" in part) {
      texts.push((part as { type: "text"; text: string }).text);
    }
  }

  return texts.join("");
}

// -----------------------------------------------------------------------------
// Type guard
// -----------------------------------------------------------------------------

/**
 * Check if a message part is a spec data part.
 */
export function isSpecDataPart(part: UIMessagePart): part is SpecDataPart {
  return part.type === SPEC_DATA_PART_TYPE && "patch" in part;
}
