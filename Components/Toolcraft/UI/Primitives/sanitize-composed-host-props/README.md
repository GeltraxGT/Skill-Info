# Sanitize Composed Host Props (`sanitize-composed-host-props`) — Toolcraft UI/Primitives

Toolcraft UI primitive: Sanitize Composed Host Props, from the starter kit's component templates.

- **Category:** UI/Primitives
- **Library:** `@pixel-point/toolcraft@0.0.26` templates (MIT, Pixel Point)
- **Source:** https://www.npmjs.com/package/@pixel-point/toolcraft (tarball path `templates/ui/components/primitives/sanitize-composed-host-props`)
- **Fetched:** 2026-12-12 from the npm tarball
- **npm dependencies:** `vitest`
- **Internal imports:** `./composed-host-blocked-props.json`, `./sanitize-composed-host-props`
- **Exports:** `SafeComposedHostElementProps`, `SafeComposedHostProps`, `SafeInteractionHostProps`, `sanitizeComposedHostProps`, `sanitizeInteractionHostProps`

## Install

Part of the Toolcraft starter templates. Scaffold an app with the upstream CLI (documented as text; not run by the pull script):

```bash
npx @pixel-point/toolcraft create my-tool
```

Or copy this folder into a React + Tailwind project and resolve the internal imports against the sibling UI folders and `../../_shared/` (hooks, lib/utils, styles).

## Usage

```tsx
import { /* Sanitize Composed Host Props exports — see metadata.json */ } from "@/toolcraft/ui/components/primitives/sanitize-composed-host-props";
```

Exact exports are listed above and in `metadata.json`; the source in this folder is the reference.

## License

MIT, from `@pixel-point/toolcraft`. See the `LICENSE-Toolcraft.md` at the
library root. Files here are exact copies from the published tarball.
