# Model Import (`model-import`) — Toolcraft Runtime

Toolcraft runtime module: Model Import (210 source files from templates/runtime, the canvas/control/export engine generated apps build on).

- **Category:** Runtime
- **Library:** `@pixel-point/toolcraft@0.0.26` templates (MIT, Pixel Point)
- **Source:** https://www.npmjs.com/package/@pixel-point/toolcraft (tarball path `templates/runtime/model-import`)
- **Fetched:** 2026-12-12 from the npm tarball
- **npm dependencies:** `));
    const detachedSource = new Uint8Array([9, 8, 7]).buffer;
    const attemptedRequest = importRequest(`, `);

    completeDecode(worker, worker.posts[0]!.message);
    await expect(active).resolves.toMatchObject({ kind: `, `,
      kind: `, `,
      new Uint8Array([1, 2, 3, 4]).buffer,
    );
    attemptedRequest.limits = {
      ...TOOLCRAFT_DEFAULT_MODEL_IMPORT_LIMITS,
      maxSourceBytes: 3,
    };

    const attempted = client.importModel(attemptedRequest);

    await expect(attempted).resolves.toMatchObject({
      feedback: { code: `, `, () => {
    const base = {
      assetKind: `, `, detachedSource);
    detach(detachedSource);
    let attempted!: ReturnType<typeof client.importModel>;

    expect(() => {
      attempted = client.importModel(attemptedRequest);
    }).not.toThrow();

    await expect(attempted).resolves.toMatchObject({
      feedback: { code: `, `@gltf-transform/core`, `@gltf-transform/extensions`, `fflate`, `meshoptimizer`, `node:crypto`, `node:fs`, `node:os`, `node:path`, `node:url`, `node:vm`, `three`, `vite`, `vitest`
- **Internal imports:** `../../schema/types`, `../../source-assets/source-asset-types`, `../canonical/model-appearance-data-uri`, `../canonical/model-appearance-image`, `../canonical/model-appearance-resource`, `../canonical/model-document`, `../canonical/model-document-codec`, `../canonical/model-document-digest`, `../canonical/model-document-test-support`, `../canonical/model-document-validation`, `../canonical/sha256`, `../composition/public-state` …
- **Exports:** `TOOLCRAFT_ADVERTISED_MODEL_FORMATS`, `TOOLCRAFT_GLTF_ADAPTER_VERSION`, `TOOLCRAFT_GLTF_GEOMETRY_DECODER_VERSION`, `TOOLCRAFT_MODEL_DOCUMENT_CONTENT_TYPE`, `TOOLCRAFT_MODEL_FILE_DROP_ACCEPT`, `TOOLCRAFT_MODEL_REPAIR_PLAN_CONTENT_TYPE`, `TOOLCRAFT_MODEL_ROOT_EXTENSIONS`, `TOOLCRAFT_MODEL_SOURCE_BUNDLE_DESCRIPTOR_CONTENT_TYPE`, `TOOLCRAFT_MODEL_SOURCE_BUNDLE_DESCRIPTOR_MAX_BYTES`, `TOOLCRAFT_MODEL_TOPOLOGY_ANALYZER_VERSION`, `TOOLCRAFT_PRODUCTION_GEOMETRY_DECODER_VERSIONS`, `TOOLCRAFT_PRODUCTION_MODEL_FORMAT_ADAPTER_REGISTRY` …

## Install

Part of the Toolcraft runtime templates copied into generated apps. Scaffold with the upstream CLI (documented as text; not run here):

```bash
npx @pixel-point/toolcraft create my-tool
```

## Usage

```ts
import { /* Model Import exports */ } from "@/toolcraft/runtime/model-import";
```

This folder is the exact upstream tree (210 files); `index.ts` is the entry point where present.

## License

MIT, from `@pixel-point/toolcraft`. See the `LICENSE-Toolcraft.md` at the
library root. Files here are exact copies from the published tarball.
