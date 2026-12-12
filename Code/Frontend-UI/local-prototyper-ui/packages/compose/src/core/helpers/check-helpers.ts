import type { ValidationCheck } from "../types";

/**
 * Convenience constructors for building ValidationCheck objects.
 * Each helper returns a properly shaped check with sensible default messages.
 */
export const check = {
  required(message?: string): ValidationCheck {
    return {
      validator: "required",
      message: message ?? "This field is required",
    };
  },

  email(message?: string): ValidationCheck {
    return { validator: "email", message: message ?? "Invalid email address" };
  },

  minLength(min: number, message?: string): ValidationCheck {
    return {
      validator: "minLength",
      message: message ?? `Must be at least ${min} characters`,
      args: { min },
    };
  },

  maxLength(max: number, message?: string): ValidationCheck {
    return {
      validator: "maxLength",
      message: message ?? `Must be at most ${max} characters`,
      args: { max },
    };
  },

  pattern(pattern: string, message?: string): ValidationCheck {
    return {
      validator: "pattern",
      message: message ?? "Invalid format",
      args: { pattern },
    };
  },

  min(min: number | { $state: string }, message?: string): ValidationCheck {
    return {
      validator: "min",
      message:
        message ??
        `Must be at least ${typeof min === "number" ? min : "the minimum"}`,
      args: { min },
    };
  },

  max(max: number | { $state: string }, message?: string): ValidationCheck {
    return {
      validator: "max",
      message:
        message ??
        `Must be at most ${typeof max === "number" ? max : "the maximum"}`,
      args: { max },
    };
  },

  numeric(message?: string): ValidationCheck {
    return { validator: "numeric", message: message ?? "Must be a number" };
  },

  url(message?: string): ValidationCheck {
    return { validator: "url", message: message ?? "Invalid URL" };
  },

  matches(statePath: string, message?: string): ValidationCheck {
    return {
      validator: "matches",
      message: message ?? "Fields must match",
      args: { path: { $state: statePath } },
    };
  },

  equalTo(value: unknown, message?: string): ValidationCheck {
    return {
      validator: "equalTo",
      message: message ?? "Values must be equal",
      args: { value },
    };
  },

  lessThan(statePath: string, message?: string): ValidationCheck {
    return {
      validator: "lessThan",
      message: message ?? "Must be less than reference",
      args: { path: { $state: statePath } },
    };
  },

  greaterThan(statePath: string, message?: string): ValidationCheck {
    return {
      validator: "greaterThan",
      message: message ?? "Must be greater than reference",
      args: { path: { $state: statePath } },
    };
  },

  requiredIf(fieldPath: string, message?: string): ValidationCheck {
    return {
      validator: "requiredIf",
      message: message ?? "This field is required",
      args: { path: { $state: fieldPath } },
    };
  },
};
