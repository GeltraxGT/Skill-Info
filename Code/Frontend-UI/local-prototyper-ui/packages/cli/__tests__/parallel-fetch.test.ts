import { describe, it, expect, beforeAll, afterAll } from "vitest";
import http from "node:http";

/**
 * Benchmark-style test verifying that parallel fetching is actually faster
 * than sequential fetching. Uses a mock server with simulated latency.
 */

const SIMULATED_DELAY_MS = 50;
const COMPONENT_COUNT = 10;
const MAX_CONCURRENCY = 6;

let server: http.Server;
let serverUrl: string;

beforeAll(async () => {
  server = http.createServer((req, res) => {
    const url = req.url ?? "/";
    const match = url.match(/^\/r\/(.+)\.json$/);

    if (match) {
      // Simulate network latency
      setTimeout(() => {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            name: match[1],
            type: "registry:ui",
            files: [
              {
                path: `ui/${match[1]}.tsx`,
                type: "registry:ui",
                content: "export {}",
              },
            ],
            dependencies: [],
            registryDependencies: [],
          }),
        );
      }, SIMULATED_DELAY_MS);
      return;
    }

    res.writeHead(404);
    res.end();
  });

  await new Promise<void>((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      if (addr && typeof addr === "object") {
        serverUrl = `http://127.0.0.1:${addr.port}`;
      }
      resolve();
    });
  });
});

afterAll(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((err) => (err ? reject(err) : resolve()));
  });
});

const componentNames = Array.from(
  { length: COMPONENT_COUNT },
  (_, i) => `component-${i}`,
);

async function fetchSequential(names: string[]): Promise<void> {
  for (const name of names) {
    const res = await fetch(`${serverUrl}/r/${name}.json`);
    await res.json();
  }
}

async function fetchParallel(names: string[]): Promise<void> {
  for (let i = 0; i < names.length; i += MAX_CONCURRENCY) {
    const chunk = names.slice(i, i + MAX_CONCURRENCY);
    await Promise.allSettled(
      chunk.map(async (name) => {
        const res = await fetch(`${serverUrl}/r/${name}.json`);
        return res.json();
      }),
    );
  }
}

describe("parallel fetch performance", () => {
  it("parallel fetch completes faster than sequential", async () => {
    // Sequential: 10 x 50ms = ~500ms minimum
    const seqStart = performance.now();
    await fetchSequential(componentNames);
    const seqTime = performance.now() - seqStart;

    // Parallel (concurrency 6): ceil(10/6) = 2 rounds x 50ms = ~100ms minimum
    const parStart = performance.now();
    await fetchParallel(componentNames);
    const parTime = performance.now() - parStart;

    // Sequential should take > 400ms (10 x 50ms with some tolerance)
    expect(seqTime).toBeGreaterThan(400);

    // Parallel should take < 200ms (2 rounds of 50ms with generous tolerance)
    expect(parTime).toBeLessThan(200);

    // Parallel should be at least 2x faster
    expect(parTime).toBeLessThan(seqTime / 2);
  });

  it("all components are fetched correctly in parallel", async () => {
    const results: string[] = [];

    for (let i = 0; i < componentNames.length; i += MAX_CONCURRENCY) {
      const chunk = componentNames.slice(i, i + MAX_CONCURRENCY);
      const settled = await Promise.allSettled(
        chunk.map(async (name) => {
          const res = await fetch(`${serverUrl}/r/${name}.json`);
          return res.json();
        }),
      );
      for (const result of settled) {
        if (result.status === "fulfilled") {
          results.push(result.value.name);
        }
      }
    }

    expect(results.sort()).toEqual(componentNames.sort());
  });
});
