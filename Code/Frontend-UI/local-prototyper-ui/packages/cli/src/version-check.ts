import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { VERSION } from "./utils.js";

interface VersionInfo {
  latest: string;
  current: string;
  needsUpdate: boolean;
}

const CACHE_DIR = path.join(os.homedir(), ".cache", "prototyper-ui");
const CACHE_FILE = path.join(CACHE_DIR, "version-check.json");
const TTL = 24 * 60 * 60 * 1000; // 24 hours

/**
 * Check if a newer version of the CLI is available on npm.
 * Returns null silently on any failure — never degrades UX.
 */
export async function checkForUpdate(): Promise<VersionInfo | null> {
  try {
    // Check cache first
    if (fs.existsSync(CACHE_FILE)) {
      const cached = JSON.parse(fs.readFileSync(CACHE_FILE, "utf-8"));
      if (Date.now() - cached.timestamp < TTL) {
        return {
          latest: cached.latest,
          current: VERSION,
          needsUpdate: cached.latest !== VERSION,
        };
      }
    }

    const res = await fetch(
      "https://registry.npmjs.org/@prototyperco/cli/latest",
      { signal: AbortSignal.timeout(3000) },
    );
    if (!res.ok) return null;

    const data = (await res.json()) as { version?: string };
    const latest = data.version;
    if (!latest) return null;

    // Write cache
    try {
      if (!fs.existsSync(CACHE_DIR)) {
        fs.mkdirSync(CACHE_DIR, { recursive: true });
      }
      fs.writeFileSync(
        CACHE_FILE,
        JSON.stringify({ latest, timestamp: Date.now() }),
        "utf-8",
      );
    } catch {
      // Cache write failure is not critical
    }

    return { latest, current: VERSION, needsUpdate: latest !== VERSION };
  } catch {
    return null;
  }
}
