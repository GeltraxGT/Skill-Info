// =============================================================================
// Spec Validator — @prototyperco/compose
// =============================================================================

import type { Spec, UIElement } from "./types";
import type { Catalog } from "../catalog/types";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

/** A single issue found during spec validation. */
export interface SpecIssue {
  /** Machine-readable issue code (e.g., "missing-root", "unknown-component"). */
  code: string;
  /** Human-readable description. */
  message: string;
  /** Severity level. */
  severity: "error" | "warning";
  /** The element key where the issue was found (if applicable). */
  elementKey?: string;
  /** Dot-separated path to the problematic field (if applicable). */
  path?: string;
}

/** Result of a spec validation run. */
export interface SpecValidationResult {
  /** Whether the spec is valid (no errors). */
  valid: boolean;
  /** All issues found (both errors and warnings). */
  issues: SpecIssue[];
}

/** Options for `validateSpec`. */
export interface ValidateSpecOptions {
  /** Check for elements unreachable from the root. Default: `false`. */
  checkOrphans?: boolean;
}

// -----------------------------------------------------------------------------
// Misplaced-key detection helpers
// -----------------------------------------------------------------------------

/** Keys that belong on the element level, not inside `props`. */
const ELEMENT_LEVEL_KEYS = ["visible", "on", "repeat", "watch"] as const;

type ElementLevelKey = (typeof ELEMENT_LEVEL_KEYS)[number];

const MISPLACED_CODE_MAP: Record<ElementLevelKey, string> = {
  visible: "misplaced-visible",
  on: "misplaced-on",
  repeat: "misplaced-repeat",
  watch: "misplaced-watch",
};

// -----------------------------------------------------------------------------
// Reachability helpers
// -----------------------------------------------------------------------------

/**
 * Walk the element tree from `startKey` and collect every reachable key.
 * Uses an iterative BFS to avoid stack overflow on deep specs.
 */
function collectReachable(
  startKey: string,
  elements: Record<string, UIElement>,
): Set<string> {
  const visited = new Set<string>();
  const queue: string[] = [startKey];

  let qi = 0;
  while (qi < queue.length) {
    const key = queue[qi++];
    if (visited.has(key)) continue;
    visited.add(key);

    const el = elements[key];
    if (!el) continue;

    if (el.children) {
      for (const child of el.children) {
        if (!visited.has(child)) {
          queue.push(child);
        }
      }
    }
  }

  return visited;
}

// -----------------------------------------------------------------------------
// validateSpec
// -----------------------------------------------------------------------------

/**
 * Validate a spec for structural correctness and (optionally) against a catalog.
 *
 * Returns a `SpecValidationResult` with a list of issues. The spec is considered
 * valid only when there are zero "error"-severity issues.
 */
export function validateSpec(
  spec: Spec,
  catalog?: Catalog,
  options: ValidateSpecOptions = {},
): SpecValidationResult {
  const issues: SpecIssue[] = [];

  // ---- 1. missing-root ----
  if (!spec.root) {
    issues.push({
      code: "missing-root",
      message: "Spec is missing a root element key",
      severity: "error",
    });
  }

  // ---- 2. root-not-found ----
  if (spec.root && !spec.elements[spec.root]) {
    issues.push({
      code: "root-not-found",
      message: `Root element '${spec.root}' does not exist in spec.elements`,
      severity: "error",
    });
  }

  // Per-element checks
  for (const [key, element] of Object.entries(spec.elements)) {
    // ---- 3. unknown-component ----
    if (catalog && !catalog.components[element.type]) {
      issues.push({
        code: "unknown-component",
        message: `Element '${key}' uses unknown component type '${element.type}'`,
        severity: "error",
        elementKey: key,
      });
    }

    // ---- 4. invalid-props ----
    if (catalog && catalog.components[element.type]) {
      const compDef = catalog.components[element.type]!;
      const result = compDef.props.safeParse(element.props);
      if (!result.success) {
        const zodError =
          "error" in result
            ? (result.error as {
                issues: Array<{
                  path: Array<string | number>;
                  message: string;
                }>;
              })
            : null;
        const details = zodError
          ? zodError.issues
              .map((i) => `${i.path.join(".")}: ${i.message}`)
              .join("; ")
          : "Invalid props";
        issues.push({
          code: "invalid-props",
          message: `Element '${key}' has invalid props: ${details}`,
          severity: "error",
          elementKey: key,
        });
      }
    }

    // ---- 5. missing-child ----
    if (element.children) {
      for (const childKey of element.children) {
        if (!spec.elements[childKey]) {
          issues.push({
            code: "missing-child",
            message: `Element '${key}' references child '${childKey}' which does not exist in spec.elements`,
            severity: "error",
            elementKey: key,
          });
        }
      }
    }

    // ---- 6b. invalid-repeat-binding ----
    if (element.repeat && !element.repeat.source) {
      issues.push({
        code: "invalid-repeat-binding",
        message: `Element '${key}' has repeat binding without a 'source' field`,
        severity: "error",
        elementKey: key,
      });
    }

    // ---- 7-10. misplaced keys in props ----
    if (element.props) {
      for (const elKey of ELEMENT_LEVEL_KEYS) {
        if (elKey in element.props) {
          issues.push({
            code: MISPLACED_CODE_MAP[elKey],
            message: `Element '${key}' has '${elKey}' inside props — it should be at the element level`,
            severity: "warning",
            elementKey: key,
          });
        }
      }
    }
  }

  // ---- 6. orphaned-element ----
  if (options.checkOrphans && spec.root && spec.elements[spec.root]) {
    const reachable = collectReachable(spec.root, spec.elements);
    for (const key of Object.keys(spec.elements)) {
      if (!reachable.has(key)) {
        issues.push({
          code: "orphaned-element",
          message: `Element '${key}' is not reachable from the root`,
          severity: "warning",
          elementKey: key,
        });
      }
    }
  }

  return {
    valid: issues.every((i) => i.severity !== "error"),
    issues,
  };
}

