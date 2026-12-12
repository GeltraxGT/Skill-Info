import fs from "node:fs";
import http from "node:http";
import path from "node:path";

export interface MockRegistryFile {
  path: string;
  type: string;
  content: string;
  target?: string;
}

export interface MockRegistryItem {
  name: string;
  type: string;
  description?: string;
  dependencies: string[];
  devDependencies: string[];
  registryDependencies: string[];
  files: MockRegistryFile[];
  category?: string;
}

interface RegistryServerOptions {
  port?: number;
  path?: string;
  /** Custom handler for specific paths — return null to fall through to default. */
  customHandler?: (url: string) => { status: number; body: string } | null;
  /** When true, /components-manifest.json returns 404 (for testing fallback) */
  disableManifest?: boolean;
  /** Auth token for Bearer/API-key/query-param auth routes */
  authToken?: string;
}

export interface MockServer {
  url: string;
  start(): Promise<void>;
  stop(): Promise<void>;
}

/**
 * Create a mock registry HTTP server that serves component JSON.
 *
 * Auth schemes (active when `authToken` is set):
 * - URLs containing `/bearer/` require `Authorization: Bearer <token>` header
 * - URLs containing `/api-key/` require `x-api-key: <token>` header
 * - URLs containing `/params/` require `?token=<token>` query param
 */
export function createRegistryServer(
  items: MockRegistryItem[],
  options?: RegistryServerOptions,
): MockServer {
  const port = options?.port ?? 0; // 0 = OS-assigned
  const basePath = options?.path ?? "/r";
  const authToken = options?.authToken;

  const index = items.map((item) => ({
    name: item.name,
    type: item.type,
    description: item.description ?? "",
    category: item.category ?? "",
    dependencies: item.dependencies,
    devDependencies: item.devDependencies ?? [],
    registryDependencies: item.registryDependencies,
  }));

  const itemMap = new Map(items.map((item) => [item.name, item]));

  // Build components-manifest.json
  const manifest: Record<string, unknown> = {
    $version: "1.0",
    generated: new Date().toISOString(),
    components: Object.fromEntries(
      items.map((item) => [
        item.name,
        {
          name: item.name,
          title: item.name.charAt(0).toUpperCase() + item.name.slice(1),
          description: item.description ?? "",
          category: item.category ?? "",
          dependencies: item.dependencies,
          registryDependencies: item.registryDependencies,
          files: item.files.map((f) => ({ path: f.path, type: f.type })),
        },
      ]),
    ),
  };

  let resolvedUrl = "";

  function unauthorized(res: http.ServerResponse): void {
    res.writeHead(401, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Unauthorized" }));
  }

  function checkAuth(req: http.IncomingMessage, url: string): boolean {
    if (!authToken) return true;

    // Bearer auth
    if (url.includes("/bearer/")) {
      const authHeader = req.headers["authorization"];
      return authHeader === `Bearer ${authToken}`;
    }

    // API key auth
    if (url.includes("/api-key/")) {
      const apiKey = req.headers["x-api-key"];
      return apiKey === authToken;
    }

    // Query param auth
    if (url.includes("/params/")) {
      const parsed = new URL(url, "http://localhost");
      return parsed.searchParams.get("token") === authToken;
    }

    // No auth required for other paths
    return true;
  }

  const server = http.createServer((req, res) => {
    const url = req.url ?? "/";

    // Custom handler
    if (options?.customHandler) {
      const custom = options.customHandler(url);
      if (custom) {
        res.writeHead(custom.status, { "Content-Type": "application/json" });
        res.end(custom.body);
        return;
      }
    }

    // Auth check
    if (!checkAuth(req, url)) {
      unauthorized(res);
      return;
    }

    // Strip auth path segments for routing
    const routeUrl = url
      .replace(/\/bearer\//, "/")
      .replace(/\/api-key\//, "/")
      .replace(/\/params\//, "/")
      .replace(/\?.*$/, ""); // strip query params for routing

    // Manifest endpoint
    if (routeUrl === "/components-manifest.json") {
      if (options?.disableManifest) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Not found" }));
        return;
      }
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(manifest));
      return;
    }

    // Strip .json extension for routing
    const cleanUrl = routeUrl.replace(/\.json$/, "");

    // Index endpoint
    const escapedBasePath = basePath.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (cleanUrl === `${basePath}/index`) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(index));
      return;
    }

    // Individual component endpoint
    const match = cleanUrl.match(new RegExp(`^${escapedBasePath}/([\\w-]+)$`));
    if (match) {
      const name = match[1];
      const item = itemMap.get(name);
      if (item) {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(item));
        return;
      }
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Item not found" }));
      return;
    }

    // Fallback 404
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not found" }));
  });

  return {
    get url() {
      return resolvedUrl;
    },
    start() {
      return new Promise<void>((resolve, reject) => {
        server.listen(port, "127.0.0.1", () => {
          const addr = server.address();
          if (addr && typeof addr === "object") {
            resolvedUrl = `http://127.0.0.1:${addr.port}`;
          }
          resolve();
        });
        server.on("error", reject);
      });
    },
    stop() {
      return new Promise<void>((resolve, reject) => {
        server.close((err) => (err ? reject(err) : resolve()));
      });
    },
  };
}

/**
 * Write registry configuration to a fixture's prototyper.json.
 */
export function configureRegistries(
  fixturePath: string,
  payload: Record<string, unknown>,
): void {
  const configPath = path.join(fixturePath, "prototyper.json");

  let existing: Record<string, unknown> = {};
  try {
    existing = JSON.parse(fs.readFileSync(configPath, "utf8"));
  } catch {
    // No existing config, start fresh
  }

  const merged = { ...existing, ...payload };
  fs.writeFileSync(configPath, JSON.stringify(merged, null, 2) + "\n", "utf8");
}
