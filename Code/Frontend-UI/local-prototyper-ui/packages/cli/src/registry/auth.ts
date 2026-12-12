import { BUILTIN_REGISTRIES } from "../config-schema.js";
import { RegistryNotConfiguredError } from "./errors.js";

export interface RegistryConfig {
  url: string;
  headers?: Record<string, string>;
}

/**
 * Expand `${ENV_VAR}` placeholders in a string with values from process.env.
 * Throws if a referenced environment variable is not set.
 */
export function expandEnvVars(value: string, registryName?: string): string {
  return value.replace(/\$\{([^}]+)\}/g, (_, varName: string) => {
    const envValue = process.env[varName];
    if (envValue === undefined) {
      const context = registryName
        ? ` (required by registry ${registryName})`
        : "";
      throw new Error(`Environment variable ${varName} is not set${context}`);
    }
    return envValue;
  });
}

/**
 * Build fetch headers for a registry, expanding env var placeholders.
 */
export function buildAuthHeaders(
  config: RegistryConfig,
  registryName?: string,
): Record<string, string> {
  if (!config.headers) return {};

  const expanded: Record<string, string> = {};
  for (const [key, value] of Object.entries(config.headers)) {
    expanded[key] = expandEnvVars(value, registryName);
  }
  return expanded;
}

/**
 * Look up registry config by namespace from the project registries map.
 * Always returns a result for built-in registries (@prototyper).
 * Throws RegistryNotConfiguredError for unknown namespaces.
 */
export function getRegistryConfig(
  namespace: string,
  registries: Record<
    string,
    string | { url: string; headers?: Record<string, string> }
  >,
): RegistryConfig {
  // Check user-configured registries first
  const entry = registries[namespace];
  if (entry) {
    return normalizeEntry(entry);
  }

  // Fall back to built-in registries
  const builtin = (BUILTIN_REGISTRIES as Record<string, string>)[namespace];
  if (builtin) {
    return { url: builtin };
  }

  throw new RegistryNotConfiguredError(namespace);
}

/**
 * Build the full URL for a component in a registry by replacing
 * the `{name}` placeholder in the URL template.
 */
export function buildRegistryUrl(
  config: RegistryConfig,
  componentName: string,
): string {
  return config.url.replace(/\{name\}/g, componentName);
}

function normalizeEntry(
  entry: string | { url: string; headers?: Record<string, string> },
): RegistryConfig {
  if (typeof entry === "string") {
    return { url: entry };
  }
  return { url: entry.url, headers: entry.headers };
}
