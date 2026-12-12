# Composition (`composition`) — Toolcraft Runtime

Toolcraft runtime module: Composition (12 source files from templates/runtime, the canvas/control/export engine generated apps build on).

- **Category:** Runtime
- **Library:** `@pixel-point/toolcraft@0.0.26` templates (MIT, Pixel Point)
- **Source:** https://www.npmjs.com/package/@pixel-point/toolcraft (tarball path `templates/runtime/composition`)
- **Fetched:** 2026-12-12 from the npm tarball
- **npm dependencies:** `vitest`
- **Internal imports:** `../export/export-action-request`, `../model-import/worker/model-import-worker-client`, `../modules/built-in-catalog`, `../modules/built-ins/canvas-editing/declaration`, `../modules/built-ins/image-export/core/export-action`, `../modules/built-ins/image-export/declaration`, `../modules/built-ins/image-export/image-export-module`, `../modules/built-ins/layers/core/layers-commands`, `../modules/built-ins/layers/core/persistence`, `../modules/built-ins/layers/declaration`, `../modules/built-ins/masks/declaration`, `../modules/built-ins/media-source/core/persistence` …
- **Exports:** —

## Install

Part of the Toolcraft runtime templates copied into generated apps. Scaffold with the upstream CLI (documented as text; not run here):

```bash
npx @pixel-point/toolcraft create my-tool
```

## Usage

```ts
import { /* Composition exports */ } from "@/toolcraft/runtime/composition";
```

This folder is the exact upstream tree (12 files); `index.ts` is the entry point where present.

## License

MIT, from `@pixel-point/toolcraft`. See the `LICENSE-Toolcraft.md` at the
library root. Files here are exact copies from the published tarball.
