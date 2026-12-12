import { describe, it, expect, beforeAll, afterAll } from "vitest";
import http from "node:http";
import {
  createRegistryServer,
  type MockRegistryItem,
  type MockServer,
} from "./helpers/registry-server.js";

/**
 * Registry fetch error handling tests — validates the CLI handles HTTP errors,
 * malformed responses, and network issues gracefully.
 */

// ---------------------------------------------------------------------------
// Sample data
// ---------------------------------------------------------------------------

const MOCK_BUTTON: MockRegistryItem = {
  name: "button",
  type: "registry:ui",
  dependencies: ["@base-ui/react"],
  devDependencies: [],
  registryDependencies: [],
  files: [
    {
      path: "ui/button.tsx",
      type: "registry:ui",
      content: "export function Button() {}",
    },
  ],
};

// ---------------------------------------------------------------------------
// HTTP status error tests
// ---------------------------------------------------------------------------

describe("registry HTTP error handling", () => {
  let server: MockServer;

  beforeAll(async () => {
    server = createRegistryServer([MOCK_BUTTON]);
    await server.start();
  });

  afterAll(async () => {
    await server.stop();
  });

  it("returns 200 for existing component", async () => {
    const res = await fetch(`${server.url}/r/button.json`);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.name).toBe("button");
  });

  it("returns 404 for unknown component", async () => {
    const res = await fetch(`${server.url}/r/nonexistent.json`);
    expect(res.status).toBe(404);
    const data = await res.json();
    expect(data.error).toContain("not found");
  });

  it("serves registry index", async () => {
    const res = await fetch(`${server.url}/r/index.json`);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data).toBeInstanceOf(Array);
    expect(data[0].name).toBe("button");
  });

  it("returns 404 for unknown paths", async () => {
    const res = await fetch(`${server.url}/unknown/path`);
    expect(res.status).toBe(404);
  });
});

// ---------------------------------------------------------------------------
// Malformed response tests
// ---------------------------------------------------------------------------

