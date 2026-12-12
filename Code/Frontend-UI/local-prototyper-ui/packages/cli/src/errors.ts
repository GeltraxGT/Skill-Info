import { ErrorCode } from "./error-codes.js";

/**
 * Structured error class for Prototyper UI CLI.
 * In --json mode, serializes as full JSON with code, context, and suggestion.
 * In interactive mode, displays a human-readable message with suggestion.
 */
export class PrototyperError extends Error {
  public readonly timestamp: string;
  public readonly statusCode?: number;

  constructor(
    message: string,
    public code: string,
    public context: Record<string, unknown>,
    public suggestion?: string,
    options?: { statusCode?: number; cause?: unknown },
  ) {
    super(message, options?.cause ? { cause: options.cause } : undefined);
    this.name = "PrototyperError";
    this.timestamp = new Date().toISOString();
    this.statusCode = options?.statusCode;

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }

  /** Serialize to a plain object for JSON output. */
  toJSON(): Record<string, unknown> {
    return {
      error: this.message,
      code: this.code,
      context: this.context,
      timestamp: this.timestamp,
      ...(this.suggestion ? { suggestion: this.suggestion } : {}),
      ...(this.statusCode != null ? { statusCode: this.statusCode } : {}),
    };
  }

  /** Format for interactive (human-readable) display. */
  toHuman(): string {
    const parts = [`Error: ${this.message}`];
    if (this.cause) {
      const causeMsg =
        this.cause instanceof Error ? this.cause.message : String(this.cause);
      parts.push(`Cause: ${causeMsg}`);
    }
    if (this.suggestion) {
      parts.push(`Suggestion: ${this.suggestion}`);
    }
    return parts.join("\n");
  }
}

/**
 * Thrown when a component is not found in the registry (404).
 */
export class ComponentNotFoundError extends PrototyperError {
  constructor(name: string, url?: string) {
    super(
      `Component "${name}" not found in the registry`,
      ErrorCode.COMPONENT_NOT_FOUND,
      { name, ...(url ? { url } : {}) },
      `Check the component name. Run "prototyper-ui add" to see available components.`,
      { statusCode: 404 },
    );
    this.name = "ComponentNotFoundError";
  }
}

/**
 * Thrown when a network fetch fails.
 */
export class FetchError extends PrototyperError {
  constructor(
    url: string,
    statusCode?: number,
    message?: string,
    cause?: unknown,
  ) {
    const msg = message ?? `Failed to fetch ${url}`;
    let suggestion: string;

    if (statusCode != null && statusCode >= 500) {
      suggestion = "The registry server returned an error. Try again later.";
    } else if (statusCode === 401 || statusCode === 403) {
      suggestion =
        "Authentication failed. Check your registry credentials or environment variables.";
    } else if (cause instanceof DOMException && cause.name === "TimeoutError") {
      suggestion =
        "The request timed out. Check your network connection and try again.";
    } else {
      suggestion =
        "Check your network connection. If the problem persists, check https://prototyper-ui.com/status";
    }

    super(msg, ErrorCode.FETCH_ERROR, { url }, suggestion, {
      statusCode,
      cause,
    });
    this.name = "FetchError";
  }
}

/**
 * Thrown when a config file cannot be parsed (malformed JSON, Zod validation failure).
 */
export class ConfigParseError extends PrototyperError {
  constructor(filePath: string, cause?: unknown) {
    let details = "";
    if (cause && typeof cause === "object" && "issues" in cause) {
      // Zod error — extract field-level details
      const issues = (
        cause as {
          issues: Array<{ path: (string | number)[]; message: string }>;
        }
      ).issues;
      details = issues
        .map((i) => `  ${i.path.join(".")}: ${i.message}`)
        .join("\n");
    }

    const msg = details
      ? `Invalid configuration in ${filePath}:\n${details}`
      : `Invalid configuration in ${filePath}`;

    super(
      msg,
      ErrorCode.INVALID_CONFIG,
      { filePath },
      "Check the file for syntax errors or invalid values. See https://prototyper-ui.com/docs/config",
      { cause },
    );
    this.name = "ConfigParseError";
  }
}

/**
 * Thrown when a registry is referenced but not configured.
 */
export class RegistryNotConfiguredError extends PrototyperError {
  constructor(registryName: string) {
    super(
      `Registry "${registryName}" is not configured`,
      ErrorCode.NOT_CONFIGURED,
      { registryName },
      `Run "bunx @prototyperco/cli init" to set up your project, or add the registry to prototyper.json.`,
    );
    this.name = "RegistryNotConfiguredError";
  }
}

/**
 * Thrown when required environment variables for a registry are missing.
 */
export class MissingEnvironmentVariablesError extends PrototyperError {
  constructor(registryName: string, vars: string[]) {
    super(
      `Missing environment variable${vars.length === 1 ? "" : "s"} for registry "${registryName}": ${vars.join(", ")}`,
      ErrorCode.MISSING_ENV_VARS,
      { registryName, vars },
      `Set the required environment variable${vars.length === 1 ? "" : "s"}: ${vars.map((v) => `export ${v}=...`).join("; ")}`,
    );
    this.name = "MissingEnvironmentVariablesError";
  }
}
