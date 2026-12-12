"use client";

// =============================================================================
// useComposeMessage — React hook for AI SDK integration
// =============================================================================

import { useState, useEffect, useRef } from "react";
import type { Spec } from "../core/types";
import { createStreamCompiler } from "../core/stream";
import type { UIMessagePart } from "./types";
import { isSpecDataPart, getTextFromParts } from "./helpers";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface UseComposeMessageReturn {
  /** The compiled spec from spec data parts, or `null` if none found. */
  spec: Spec | null;
  /** Concatenated text from text parts. */
  text: string;
}

// -----------------------------------------------------------------------------
// Hook
// -----------------------------------------------------------------------------

/**
 * React hook that extracts a compose `Spec` from AI SDK message parts.
 *
 * Use with `useChat()` from the AI SDK:
 * ```tsx
 * import { useChat } from "ai/react"
 * import { useComposeMessage } from "@prototyperco/compose/ai-sdk"
 * import { Renderer } from "@prototyperco/compose/react"
 *
 * function Chat() {
 *   const { messages } = useChat()
 *   const lastMessage = messages[messages.length - 1]
 *   const { spec, text } = useComposeMessage(lastMessage?.parts ?? [])
 *
 *   return (
 *     <div>
 *       {text && <p>{text}</p>}
 *       {spec && <Renderer spec={spec} components={myComponents} />}
 *     </div>
 *   )
 * }
 * ```
 *
 * @param parts - Array of AI SDK message parts (from `message.parts`).
 * @returns Object with `spec` and `text` extracted from the parts.
 */
export function useComposeMessage(
  parts: UIMessagePart[],
): UseComposeMessageReturn {
  const [spec, setSpec] = useState<Spec | null>(null);
  const lastPatchCountRef = useRef(0);

  useEffect(() => {
    // Count spec patches in the current parts
    let patchCount = 0;
    for (const part of parts) {
      if (isSpecDataPart(part)) {
        patchCount++;
      }
    }

    // Only recompile if patch count changed
    if (patchCount !== lastPatchCountRef.current) {
      lastPatchCountRef.current = patchCount;

      if (patchCount === 0) {
        setSpec(null);
        return;
      }

      // Rebuild from all patches (idempotent)
      const compiler = createStreamCompiler();
      for (const part of parts) {
        if (isSpecDataPart(part)) {
          compiler.push(part.patch + "\n");
        }
      }

      setSpec(compiler.getSpec());
    }
  }, [parts]);

  const text = getTextFromParts(parts);

  return { spec, text };
}

// =============================================================================
// Deprecated aliases
// =============================================================================

/** @deprecated Use `UseComposeMessageReturn` instead. */
export type UseStreamUIMessageReturn = UseComposeMessageReturn;

/** @deprecated Use `useComposeMessage` instead. */
export const useStreamUIMessage = useComposeMessage;
