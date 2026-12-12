import { defineConfig } from "tsup";

export default defineConfig({
  entry: [
    "src/index.ts",
    "src/core/index.ts",
    "src/react/index.ts",
    "src/catalog/index.ts",
    "src/components/index.ts",
    "src/codegen/index.ts",
    "src/server/index.ts",
    "src/ai-sdk/index.ts",
  ],
  format: ["cjs", "esm"],
  dts: true,
  sourcemap: true,
  clean: true,
  external: ["react", "react-dom", "zod", "ai", "lucide-react"],
});
