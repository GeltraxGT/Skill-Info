import { VERSION } from "./version.js";

function resolveBaseUrl(): string {
  const DEFAULT_URL = "https://prototyper-ui.com";
  const env = process.env.PROTOTYPER_UI_BASE_URL;
  if (!env) return DEFAULT_URL;

  let parsed: URL;
  try {
    parsed = new URL(env);
  } catch {
    console.warn(
      `[prototyper-ui] Invalid PROTOTYPER_UI_BASE_URL "${env}" — using default.`,
    );
    return DEFAULT_URL;
  }

  // Reject URLs with credentials
  if (parsed.username || parsed.password) {
    console.warn(
      `[prototyper-ui] PROTOTYPER_UI_BASE_URL must not contain credentials — using default.`,
    );
    return DEFAULT_URL;
  }

  // Warn on non-HTTPS
  if (parsed.protocol !== "https:") {
    console.warn(
      `[prototyper-ui] PROTOTYPER_UI_BASE_URL is not HTTPS ("${parsed.protocol}"). Use HTTPS in production.`,
    );
  }

  // Strip trailing slashes
  return parsed.origin + parsed.pathname.replace(/\/+$/, "");
}

export const BASE_URL = resolveBaseUrl();

export const USER_AGENT = `PrototyperUI-MCP/${VERSION}`;

export const CACHE_TTL = 5 * 60 * 1000; // 5 minutes
