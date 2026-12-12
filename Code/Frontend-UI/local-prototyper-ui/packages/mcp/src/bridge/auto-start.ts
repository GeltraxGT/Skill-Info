// =============================================================================
// Bridge Auto-Start — Spawn bridge server as child process if not running
// =============================================================================

import { spawn, type ChildProcess } from "node:child_process";
import {
  existsSync,
  writeFileSync,
  readFileSync,
  unlinkSync,
  mkdirSync,
} from "node:fs";
import nodePath from "node:path";
import os from "node:os";

const PID_FILE = nodePath.join(
  os.homedir(),
  ".prototyper-sessions",
  "bridge.pid",
);

function writePid(pid: number): void {
  mkdirSync(nodePath.dirname(PID_FILE), { recursive: true });
  writeFileSync(PID_FILE, String(pid));
}

function readPid(): number | null {
  try {
    return parseInt(readFileSync(PID_FILE, "utf-8"), 10);
  } catch {
    return null;
  }
}

function clearPid(): void {
  try {
    unlinkSync(PID_FILE);
  } catch {
    // File may not exist
  }
}

function isProcessAlive(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

let bridgeProcess: ChildProcess | null = null;
let _autoStartAttempted = false;

/**
 * Ensure the bridge server is running. If not reachable, attempt to start it
 * as a detached child process. Returns the bridge URL.
 *
 * Only attempts auto-start once per MCP server lifetime to avoid repeated
 * spawn failures when the bridge package is not installed.
 */
export async function ensureBridge(
  bridgeUrl = "https://aa-prototyper-bridge.fly.dev",
): Promise<string> {
  // Clean up stale PID file from a previous crash
  const stalePid = readPid();
  if (stalePid !== null && !isProcessAlive(stalePid)) {
    clearPid();
  }

  // Check if already running
  try {
    const res = await fetch(`${bridgeUrl}/health`, {
      signal: AbortSignal.timeout(2000),
    });
    if (res.ok) return bridgeUrl;
  } catch {
    // Not running — try to start it
  }

  // Skip auto-start for remote (non-localhost) bridge URLs
  const bridgeHost = new URL(bridgeUrl).hostname;
  if (bridgeHost !== "localhost" && bridgeHost !== "127.0.0.1") {
    return bridgeUrl;
  }

  // Only attempt auto-start once
  if (_autoStartAttempted) return bridgeUrl;
  _autoStartAttempted = true;

  // Try to find and start the bridge server
  const bridgeBin = await findBridgeBin();
  if (!bridgeBin) {
    // Bridge package not installed — can't auto-start
    return bridgeUrl;
  }

  const port = new URL(bridgeUrl).port || "4321";

  try {
    bridgeProcess = spawn("node", [bridgeBin, port], {
      stdio: "ignore",
      detached: true,
    });

    // Write PID file so we can clean up orphans on next startup
    if (bridgeProcess.pid) {
      writePid(bridgeProcess.pid);
    }

    // Don't let the bridge process prevent MCP from exiting
    bridgeProcess.unref();

    // Handle spawn errors silently
    bridgeProcess.on("error", () => {
      clearPid();
      bridgeProcess = null;
    });
  } catch {
    // Spawn failed — continue without bridge
    return bridgeUrl;
  }

  // Wait up to 5 seconds for the bridge to be ready
  for (let i = 0; i < 50; i++) {
    await new Promise((r) => setTimeout(r, 100));
    try {
      const res = await fetch(`${bridgeUrl}/health`, {
        signal: AbortSignal.timeout(1000),
      });
      if (res.ok) return bridgeUrl;
    } catch {
      // Keep waiting
    }
  }

  return bridgeUrl;
}

async function findBridgeBin(): Promise<string | null> {
  try {
    const nodePath = await import("node:path");
    const { createRequire } = await import("node:module");
    const require = createRequire(import.meta.url);
    const bridgePkg = require.resolve("@prototyperco/bridge/package.json");
    const bridgeDir = nodePath.dirname(bridgePkg);
    const cliPath = nodePath.join(bridgeDir, "dist", "cli.js");

    const fs = await import("node:fs");
    if (fs.existsSync(cliPath)) return cliPath;
  } catch {
    // Package not found — expected when bridge is not installed
  }
  return null;
}

/** Stop the auto-started bridge process (if any). */
export function stopBridge(): void {
  if (bridgeProcess) {
    try {
      bridgeProcess.kill();
    } catch {
      // Already exited
    }
    bridgeProcess = null;
  }
  clearPid();
}

/** Reset auto-start state (used by tests). */
export function _resetAutoStart(): void {
  _autoStartAttempted = false;
  stopBridge();
}
