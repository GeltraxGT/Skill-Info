const SENTINEL_START = "/* ========== PROTOTYPER UI TOKENS START ========== */";
const SENTINEL_END = "/* ========== PROTOTYPER UI TOKENS END ========== */";

/** Utility names that Prototyper UI defines. */
const PROTOTYPER_UTILITIES = [
  "focus-ring",
  "focus-field-ring",
  "invalid-field-ring",
  "status-disabled",
  "status-pending",
  "no-highlight",
];

/**
 * Merge Prototyper UI tokens into an existing CSS file.
 *
 * Strategy:
 * - If sentinels found → replace between them (idempotent update)
 * - If not found → insert after last @import/@source line
 * - Never touches user CSS outside the sentinel block
 */
export function mergeTokens(existingCSS: string, tokens: string): string {
  const startIdx = existingCSS.indexOf(SENTINEL_START);
  const endIdx = existingCSS.indexOf(SENTINEL_END);

  // If sentinels already exist, replace the block
  if (startIdx !== -1 && endIdx !== -1) {
    const before = existingCSS.slice(0, startIdx);
    const after = existingCSS.slice(endIdx + SENTINEL_END.length);
    return before + tokens.trim() + after;
  }

  // Find the last @import or @source line to insert after
  const lines = existingCSS.split("\n");
  let insertAfter = -1;

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (trimmed.startsWith("@import ") || trimmed.startsWith("@source ")) {
      insertAfter = i;
    }
  }

  if (insertAfter === -1) {
    // No imports found — prepend
    return tokens.trim() + "\n\n" + existingCSS;
  }

  const before = lines.slice(0, insertAfter + 1).join("\n");
  const after = lines.slice(insertAfter + 1).join("\n");
  return before + "\n\n" + tokens.trim() + "\n\n" + after;
}

/**
 * Merge Prototyper UI tokens into a user's CSS file.
 *
 * Enhanced version of `mergeTokens` that also ensures `@utility` blocks
 * from the token CSS are present. If the user already defines an `@utility`
 * block for one of our utilities (outside the sentinel block), it won't be
 * duplicated.
 *
 * This function is idempotent — running it twice produces the same result.
 */
export function mergeTokensIntoCSS(
  existingCSS: string,
  tokenCSS: string,
): string {
  // Step 1: Merge the sentinel-wrapped token block
  let result = mergeTokens(existingCSS, tokenCSS);

  // Step 2: Check for @utility blocks that might exist outside the sentinel block.
  // The token CSS already contains all our @utility blocks inside the sentinel block,
  // so we only need to ensure there are no conflicts.
  //
  // Extract text outside the sentinel block to check for user-defined utilities.
  const startIdx = result.indexOf(SENTINEL_START);
  const endIdx = result.indexOf(SENTINEL_END);

  if (startIdx !== -1 && endIdx !== -1) {
    const outsideBlock =
      result.slice(0, startIdx) + result.slice(endIdx + SENTINEL_END.length);

    // If user has defined any of our utilities outside the sentinel block,
    // remove the duplicate from our token block to avoid CSS conflicts.
    for (const utilName of PROTOTYPER_UTILITIES) {
      const utilPattern = new RegExp(`@utility\\s+${utilName}\\s*\\{`);
      if (utilPattern.test(outsideBlock)) {
        // Remove this utility from within the sentinel block
        result = removeUtilityFromSentinelBlock(result, utilName);
      }
    }
  }

  return result;
}

/**
 * Remove a specific @utility block from within the sentinel block.
 * Handles the full block including its contents and any preceding comment.
 */
function removeUtilityFromSentinelBlock(css: string, utilName: string): string {
  const startIdx = css.indexOf(SENTINEL_START);
  const endIdx = css.indexOf(SENTINEL_END);
  if (startIdx === -1 || endIdx === -1) return css;

  const before = css.slice(0, startIdx);
  const block = css.slice(startIdx, endIdx + SENTINEL_END.length);
  const after = css.slice(endIdx + SENTINEL_END.length);

  // Match the @utility block with optional preceding comment
  const pattern = new RegExp(
    `(\\/\\*[^*]*\\*\\/\\s*)?@utility\\s+${utilName}\\s*\\{[^}]*\\}\\s*`,
    "g",
  );
  const cleaned = block.replace(pattern, "");

  return before + cleaned + after;
}
