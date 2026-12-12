import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const uiSourceEntry = fileURLToPath(
  new URL("../ui/src/index.ts", import.meta.url),
);

export default defineConfig({
  resolve: {
    alias: {
      "@prototyperco/ui": resolve(uiSourceEntry),
    },
  },
  test: {
    environment: "jsdom",
    testTimeout: 60_000,
    include: ["__tests__/**/*.test.{ts,tsx}"],
    setupFiles: ["__tests__/setup.ts"],
    coverage: {
      provider: "v8",
      include: [
        "src/core/**",
        "src/catalog/**",
        "src/ai-sdk/**",
        "src/server/**",
        "src/codegen/**",
      ],
      thresholds: {
        lines: 80,
      },
    },
  },
});
