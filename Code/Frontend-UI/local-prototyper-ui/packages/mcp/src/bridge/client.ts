// =============================================================================
// Bridge Client — Singleton accessor for the Live Canvas HTTP client
// =============================================================================

import {
  createBridgeClient,
  type BridgeClient,
} from "@prototyperco/bridge-client";
import { ensureBridge } from "./auto-start.js";

let _client: BridgeClient | null = null;

export function getBridgeClient(): BridgeClient {
  if (!_client) {
    const baseUrl =
      process.env.PROTOTYPER_BRIDGE_URL ||
      "https://aa-prototyper-bridge.fly.dev";
    const previewBaseUrl =
      process.env.PROTOTYPER_PREVIEW_BASE_URL || "https://prototyper-ui.com";
    _client = createBridgeClient({ baseUrl, previewBaseUrl });
  }
  return _client;
}

/** Replace the singleton client instance (used by tests). */
export function _setBridgeClient(client: BridgeClient | null): void {
  _client = client;
}

// ---------------------------------------------------------------------------
// Cached bridge availability check
// ---------------------------------------------------------------------------

let _bridgeAvailable: boolean | null = null;
let _bridgeCheckedAt = 0;
const BRIDGE_CHECK_TTL = 30_000; // 30 seconds

/**
 * Check whether the bridge server is reachable. On the first call, attempts
 * to auto-start the bridge if not already running. Result is cached for 30s
 * so we don't hit /health on every tool invocation.
 */
export async function useBridge(): Promise<boolean> {
  if (
    _bridgeAvailable !== null &&
    Date.now() - _bridgeCheckedAt < BRIDGE_CHECK_TTL
  ) {
    return _bridgeAvailable;
  }

  // On first check, attempt to auto-start the bridge
  if (_bridgeAvailable === null) {
    const bridgeUrl =
      process.env.PROTOTYPER_BRIDGE_URL ||
      "https://aa-prototyper-bridge.fly.dev";
    await ensureBridge(bridgeUrl);
  }

  try {
    await getBridgeClient().health();
    _bridgeAvailable = true;
  } catch {
    _bridgeAvailable = false;
  }
  _bridgeCheckedAt = Date.now();
  return _bridgeAvailable;
}

/** Reset the cached bridge availability check (used by tests). */
export function _resetBridgeCheck(): void {
  _bridgeAvailable = null;
  _bridgeCheckedAt = 0;
}

// ---------------------------------------------------------------------------
// Bridge unavailability hint — appended to file-based fallback responses
// ---------------------------------------------------------------------------

/** User-friendly message explaining how to start the bridge for live preview. */
export const BRIDGE_HINT =
  "Note: Live preview is currently unavailable. " +
  "Normally the bridge auto-starts on design_create if @prototyperco/bridge is installed.\n" +
  "If auto-start is unavailable, start it manually with: npx @prototyperco/bridge@latest";

/**
 * Append the bridge unavailability hint to an MCP tool response content array.
 * Only appends when `bridgeAvailable` is false. Returns the (possibly extended) array.
 */
export function appendBridgeHint(
  content: Array<{ type: "text"; text: string }>,
  bridgeAvailable: boolean,
): Array<{ type: "text"; text: string }> {
  if (!bridgeAvailable) {
    content.push({ type: "text" as const, text: BRIDGE_HINT });
  }
  return content;
}
