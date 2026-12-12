import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export const TEMP_DIR = path.join(os.tmpdir(), "prototyper-cli-tests");
const FIXTURES_TEMP_DIR = path.join(os.tmpdir(), "prototyper-fixtures");

function cleanupAll() {
  for (const dir of [TEMP_DIR, FIXTURES_TEMP_DIR]) {
    if (fs.existsSync(dir)) {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
}

export function setup() {
  // Ensure temp directories exist
  for (const dir of [TEMP_DIR, FIXTURES_TEMP_DIR]) {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }

  // Register cleanup handlers for unexpected exits
  process.on("SIGINT", () => {
    cleanupAll();
    process.exit(130);
  });
  process.on("SIGTERM", () => {
    cleanupAll();
    process.exit(143);
  });
}

export function teardown() {
  cleanupAll();
}
