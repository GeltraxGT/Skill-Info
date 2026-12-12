import { defineConfig } from "vitest/config";
import path from "path";
import fs from "fs";
import { createRequire } from "module";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const require = createRequire(import.meta.url);

// Resolve react to the same copy that react-dom uses (avoid dual-copy issues)
const reactDomDir = fs.realpathSync(
  path.dirname(require.resolve("react-dom/package.json")),
);
const sharedReactDir = path.resolve(reactDomDir, "../react");

export default defineConfig({
  plugins: [
    {
      name: "resolve-js-to-ts",
      enforce: "pre" as const,
      resolveId(source, importer) {
        // Handle .js → .ts/.tsx resolution for TypeScript source files
        // This is needed because the CLI uses .js extensions in imports
        // (TypeScript convention) but vitest under Node can't resolve them
        if (!source.endsWith(".js") || source.includes("node_modules")) return;

        // For relative imports, resolve from importer directory
        if (source.startsWith(".") && importer) {
          const dir = path.dirname(importer);
          const base = source.replace(/\.js$/, "");
          for (const ext of [".ts", ".tsx"]) {
            const candidate = path.resolve(dir, base + ext);
            if (fs.existsSync(candidate)) return candidate;
          }
        }
      },
    },
  ],
  resolve: {
    alias: {
      react: sharedReactDir,
      // Stub @opentui packages — they depend on .scm (tree-sitter) files
      // that Node.js cannot parse. Tests needing real OpenTUI are Bun-only.
      "@opentui/core": path.resolve(
        __dirname,
        "__tests__/helpers/opentui-stub.ts",
      ),
      "@opentui/react": path.resolve(
        __dirname,
        "__tests__/helpers/opentui-stub.ts",
      ),
    },
  },
  test: {
    environment: "node",
    include: ["__tests__/**/*.test.{ts,tsx}"],
    globalSetup: ["./__tests__/helpers/setup.ts"],
    testTimeout: 120_000,
    isolate: false,
    maxConcurrency: 4,
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: [
        "src/add.ts",
        "src/audit.ts",
        "src/bridge.ts",
        "src/browse.ts",
        "src/compose.ts",
        "src/diff.ts",
        "src/index.ts",
        "src/init.ts",
        "src/inspect.ts",
        "src/machine-mode-init.ts",
        "src/mcp.ts",
        "src/open-external.ts",
        "src/props.ts",
        "src/registry-init.ts",
        "src/scaffold.ts",
        "src/theme.ts",
        "src/update.ts",
      ],
      thresholds: {
        lines: 60,
      },
    },
  },
});
