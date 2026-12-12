# Slider (`slider`) — Toolcraft UI/Primitives

Toolcraft UI primitive: Slider, from the starter kit's component templates.

- **Category:** UI/Primitives
- **Library:** `@pixel-point/toolcraft@0.0.26` templates (MIT, Pixel Point)
- **Source:** https://www.npmjs.com/package/@pixel-point/toolcraft (tarball path `templates/ui/components/primitives/slider`)
- **Fetched:** 2026-12-12 from the npm tarball
- **npm dependencies:** `@base-ui/react`
- **Internal imports:** `../../../lib/utils`, `../browser-transport`, `./slider`, `./slider-discrete-state`, `./slider-interaction`, `./slider-marker-policy`, `./slider-parts`, `./slider-pointer-dragging`, `./slider-reset`, `./slider-runtime`, `./slider-types`, `./slider-value`
- **Exports:** `Slider`, `SliderControlContent`, `SliderFill`, `SliderFocusEvent`, `SliderFocusEventHandler`, `SliderInteractionChangeDetails`, `SliderInteractionProvider`, `SliderMarkers`, `SliderPointerEvent`, `SliderPointerEventHandler`, `SliderProps`, `SliderRuntimeValue` …

## Install

Part of the Toolcraft starter templates. Scaffold an app with the upstream CLI (documented as text; not run by the pull script):

```bash
npx @pixel-point/toolcraft create my-tool
```

Or copy this folder into a React + Tailwind project and resolve the internal imports against the sibling UI folders and `../../_shared/` (hooks, lib/utils, styles).

## Usage

```tsx
import { /* Slider exports — see metadata.json */ } from "@/toolcraft/ui/components/primitives/slider";
```

Exact exports are listed above and in `metadata.json`; the source in this folder is the reference.

## License

MIT, from `@pixel-point/toolcraft`. See the `LICENSE-Toolcraft.md` at the
library root. Files here are exact copies from the published tarball.
