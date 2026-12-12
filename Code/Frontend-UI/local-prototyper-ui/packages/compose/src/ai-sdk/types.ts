// =============================================================================
// AI SDK Integration Types — @prototyperco/compose/ai-sdk
// =============================================================================

/** Discriminator for spec data parts in the AI SDK message stream. */
export const SPEC_DATA_PART_TYPE = "stream-ui-spec" as const;

/** The shape of a spec data part embedded in AI SDK message parts. */
export interface SpecDataPart {
  type: typeof SPEC_DATA_PART_TYPE;
  /** JSON-stringified JSONL patch line. */
  patch: string;
}

/** A text part from the AI SDK message. */
export interface TextPart {
  type: "text";
  text: string;
}

/** Union of AI SDK part types we handle. */
export type UIMessagePart =
  | SpecDataPart
  | TextPart
  | { type: string; [key: string]: unknown };
