import { mkdtempSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";
import { BridgeServer } from "../src/server.js";
import { VERSION } from "../src/version.js";

const require = createRequire(import.meta.url);
const pkg = require("../package.json") as { version: string };

describe("bridge version contract", () => {
  it("VERSION matches package.json", () => {
    expect(VERSION).toBe(pkg.version);
  });

  it("agent discovery reports the package version", async () => {
    const persistDir = mkdtempSync(path.join(os.tmpdir(), "bridge-version-"));
    const server = new BridgeServer({ port: 0, persistDir });

    try {
      const port = await server.start();
      const response = await fetch(
        `http://localhost:${port}/.well-known/agent.json`,
      );
      const body = await response.json();

      expect(response.status).toBe(200);
      expect(body.version).toBe(pkg.version);
    } finally {
      server.stop();
      rmSync(persistDir, { recursive: true, force: true });
    }
  });
});