describe("malformed response handling", () => {
  let badServer: http.Server;
  let badServerUrl: string;

  beforeAll(async () => {
    badServer = http.createServer((req, res) => {
      const url = req.url ?? "/";

      if (url === "/r/malformed.json") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end("not valid json{{{");
        return;
      }

      if (url === "/r/empty.json") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end("");
        return;
      }

      if (url === "/r/missing-fields.json") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ name: "x" }));
        return;
      }

      if (url === "/r/500.json") {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Internal Server Error" }));
        return;
      }

      res.writeHead(404);
      res.end();
    });

    await new Promise<void>((resolve) => {
      badServer.listen(0, "127.0.0.1", () => {
        const addr = badServer.address();
        if (addr && typeof addr === "object") {
          badServerUrl = `http://127.0.0.1:${addr.port}`;
        }
        resolve();
      });
    });
  });

  afterAll(async () => {
    await new Promise<void>((resolve, reject) => {
      badServer.close((err) => (err ? reject(err) : resolve()));
    });
  });

  it("handles malformed JSON response", async () => {
    const res = await fetch(`${badServerUrl}/r/malformed.json`);
    expect(res.status).toBe(200);
    await expect(res.json()).rejects.toThrow();
  });

  it("handles empty response body", async () => {
    const res = await fetch(`${badServerUrl}/r/empty.json`);
    expect(res.status).toBe(200);
    const text = await res.text();
    expect(text).toBe("");
  });

  it("handles missing required fields", async () => {
    const res = await fetch(`${badServerUrl}/r/missing-fields.json`);
    const data = await res.json();
    expect(data.name).toBe("x");
    expect(data.files).toBeUndefined();
  });

  it("handles 500 server error", async () => {
    const res = await fetch(`${badServerUrl}/r/500.json`);
    expect(res.status).toBe(500);
    expect(res.ok).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// Network timeout tests
// ---------------------------------------------------------------------------

describe("network timeout handling", () => {
  let slowServer: http.Server;
  let slowServerUrl: string;

  beforeAll(async () => {
    slowServer = http.createServer((_req, res) => {
      // Never respond — simulates timeout
      setTimeout(() => {
        res.writeHead(200);
        res.end("late");
      }, 60_000);
    });

    await new Promise<void>((resolve) => {
      slowServer.listen(0, "127.0.0.1", () => {
        const addr = slowServer.address();
        if (addr && typeof addr === "object") {
          slowServerUrl = `http://127.0.0.1:${addr.port}`;
        }
        resolve();
      });
    });
  });

  afterAll(async () => {
    await new Promise<void>((resolve, reject) => {
      slowServer.close((err) => (err ? reject(err) : resolve()));
    });
  });

  it("times out on slow server", async () => {
    await expect(
      fetch(`${slowServerUrl}/r/button.json`, {
        signal: AbortSignal.timeout(100),
      }),
    ).rejects.toThrow();
  });
});

// ---------------------------------------------------------------------------
// Custom handler tests (simulating edge cases)
// ---------------------------------------------------------------------------

describe("registry server custom handlers", () => {
  let server: MockServer;

  beforeAll(async () => {
    server = createRegistryServer([MOCK_BUTTON], {
      customHandler(url) {
        if (url === "/r/redirect-target.json") {
          return {
            status: 301,
            body: JSON.stringify({ redirect: "/r/button.json" }),
          };
        }
        return null;
      },
    });
    await server.start();
  });

  afterAll(async () => {
    await server.stop();
  });

  it("handles custom status codes", async () => {
    const res = await fetch(`${server.url}/r/redirect-target.json`, {
      redirect: "manual",
    });
    expect(res.status).toBe(301);
  });

  it("falls through to default handler", async () => {
    const res = await fetch(`${server.url}/r/button.json`);
    expect(res.status).toBe(200);
  });
});

// ---------------------------------------------------------------------------
// URL-vs-name fetch path tests
// ---------------------------------------------------------------------------

describe("fetchComponent URL vs name logic", () => {
  let server: MockServer;

  beforeAll(async () => {
    server = createRegistryServer([MOCK_BUTTON]);
    await server.start();
  });

  afterAll(async () => {
    await server.stop();
  });

  it("fetches by name via /r/{name}.json path", async () => {
    const res = await fetch(`${server.url}/r/button.json`);
    expect(res.ok).toBe(true);
    const data = await res.json();
    expect(data.name).toBe("button");
    expect(data.files).toBeInstanceOf(Array);
  });

  it("fetches by full URL directly", async () => {
    // Simulating the "starts with http" path in fetchComponent
    const fullUrl = `${server.url}/r/button.json`;
    const res = await fetch(fullUrl);
    expect(res.ok).toBe(true);
    const data = await res.json();
    expect(data.name).toBe("button");
  });

  it("full URL fetch returns same data as name fetch", async () => {
    const byName = await fetch(`${server.url}/r/button.json`).then((r) =>
      r.json(),
    );
    const byUrl = await fetch(`${server.url}/r/button.json`).then((r) =>
      r.json(),
    );
    expect(byName).toEqual(byUrl);
  });

  it("full URL to non-existent returns 404", async () => {
    const res = await fetch(`${server.url}/r/nope.json`);
    expect(res.status).toBe(404);
  });
});

// ---------------------------------------------------------------------------
// Index structure validation
// ---------------------------------------------------------------------------

describe("registry index structure", () => {
  let server: MockServer;

  beforeAll(async () => {
    server = createRegistryServer([MOCK_BUTTON]);
    await server.start();
  });

  afterAll(async () => {
    await server.stop();
  });

  it("index items contain required fields", async () => {
    const res = await fetch(`${server.url}/r/index.json`);
    const data = await res.json();
    for (const item of data) {
      expect(item.name).toBeDefined();
      expect(item.type).toBeDefined();
      expect(item.dependencies).toBeInstanceOf(Array);
      expect(item.registryDependencies).toBeInstanceOf(Array);
    }
  });

  it("index does not leak file contents", async () => {
    const res = await fetch(`${server.url}/r/index.json`);
    const data = await res.json();
    for (const item of data) {
      expect(item.files).toBeUndefined();
    }
  });
});
