import { PrototyperError } from "../errors.js";
import { ErrorCode } from "../error-codes.js";

/**
 * Thrown when a registry item is not found (HTTP 404).
 */
export class RegistryNotFoundError extends PrototyperError {
  constructor(name: string, url?: string) {
    super(
      `Registry item "${name}" not found`,
      ErrorCode.NOT_FOUND,
      { name, ...(url ? { url } : {}) },
      `Check the component name. Run "prototyper-ui add" to see available components.`,
      { statusCode: 404 },
    );
    this.name = "RegistryNotFoundError";
  }
}

/**
 * Thrown when registry access is unauthorized (HTTP 401).
 */
export class RegistryUnauthorizedError extends PrototyperError {
  constructor(url: string) {
    super(
      `Unauthorized access to registry at ${url}`,
      ErrorCode.FETCH_ERROR,
      { url },
      "Check your registry credentials or environment variables.",
      { statusCode: 401 },
    );
    this.name = "RegistryUnauthorizedError";
  }
}

/**
 * Thrown when registry JSON cannot be parsed.
 */
export class RegistryParseError extends PrototyperError {
  constructor(url: string, cause?: unknown) {
    super(
      `Invalid JSON response from registry at ${url}`,
      ErrorCode.PARSE_ERROR,
      { url },
      "The registry returned malformed data. Try again or contact the registry maintainer.",
      { cause },
    );
    this.name = "RegistryParseError";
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
