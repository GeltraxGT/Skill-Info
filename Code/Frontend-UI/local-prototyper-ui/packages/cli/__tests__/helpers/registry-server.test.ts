import { describe, it, expect, afterEach } from "vitest";
import {
  createRegistryServer,
  configureRegistries,
  type MockRegistryItem,
  type MockServer,
} from "./registry-server.js";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const SAMPLE_ITEMS: MockRegistryItem[] = [
  {
    name: "button",
    type: "registry:ui",
    description: "A button component",
    dependencies: ["@base-ui/react"],
    devDependencies: [],
    registryDependencies: [],
    files: [
      {
        path: "registry/ui/button.tsx",
        type: "registry:ui",
        content: "export function Button() { return <button>Click</button>; }",
      },
    ],
    category: "actions",
  },
  {
    name: "input",
    type: "registry:ui",
    description: "An input component",
    dependencies: ["@base-ui/react"],
    devDependencies: [],
    registryDependencies: [],
    files: [
      {
        path: "registry/ui/input.tsx",
        type: "registry:ui",
        content: "export function Input() { return <input />; }",
      },
    ],
    category: "forms",
  },
];

describe("registry-server", () => {
  const servers: MockServer[] = [];

  afterEach(async () => {
    await Promise.all(servers.map((s) => s.stop()));
    servers.length = 0;
  });

  function trackServer(server: MockServer): MockServer {
    servers.push(server);
    return server;
  }

  it("starts and stops cleanly", async () => {
    const server = trackServer(createRegistryServer(SAMPLE_ITEMS));
    await server.start();
    expect(server.url).toMatch(/^http:\/\/127\.0\.0\.1:\d+$/);
    await server.stop();
    servers.length = 0; // already stopped
  });

  it("serves index at /{path}/index", async () => {
    const server = trackServer(createRegistryServer(SAMPLE_ITEMS));
    await server.start();

    const res = await fetch(`${server.url}/r/index.json`);
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data).toHaveLength(2);
    expect(data[0].name).toBe("button");
    expect(data[1].name).toBe("input");
  });

  it("serves individual items at /{path}/{name}", async () => {
    const server = trackServer(createRegistryServer(SAMPLE_ITEMS));
    await server.start();

    const res = await fetch(`${server.url}/r/button.json`);
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data.name).toBe("button");
    expect(data.files).toHaveLength(1);
    expect(data.files[0].content).toContain("Button");
  });

  it("serves items without .json extension", async () => {
    const server = trackServer(createRegistryServer(SAMPLE_ITEMS));
    await server.start();

    const res = await fetch(`${server.url}/r/button`);
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data.name).toBe("button");
  });

  it("returns 404 for missing items", async () => {
    const server = trackServer(createRegistryServer(SAMPLE_ITEMS));
    await server.start();

    const res = await fetch(`${server.url}/r/nonexistent.json`);
    expect(res.status).toBe(404);

    const data = await res.json();
    expect(data.error).toBe("Item not found");
  });

  it("returns 404 for unknown paths", async () => {
    const server = trackServer(createRegistryServer(SAMPLE_ITEMS));
    await server.start();

    const res = await fetch(`${server.url}/unknown/path`);
    expect(res.status).toBe(404);
  });

  it("uses custom basePath", async () => {
    const server = trackServer(
      createRegistryServer(SAMPLE_ITEMS, { path: "/custom" }),
    );
    await server.start();

    const res = await fetch(`${server.url}/custom/button.json`);
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data.name).toBe("button");

    // Original /r/ path should 404
    const res2 = await fetch(`${server.url}/r/button.json`);
    expect(res2.status).toBe(404);
  });

  describe("bearer auth", () => {
    it("returns 200 with correct bearer token", async () => {
      const server = trackServer(
        createRegistryServer(SAMPLE_ITEMS, { authToken: "secret123" }),
      );
      await server.start();

      const res = await fetch(`${server.url}/bearer/r/button.json`, {
        headers: { Authorization: "Bearer secret123" },
      });
      expect(res.status).toBe(200);

      const data = await res.json();
      expect(data.name).toBe("button");
    });

    it("returns 401 with wrong bearer token", async () => {
      const server = trackServer(
        createRegistryServer(SAMPLE_ITEMS, { authToken: "secret123" }),
      );
      await server.start();

      const res = await fetch(`${server.url}/bearer/r/button.json`, {
        headers: { Authorization: "Bearer wrong-token" },
      });
      expect(res.status).toBe(401);

      const data = await res.json();
      expect(data.error).toBe("Unauthorized");
    });

    it("returns 401 with missing bearer token", async () => {
      const server = trackServer(
        createRegistryServer(SAMPLE_ITEMS, { authToken: "secret123" }),
      );
      await server.start();

      const res = await fetch(`${server.url}/bearer/r/button.json`);
      expect(res.status).toBe(401);
    });
  });

  describe("api-key auth", () => {
    it("returns 200 with correct API key", async () => {
      const server = trackServer(
        createRegistryServer(SAMPLE_ITEMS, { authToken: "key-abc" }),
      );
      await server.start();

      const res = await fetch(`${server.url}/api-key/r/button.json`, {
        headers: { "x-api-key": "key-abc" },
      });
      expect(res.status).toBe(200);

      const data = await res.json();
      expect(data.name).toBe("button");
    });

    it("returns 401 with wrong API key", async () => {
      const server = trackServer(
        createRegistryServer(SAMPLE_ITEMS, { authToken: "key-abc" }),
      );
      await server.start();

      const res = await fetch(`${server.url}/api-key/r/button.json`, {
        headers: { "x-api-key": "wrong-key" },
      });
      expect(res.status).toBe(401);
    });
  });

  describe("query param auth", () => {
    it("returns 200 with correct query param token", async () => {
      const server = trackServer(
        createRegistryServer(SAMPLE_ITEMS, { authToken: "tok-xyz" }),
      );
      await server.start();

      const res = await fetch(
        `${server.url}/params/r/button.json?token=tok-xyz`,
      );
      expect(res.status).toBe(200);

      const data = await res.json();
      expect(data.name).toBe("button");
    });

    it("returns 401 with wrong query param token", async () => {
      const server = trackServer(
        createRegistryServer(SAMPLE_ITEMS, { authToken: "tok-xyz" }),
      );
      await server.start();

      const res = await fetch(`${server.url}/params/r/button.json?token=wrong`);
      expect(res.status).toBe(401);
    });
  });

  it("supports multiple concurrent servers on different ports", async () => {
    const server1 = trackServer(
      createRegistryServer([SAMPLE_ITEMS[0]], { port: 0 }),
    );
    const server2 = trackServer(
      createRegistryServer([SAMPLE_ITEMS[1]], { port: 0 }),
    );

    await Promise.all([server1.start(), server2.start()]);

    // Different URLs
    expect(server1.url).not.toBe(server2.url);

    // Server1 has button, not input
    const res1 = await fetch(`${server1.url}/r/button.json`);
    expect(res1.status).toBe(200);
    const res1b = await fetch(`${server1.url}/r/input.json`);
    expect(res1b.status).toBe(404);

    // Server2 has input, not button
    const res2 = await fetch(`${server2.url}/r/input.json`);
    expect(res2.status).toBe(200);
    const res2b = await fetch(`${server2.url}/r/button.json`);
    expect(res2b.status).toBe(404);
  });

  it("serves components-manifest.json", async () => {
    const server = trackServer(createRegistryServer(SAMPLE_ITEMS));
    await server.start();

    const res = await fetch(`${server.url}/components-manifest.json`);
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data.$version).toBe("1.0");
    expect(data.components.button).toBeDefined();
    expect(data.components.button.name).toBe("button");
  });

  it("returns 404 for manifest when disableManifest is set", async () => {
    const server = trackServer(
      createRegistryServer(SAMPLE_ITEMS, { disableManifest: true }),
    );
    await server.start();

    const res = await fetch(`${server.url}/components-manifest.json`);
    expect(res.status).toBe(404);
  });
});

describe("configureRegistries", () => {
  let tmpDir: string;

  afterEach(() => {
    if (tmpDir && fs.existsSync(tmpDir)) {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it("creates prototyper.json with given payload", () => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "conf-reg-"));

    configureRegistries(tmpDir, {
      $version: "1.0",
      aliases: { proto: "@/components/proto" },
    });

    const config = JSON.parse(
      fs.readFileSync(path.join(tmpDir, "prototyper.json"), "utf8"),
    );
    expect(config.$version).toBe("1.0");
    expect(config.aliases.proto).toBe("@/components/proto");
  });

  it("merges with existing prototyper.json", () => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "conf-reg-"));

    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      JSON.stringify({ $version: "1.0", existing: true }),
    );

    configureRegistries(tmpDir, { tailwind: { css: "app/globals.css" } });

    const config = JSON.parse(
      fs.readFileSync(path.join(tmpDir, "prototyper.json"), "utf8"),
    );
    expect(config.$version).toBe("1.0");
    expect(config.existing).toBe(true);
    expect(config.tailwind.css).toBe("app/globals.css");
  });
});
