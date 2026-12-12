// =============================================================================
// Sidecar Manager — starts/stops the preview HTTP server from the MCP process
// =============================================================================

import { spawn } from "node:child_process";
import http from "node:http";
import { PreviewServer } from "./server.js";
import { getSessionsDir } from "../session/ipc.js";

let sidecarServer: PreviewServer | null = null;
let sidecarPort: number | null = null;

function getDefaultPort(): number {
  return process.env.PROTOTYPER_PREVIEW_PORT
    ? parseInt(process.env.PROTOTYPER_PREVIEW_PORT, 10)
    : 4321;
}
const PORT_RANGE = 9;

/**
 * Quick health check against the running sidecar.
 * Resolves `true` if the server responds to /health within 2 seconds.
 */
function checkHealth(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const req = http.get(
      `http://localhost:${port}/health`,
      { timeout: 2000 },
      (res) => {
        // Consume response data to free up memory
        res.resume();
        resolve(res.statusCode === 200);
      },
    );
    req.on("error", () => resolve(false));
    req.on("timeout", () => {
      req.destroy();
      resolve(false);
    });
  });
}

/**
 * Ensure the sidecar preview server is running.
 * Returns the port it's listening on. Idempotent — subsequent calls
 * return the existing port without starting a new server.
 *
 * If the existing server appears crashed (health check fails), it is
 * cleaned up and a fresh server is started.
 */
export async function ensureSidecar(): Promise<number> {
  if (sidecarServer && sidecarPort) {
    // Verify the existing server is still responsive
    const healthy = await checkHealth(sidecarPort);
    if (healthy) {
      return sidecarPort;
    }
    // Server is stale — clean up and fall through to restart
    console.error(
      `[sidecar] Health check failed on port ${sidecarPort}, restarting`,
    );
    try {
      sidecarServer.stop();
    } catch {
      // Ignore errors during cleanup of a crashed server
    }
    sidecarServer = null;
    sidecarPort = null;
  }

  const sessionsDir = getSessionsDir();
  const port = await findAvailablePort(getDefaultPort());

  const server = new PreviewServer({ sessionsDir, port });
  await server.start(port);

  sidecarServer = server;
  sidecarPort = port;

  return port;
}

/**
 * Get the current sidecar port, or null if the sidecar isn't running.
 */
export function getSidecarPort(): number | null {
  return sidecarPort;
}

/**
 * Open the preview URL in the user's default browser.
 */
export function openPreview(sessionId: string, port: number): void {
  const url = `http://localhost:${port}/?session=${sessionId}`;
  const platform = process.platform;

  try {
    if (platform === "darwin") {
      spawn("open", [url], { detached: true, stdio: "ignore" }).unref();
    } else if (platform === "win32") {
      spawn("cmd", ["/c", "start", url], {
        detached: true,
        stdio: "ignore",
      }).unref();
    } else {
      spawn("xdg-open", [url], { detached: true, stdio: "ignore" }).unref();
    }
  } catch {
    // Browser open failed — not critical, user can navigate manually
  }
}

/**
 * Stop the sidecar preview server and release the port.
 */
export function stopSidecar(): void {
  if (sidecarServer) {
    sidecarServer.stop();
    sidecarServer = null;
    sidecarPort = null;
  }
}

/**
 * Restart the sidecar preview server (stop + start).
 * Returns the new port the server is listening on.
 */
export async function restartSidecar(): Promise<number> {
  stopSidecar();
  return ensureSidecar();
}

/**
 * Scan ports from `startPort` to `MAX_PORT` and return the first available one.
 */
async function findAvailablePort(startPort: number): Promise<number> {
  const net = await import("node:net");
  const maxPort = startPort + PORT_RANGE;

  for (let port = startPort; port <= maxPort; port++) {
    const available = await new Promise<boolean>((resolve) => {
      const server = net.createServer();
      server.once("error", () => resolve(false));
      server.once("listening", () => {
        server.close(() => resolve(true));
      });
      server.listen(port, "127.0.0.1");
    });
    if (available) return port;
  }

  throw new Error(
    `No available ports in range ${startPort}-${maxPort}. Close some applications and try again.`,
  );
}
