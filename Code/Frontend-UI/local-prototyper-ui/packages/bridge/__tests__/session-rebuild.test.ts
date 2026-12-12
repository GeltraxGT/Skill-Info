// =============================================================================
// Tests — Session Index Rebuild on Restart + Agent Discovery
// =============================================================================

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import * as os from "node:os";
import * as Y from "yjs";
import { BridgeServer } from "../src/server.js";
import { saveYDoc } from "../src/persistence.js";
import { specToYDoc } from "../src/yjs/doc-schema.js";
import { DEFAULT_SPEC, DEFAULT_THEME } from "../src/types.js";

describe("Session rebuild on restart", () => {
  let tempDir: string;

  beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "bridge-rebuild-"));
  });

  afterEach(() => {
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  it("rebuilds session index from persisted ydoc files", async () => {
    // 1. Create a Y.Doc and save it to the temp persist dir
    const sessionId = "test-session-" + crypto.randomUUID();
    const doc = new Y.Doc();
    const meta = {
      id: sessionId,
      name: "Test Session",
      description: "",
      revision: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    specToYDoc(doc, DEFAULT_SPEC, DEFAULT_THEME, meta);
    saveYDoc(tempDir, sessionId, doc);
    doc.destroy();

    // 2. Start a fresh bridge server pointing at the temp dir
    const server = new BridgeServer({ port: 0, persistDir: tempDir });
    const port = await server.start();

    try {
      // 3. Fetch by id — persisted sessions should survive restart without
      // being globally discoverable.
      const res = await fetch(
        `http://localhost:${port}/api/sessions/${sessionId}`,
      );
      expect(res.ok).toBe(true);
      const body = (await res.json()) as {
        ok: boolean;
        session: { id: string; name: string };
      };
      expect(body.ok).toBe(true);
      expect(body.session.id).toBe(sessionId);
      expect(body.session.name).toBe("Test Session");
    } finally {
      server.stop();
    }
  });

  it("returns agent discovery JSON", async () => {
    const server = new BridgeServer({ port: 0, persistDir: tempDir });
    const port = await server.start();

    try {
      const res = await fetch(
        `http://localhost:${port}/.well-known/agent.json`,
      );
      expect(res.ok).toBe(true);
      const body = (await res.json()) as {
        name: string;
        capabilities: string[];
        api: { base: string };
      };
      expect(body.name).toBe("Prototyper Live Canvas");
      expect(body.capabilities).toContain("design-sessions");
      expect(body.api.base).toContain(String(port));
    } finally {
      server.stop();
    }
  });

  it("handles empty persist directory gracefully", async () => {
    const emptyDir = fs.mkdtempSync(path.join(os.tmpdir(), "bridge-empty-"));

    const server = new BridgeServer({ port: 0, persistDir: emptyDir });
    const port = await server.start();

    try {
      const res = await fetch(`http://localhost:${port}/api/sessions`);
      expect(res.ok).toBe(true);
      const body = (await res.json()) as { sessions: unknown[] };
      expect(body.sessions).toHaveLength(0);
    } finally {
      server.stop();
      fs.rmSync(emptyDir, { recursive: true, force: true });
    }
  });

  it("handles non-existent persist directory gracefully", async () => {
    const nonExistent = path.join(
      os.tmpdir(),
      "bridge-nonexistent-" + Date.now(),
    );

    const server = new BridgeServer({ port: 0, persistDir: nonExistent });
    const port = await server.start();

    try {
      const res = await fetch(`http://localhost:${port}/api/sessions`);
      expect(res.ok).toBe(true);
      const body = (await res.json()) as { sessions: unknown[] };
      expect(body.sessions).toHaveLength(0);
    } finally {
      server.stop();
    }
  });
});
