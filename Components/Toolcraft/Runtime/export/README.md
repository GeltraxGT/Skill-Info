# Export (`export`) — Toolcraft Runtime

Toolcraft runtime module: Export (52 source files from templates/runtime, the canvas/control/export engine generated apps build on).

- **Category:** Runtime
- **Library:** `@pixel-point/toolcraft@0.0.26` templates (MIT, Pixel Point)
- **Source:** https://www.npmjs.com/package/@pixel-point/toolcraft (tarball path `templates/runtime/export`)
- **Fetched:** 2026-12-12 from the npm tarball
- **npm dependencies:** `mediabunny`, `vitest`
- **Internal imports:** `../composition/public-state`, `../index`, `../model-import/model-persistence-hydration-test-support`, `../modules/built-ins/image-export/image-export-module`, `../modules/built-ins/layers/layers-module`, `../modules/built-ins/media-source/media-source-module`, `../modules/built-ins/svg-export/svg-export-module`, `../modules/built-ins/timeline/timeline-module`, `../modules/built-ins/video-export/video-export-module`, `../modules/contract/module-definition`, `../rendering`, `../scene` …
- **Exports:** `TOOLCRAFT_FORBIDDEN_SVG_ELEMENTS`, `TOOLCRAFT_MAX_EXPORT_EDGE_PX`, `TOOLCRAFT_MAX_EXPORT_PIXELS`, `TOOLCRAFT_SVG_BACKGROUND_ATTRIBUTE`, `TOOLCRAFT_SVG_NAMESPACE`, `TOOLCRAFT_SVG_NON_RENDERING_CONTAINERS`, `TOOLCRAFT_SVG_PRODUCT_SCENE_ATTRIBUTE`, `TOOLCRAFT_SVG_VECTOR_PRIMITIVES`, `getToolcraftImageExportSize`, `getToolcraftRetinaExportPixelRatio`, `getToolcraftRetinaExportSize`, `getToolcraftVideoExportSize` …

## Install

Part of the Toolcraft runtime templates copied into generated apps. Scaffold with the upstream CLI (documented as text; not run here):

```bash
npx @pixel-point/toolcraft create my-tool
```

## Usage

```ts
import { /* Export exports */ } from "@/toolcraft/runtime/export";
```

This folder is the exact upstream tree (52 files); `index.ts` is the entry point where present.

## License

MIT, from `@pixel-point/toolcraft`. See the `LICENSE-Toolcraft.md` at the
library root. Files here are exact copies from the published tarball.
