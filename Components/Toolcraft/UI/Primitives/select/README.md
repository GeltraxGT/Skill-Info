# Select (`select`) — Toolcraft UI/Primitives

Toolcraft UI primitive: Select, from the starter kit's component templates.

- **Category:** UI/Primitives
- **Library:** `@pixel-point/toolcraft@0.0.26` templates (MIT, Pixel Point)
- **Source:** https://www.npmjs.com/package/@pixel-point/toolcraft (tarball path `templates/ui/components/primitives/select`)
- **Fetched:** 2026-12-12 from the npm tarball
- **npm dependencies:** `@base-ui/react`, `@phosphor-icons/react`, `class-variance-authority`
- **Internal imports:** `../../lib/control-outline`, `../../lib/utils`, `./portal-layer-context`, `./primitive-arrow-icon`, `./scroll-fade`, `./selection-state`, `./use-overflow-title`
- **Exports:** `Select`, `SelectContent`, `SelectGroup`, `SelectItem`, `SelectLabel`, `SelectScrollDownButton`, `SelectScrollUpButton`, `SelectSeparator`, `SelectTrigger`, `SelectTriggerButton`, `SelectValue`

## Install

Part of the Toolcraft starter templates. Scaffold an app with the upstream CLI (documented as text; not run by the pull script):

```bash
npx @pixel-point/toolcraft create my-tool
```

Or copy this folder into a React + Tailwind project and resolve the internal imports against the sibling UI folders and `../../_shared/` (hooks, lib/utils, styles).

## Usage

```tsx
import { /* Select exports — see metadata.json */ } from "@/toolcraft/ui/components/primitives/select";
```

Exact exports are listed above and in `metadata.json`; the source in this folder is the reference.

## License

MIT, from `@pixel-point/toolcraft`. See the `LICENSE-Toolcraft.md` at the
library root. Files here are exact copies from the published tarball.
