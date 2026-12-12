import { defineConfig } from "tsup";

export default defineConfig([
  // Client entry — needs "use client" banner for App Router
  // treeshake disabled so Rollup doesn't strip the directive
  {
    entry: ["src/client.ts"],
    format: ["esm"],
    dts: true,
    target: "es2022",
    clean: true,
    sourcemap: true,
    banner: { js: '"use client";' },
  },
  // Server + barrel entries — no "use client"
  {
    entry: ["src/index.ts", "src/server.ts"],
    format: ["esm"],
    dts: true,
    target: "es2022",
    sourcemap: true,
    treeshake: true,
  },
]);
