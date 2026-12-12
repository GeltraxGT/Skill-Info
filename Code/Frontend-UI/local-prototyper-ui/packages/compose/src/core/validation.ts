// =============================================================================
// Field Validation System — @prototyperco/compose
// =============================================================================

import type {
  ValidationCheck,
  VisibilityCondition,
  DynamicValue,
} from "./types";
import { getByPath } from "./path";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

/** Context passed to validator functions for cross-field validation. */
export interface ValidationContext {
  stateModel: Record<string, unknown>;
  getFieldValue: (path: string) => unknown;
}

/** A validator function that checks a value and returns whether it is valid. */
export type ValidationFunction = (
  value: unknown,
  args?: Record<string, unknown>,
  ctx?: ValidationContext,
) => boolean;

/** Result of running a single validation check. */
export interface ValidationCheckResult {
  valid: boolean;
  message?: string;
}

/** Result of running all validation checks on a field. */
export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

/** Check whether a value passes the "required" test. */
function isPresent(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === "string" && value === "") return false;
  if (Array.isArray(value) && value.length === 0) return false;
  return true;
}

/** Safely get the length of a string or array value, or -1. */
function lengthOf(value: unknown): number {
  if (typeof value === "string") return value.length;
  if (Array.isArray(value)) return value.length;
  return -1;
}

// -----------------------------------------------------------------------------
// Built-in validators
// -----------------------------------------------------------------------------

export const builtInValidators: Record<string, ValidationFunction> = {
  /** Value is not null, undefined, empty string, or empty array. */
  required(value: unknown): boolean {
    return isPresent(value);
  },

  /** Basic email format check. */
  email(value: unknown): boolean {
    if (!isPresent(value)) return true;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value));
  },

  /** String or array length >= args.min. */
  minLength(value: unknown, args?: Record<string, unknown>): boolean {
    if (!isPresent(value)) return true;
    const min = Number(args?.min ?? 0);
    const len = lengthOf(value);
    return len >= 0 && len >= min;
  },

  /** String or array length <= args.max. */
  maxLength(value: unknown, args?: Record<string, unknown>): boolean {
    if (!isPresent(value)) return true;
    const max = Number(args?.max ?? Infinity);
    const len = lengthOf(value);
    return len >= 0 && len <= max;
  },

  /** Value matches a regex pattern provided as args.pattern. */
  pattern(value: unknown, args?: Record<string, unknown>): boolean {
    if (!isPresent(value)) return true;
    const pat = args?.pattern;
    if (typeof pat !== "string") return false;
    return new RegExp(pat).test(String(value));
  },

  /** Numeric value >= args.min. */
  min(value: unknown, args?: Record<string, unknown>): boolean {
    if (!isPresent(value)) return true;
    const min = Number(args?.min ?? -Infinity);
    return Number(value) >= min;
  },

  /** Numeric value <= args.max. */
  max(value: unknown, args?: Record<string, unknown>): boolean {
    if (!isPresent(value)) return true;
    const max = Number(args?.max ?? Infinity);
    return Number(value) <= max;
  },

  /** Value is numeric (number type, or non-empty string parseable as a number). */
  numeric(value: unknown): boolean {
    if (!isPresent(value)) return true;
    if (typeof value === "number") return !isNaN(value);
    if (typeof value === "string" && value !== "") return !isNaN(Number(value));
    return false;
  },

  /** Value is a valid URL (protocol://host pattern). */
  url(value: unknown): boolean {
    if (!isPresent(value)) return true;
    return /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\/[^\s]+$/.test(String(value));
  },

  /** Value equals the value of another field at args.path. */
  matches(
    value: unknown,
    args?: Record<string, unknown>,
    ctx?: ValidationContext,
  ): boolean {
    if (!isPresent(value)) return true;
    const path = args?.path;
    if (typeof path !== "string" || !ctx) return false;
    return value === ctx.getFieldValue(path);
  },

  /** Value strictly equals args.value. */
  equalTo(value: unknown, args?: Record<string, unknown>): boolean {
    if (!isPresent(value)) return true;
    return value === args?.value;
  },

  /** Numeric value is less than the value at args.path. */
  lessThan(
    value: unknown,
    args?: Record<string, unknown>,
    ctx?: ValidationContext,
  ): boolean {
    if (!isPresent(value)) return true;
    const path = args?.path;
    if (typeof path !== "string" || !ctx) return false;
    return Number(value) < Number(ctx.getFieldValue(path));
  },

  /** Numeric value is greater than the value at args.path. */
  greaterThan(
    value: unknown,
    args?: Record<string, unknown>,
    ctx?: ValidationContext,
  ): boolean {
    if (!isPresent(value)) return true;
    const path = args?.path;
    if (typeof path !== "string" || !ctx) return false;
    return Number(value) > Number(ctx.getFieldValue(path));
  },

  /**
   * Required only if the field at args.path is truthy.
   * If the condition field is falsy, this check always passes.
   */
  requiredIf(
    value: unknown,
    args?: Record<string, unknown>,
    ctx?: ValidationContext,
  ): boolean {
    const path = args?.path;
    if (typeof path !== "string" || !ctx) return true;
    const conditionValue = ctx.getFieldValue(path);
    if (!conditionValue) return true;
    return isPresent(value);
  },
};

