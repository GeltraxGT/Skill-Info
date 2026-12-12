// =============================================================================
// Repair Loop — @prototyperco/compose/server
// =============================================================================

import type { Spec } from "../core/types";
import type { Catalog } from "../catalog/types";
import type { SpecIssue } from "../core/spec-validator";
import {
  validateSpec,
  autoFixSpec,
  formatSpecIssues,
} from "../core/spec-validator";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

/** Result of a single repair iteration. */
export interface RepairResult {
  /** The (possibly fixed) spec. */
  spec: Spec;
  /** Whether the spec is now valid. */
  valid: boolean;
  /** Issues found during validation. */
  issues: SpecIssue[];
  /** Auto-fixes that were applied. */
  fixes: string[];
  /** Number of retries attempted. */
  retries: number;
}

/** Options for `runRepairLoop()`. */
export interface RepairLoopOptions {
  /** The catalog to validate against. */
  catalog?: Catalog;
  /** Maximum number of retry attempts. Default: 3. */
  maxRetries?: number;
  /** Called after each validation attempt. */
  onValidation?: (result: {
    attempt: number;
    valid: boolean;
    issues: SpecIssue[];
    fixes: string[];
  }) => void;
}

/** Function that re-invokes the AI with a repair prompt. */
export type RepairInvoker = (repairPrompt: string) => Promise<Spec>;

// -----------------------------------------------------------------------------
// buildRepairPrompt
// -----------------------------------------------------------------------------

/**
 * Build a repair prompt from validation issues and the invalid spec.
 * This is sent back to the AI to fix the structural errors.
 */
export function buildRepairPrompt(spec: Spec, issues: SpecIssue[]): string {
  const lines: string[] = [];

  lines.push(
    "The UI spec you generated has validation errors. Please fix them and output a corrected spec.",
  );
  lines.push("");
  lines.push("ISSUES:");
  lines.push(formatSpecIssues(issues));
  lines.push("");
  lines.push("CURRENT (INVALID) SPEC:");
  lines.push("```json");
  lines.push(JSON.stringify(spec, null, 2));
  lines.push("```");
  lines.push("");
  lines.push(
    "Output ONLY the corrected JSONL patches to rebuild the entire spec from scratch. Fix all the issues listed above.",
  );

  return lines.join("\n");
}

// -----------------------------------------------------------------------------
// runRepairLoop
// -----------------------------------------------------------------------------

/**
 * Validate a spec and attempt to auto-fix or re-invoke the AI if invalid.
 *
 * Flow:
 * 1. `validateSpec()` → check for errors
 * 2. If invalid → `autoFixSpec()` → revalidate
 * 3. Still invalid? → `buildRepairPrompt()` → invoke AI → repeat
 * 4. Repeat up to `maxRetries` times
 *
 * @param spec - The initial spec to validate/repair.
 * @param invoker - Function to call the AI with a repair prompt.
 * @param options - Configuration options.
 * @returns The repair result with the final spec and status.
 */
export async function runRepairLoop(
  spec: Spec,
  invoker: RepairInvoker,
  options: RepairLoopOptions = {},
): Promise<RepairResult> {
  const maxRetries = options.maxRetries ?? 3;
  let currentSpec = spec;
  let retries = 0;
  let allFixes: string[] = [];

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    // Step 1: Validate
    const validation = validateSpec(currentSpec, options.catalog);

    if (validation.valid) {
      options.onValidation?.({
        attempt,
        valid: true,
        issues: validation.issues,
        fixes: allFixes,
      });

      return {
        spec: currentSpec,
        valid: true,
        issues: validation.issues,
        fixes: allFixes,
        retries,
      };
    }

    // Step 2: Auto-fix
    const { spec: fixedSpec, fixes } = autoFixSpec(currentSpec);
    allFixes = [...allFixes, ...fixes];

    // Revalidate after auto-fix
    const postFixValidation = validateSpec(fixedSpec, options.catalog);

    options.onValidation?.({
      attempt,
      valid: postFixValidation.valid,
      issues: postFixValidation.issues,
      fixes,
    });

    if (postFixValidation.valid) {
      return {
        spec: fixedSpec,
        valid: true,
        issues: postFixValidation.issues,
        fixes: allFixes,
        retries,
      };
    }

    // Step 3: If we've exhausted retries, return what we have
    if (attempt >= maxRetries) {
      return {
        spec: fixedSpec,
        valid: false,
        issues: postFixValidation.issues,
        fixes: allFixes,
        retries,
      };
    }

    // Step 4: Re-invoke AI with repair prompt
    const repairPrompt = buildRepairPrompt(
      fixedSpec,
      postFixValidation.issues.filter((i) => i.severity === "error"),
    );

    try {
      currentSpec = await invoker(repairPrompt);
      retries++;
    } catch {
      // If the AI invocation fails, return the best we have
      return {
        spec: fixedSpec,
        valid: false,
        issues: postFixValidation.issues,
        fixes: allFixes,
        retries,
      };
    }
  }

  // Should not reach here, but return final state
  return {
    spec: currentSpec,
    valid: false,
    issues: [],
    fixes: allFixes,
    retries,
  };
}
