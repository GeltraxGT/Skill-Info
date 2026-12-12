# File Drop (`file-drop`) — Toolcraft UI/Controls

Toolcraft UI control: File Drop, from the starter kit's component templates.

- **Category:** UI/Controls
- **Library:** `@pixel-point/toolcraft@0.0.26` templates (MIT, Pixel Point)
- **Source:** https://www.npmjs.com/package/@pixel-point/toolcraft (tarball path `templates/ui/components/controls/file-drop`)
- **Fetched:** 2026-12-12 from the npm tarball
- **npm dependencies:** `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@phosphor-icons/react`, `@testing-library/react`, `vitest`
- **Internal imports:** `../../../lib/utils`, `../../primitives`, `../../primitives/browser-transport`, `../../primitives/sanitize-composed-host-props`, `../actions/actions-control`, `../collection-actions`, `./file-drop-collection-control`, `./file-drop-control`, `./file-drop-empty-state`, `./file-drop-file-list`, `./file-drop-folder-input`, `./file-drop-image-grid` …
- **Exports:** `FileDropAssetKind`, `FileDropCollectionActions`, `FileDropCollectionControl`, `FileDropControl`, `FileDropControlProps`, `FileDropEmptyState`, `FileDropFileList`, `FileDropFolderInput`, `FileDropImageGrid`, `FileDropImageSize`, `FileDropImageTransform`, `FileDropImageTransformOperation` …

## Install

Part of the Toolcraft starter templates. Scaffold an app with the upstream CLI (documented as text; not run by the pull script):

```bash
npx @pixel-point/toolcraft create my-tool
```

Or copy this folder into a React + Tailwind project and resolve the internal imports against the sibling UI folders and `../../_shared/` (hooks, lib/utils, styles).

## Usage

```tsx
import { /* File Drop exports — see metadata.json */ } from "@/toolcraft/ui/components/controls/file-drop";
```

Exact exports are listed above and in `metadata.json`; the source in this folder is the reference.

## License

MIT, from `@pixel-point/toolcraft`. See the `LICENSE-Toolcraft.md` at the
library root. Files here are exact copies from the published tarball.