// -----------------------------------------------------------------------------
// Enabled evaluation
// -----------------------------------------------------------------------------

/**
 * Evaluate whether a validation check's `enabled` condition is met.
 *
 * To avoid a circular dependency with `visibility.ts` (which may not exist
 * yet), we handle only the simple boolean case here. For complex conditions,
 * callers can provide an `evaluateEnabled` callback that delegates to the
 * full visibility evaluator.
 */
function isCheckEnabled(
  enabled: VisibilityCondition | undefined,
  evaluateEnabled?: (condition: VisibilityCondition) => boolean,
): boolean {
  if (enabled === undefined) return true;
  if (typeof enabled === "boolean") return enabled;
  if (evaluateEnabled) return evaluateEnabled(enabled);
  // If no evaluator is available for complex conditions, default to enabled
  return true;
}

// -----------------------------------------------------------------------------
// Dynamic arg resolution
// -----------------------------------------------------------------------------

/**
 * Check whether a value is a `{ $state: string }` expression.
 * Kept local to avoid importing from `props.ts` (which carries heavier deps).
 */
function isStateRef(v: unknown): v is { $state: string } {
  return (
    typeof v === "object" &&
    v !== null &&
    "$state" in v &&
    typeof (v as Record<string, unknown>).$state === "string"
  );
}

/**
 * Resolve validation args that may contain `{ $state }` dynamic references.
 *
 * Returns a plain `Record<string, unknown>` with every `{ $state }` ref
 * replaced by the actual value from `stateModel`. Literal values pass through.
 */
function resolveValidationArgs(
  args: Record<string, DynamicValue<unknown>>,
  stateModel: Record<string, unknown>,
): Record<string, unknown> {
  const resolved: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(args)) {
    if (isStateRef(value)) {
      resolved[key] = getByPath(stateModel, value.$state);
    } else {
      resolved[key] = value;
    }
  }
  return resolved;
}

// -----------------------------------------------------------------------------
// Public API
// -----------------------------------------------------------------------------

/**
 * Run a single validation check against a value.
 *
 * @param check - The validation check definition.
 * @param value - The field value to validate.
 * @param customValidators - Optional map of custom validator functions.
 * @param ctx - Optional validation context for cross-field validators.
 * @param evaluateEnabled - Optional callback to evaluate complex `enabled` conditions.
 * @returns The result of the check.
 */
export function runValidationCheck(
  check: ValidationCheck,
  value: unknown,
  customValidators?: Record<string, ValidationFunction>,
  ctx?: ValidationContext,
  evaluateEnabled?: (condition: VisibilityCondition) => boolean,
): ValidationCheckResult {
  // If the check is conditionally disabled, skip it
  if (!isCheckEnabled(check.enabled, evaluateEnabled)) {
    return { valid: true };
  }

  // Look up the validator — custom validators take precedence
  const validator =
    customValidators?.[check.validator] ?? builtInValidators[check.validator];

  if (!validator) {
    return { valid: false, message: `Unknown validator: ${check.validator}` };
  }

  // Resolve dynamic arg values (e.g. { $state: "/path" }) before calling the validator
  const resolvedArgs =
    check.args && ctx?.stateModel
      ? resolveValidationArgs(check.args, ctx.stateModel)
      : (check.args as Record<string, unknown> | undefined);

  const result = validator(value, resolvedArgs, ctx);
  return { valid: result, message: result ? undefined : check.message };
}

/**
 * Run all validation checks on a field value and collect errors.
 *
 * @param checks - Array of validation check definitions.
 * @param value - The field value to validate.
 * @param customValidators - Optional map of custom validator functions.
 * @param ctx - Optional validation context for cross-field validators.
 * @param evaluateEnabled - Optional callback to evaluate complex `enabled` conditions.
 * @returns Combined validation result with all error messages.
 */
export function runValidation(
  checks: ValidationCheck[],
  value: unknown,
  customValidators?: Record<string, ValidationFunction>,
  ctx?: ValidationContext,
  evaluateEnabled?: (condition: VisibilityCondition) => boolean,
): ValidationResult {
  const errors: string[] = [];

  for (const check of checks) {
    const result = runValidationCheck(
      check,
      value,
      customValidators,
      ctx,
      evaluateEnabled,
    );
    if (!result.valid && result.message) {
      errors.push(result.message);
    }
  }

  return { valid: errors.length === 0, errors };
}