// -----------------------------------------------------------------------------
// autoFixSpec
// -----------------------------------------------------------------------------

/**
 * Clone a spec and apply automatic fixes:
 * - Move `visible`, `on`, `repeat`, `watch` from props to the element level.
 * - Remove child references that point to non-existent elements.
 *
 * Returns the fixed spec and a list of human-readable fix descriptions.
 * The original spec is never mutated.
 */
export function autoFixSpec(spec: Spec): { spec: Spec; fixes: string[] } {
  const fixes: string[] = [];

  // Deep-clone the spec so we never mutate the input
  const fixed: Spec = JSON.parse(JSON.stringify(spec));

  for (const [key, element] of Object.entries(fixed.elements)) {
    // Move misplaced keys from props to element level
    for (const elKey of ELEMENT_LEVEL_KEYS) {
      if (element.props && elKey in element.props) {
        const value = element.props[elKey];

        // Only move if element level doesn't already have a value
        if (
          !(elKey in element) ||
          element[elKey as keyof UIElement] === undefined
        ) {
          (element as unknown as Record<string, unknown>)[elKey] = value;
        }

        delete element.props[elKey];
        fixes.push(`Moved '${elKey}' from props to element level on '${key}'`);
      }
    }

    // Remove dead child references
    if (element.children) {
      const validChildren = element.children.filter((childKey) => {
        const exists = childKey in fixed.elements;
        if (!exists) {
          fixes.push(
            `Removed missing child reference '${childKey}' from '${key}'`,
          );
        }
        return exists;
      });
      element.children = validChildren;
    }
  }

  return { spec: fixed, fixes };
}

// -----------------------------------------------------------------------------
// formatSpecIssues
// -----------------------------------------------------------------------------

/**
 * Format a list of spec issues as a human-readable multi-line string.
 * Groups issues by severity (errors first, then warnings).
 */
export function formatSpecIssues(issues: SpecIssue[]): string {
  if (issues.length === 0) return "No issues found.";

  const errors = issues.filter((i) => i.severity === "error");
  const warnings = issues.filter((i) => i.severity === "warning");
  const lines: string[] = [];

  if (errors.length > 0) {
    lines.push(`Errors (${errors.length}):`);
    for (const e of errors) {
      const loc = e.elementKey ? ` [${e.elementKey}]` : "";
      lines.push(`  ${e.code}${loc}: ${e.message}`);
    }
  }

  if (warnings.length > 0) {
    if (lines.length > 0) lines.push("");
    lines.push(`Warnings (${warnings.length}):`);
    for (const w of warnings) {
      const loc = w.elementKey ? ` [${w.elementKey}]` : "";
      lines.push(`  ${w.code}${loc}: ${w.message}`);
    }
  }

  return lines.join("\n");
}
