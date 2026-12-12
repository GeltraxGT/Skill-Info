# Gradient (`gradient`) — Toolcraft UI/Controls

Toolcraft UI control: Gradient, from the starter kit's component templates.

- **Category:** UI/Controls
- **Library:** `@pixel-point/toolcraft@0.0.26` templates (MIT, Pixel Point)
- **Source:** https://www.npmjs.com/package/@pixel-point/toolcraft (tarball path `templates/ui/components/controls/gradient`)
- **Fetched:** 2026-12-12 from the npm tarball
- **npm dependencies:** `@phosphor-icons/react`
- **Internal imports:** `../../../lib/utils`, `../../control-layout`, `../../primitives`, `../../primitives/browser-transport`, `../../primitives/selection-state`, `../color`, `../color/color-value-utils`, `../control-types`, `./gradient-control`, `./gradient-control-utils`, `./gradient-stop-list`, `./gradient-stops-controller` …
- **Exports:** `GradientControl`, `GradientControlProps`, `GradientStopsList`, `GradientStopsTrack`, `GradientToolbar`, `IndexedGradientStop`, `addGradientStop`, `formatColorInputValue`, `formatStopPosition`, `getGradientAngle`, `getGradientBackground`, `getGradientType` …

## Install

Part of the Toolcraft starter templates. Scaffold an app with the upstream CLI (documented as text; not run by the pull script):

```bash
npx @pixel-point/toolcraft create my-tool
```

Or copy this folder into a React + Tailwind project and resolve the internal imports against the sibling UI folders and `../../_shared/` (hooks, lib/utils, styles).

## Usage

```tsx
import { /* Gradient exports — see metadata.json */ } from "@/toolcraft/ui/components/controls/gradient";
```

Exact exports are listed above and in `metadata.json`; the source in this folder is the reference.

## License

MIT, from `@pixel-point/toolcraft`. See the `LICENSE-Toolcraft.md` at the
library root. Files here are exact copies from the published tarball.
