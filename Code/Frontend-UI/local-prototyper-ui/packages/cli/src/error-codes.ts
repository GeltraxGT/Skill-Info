/**
 * Canonical error codes for the Prototyper UI CLI.
 * Every PrototyperError (and its subclasses) carries one of these codes.
 */
export const ErrorCode = {
  // Network
  NETWORK_TIMEOUT: "NETWORK_TIMEOUT",
  NOT_FOUND: "NOT_FOUND",
  FETCH_ERROR: "FETCH_ERROR",

  // Configuration
  NOT_CONFIGURED: "NOT_CONFIGURED",
  INVALID_CONFIG: "INVALID_CONFIG",

  // File system
  LOCAL_FILE_ERROR: "LOCAL_FILE_ERROR",
  PARSE_ERROR: "PARSE_ERROR",
  VALIDATION_ERROR: "VALIDATION_ERROR",

  // Components
  COMPONENT_NOT_FOUND: "COMPONENT_NOT_FOUND",
  COMPONENT_CONFLICT: "COMPONENT_CONFLICT",
  INVALID_COMPONENT_NAME: "INVALID_COMPONENT_NAME",

  // Environment
  MISSING_ENV_VARS: "MISSING_ENV_VARS",

  // Fallback
  UNKNOWN_ERROR: "UNKNOWN_ERROR",
} as const;

export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode];
