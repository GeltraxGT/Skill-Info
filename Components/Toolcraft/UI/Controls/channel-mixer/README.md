# Channel Mixer (`channel-mixer`) — Toolcraft UI/Controls

Toolcraft UI control: Channel Mixer, from the starter kit's component templates.

- **Category:** UI/Controls
- **Library:** `@pixel-point/toolcraft@0.0.26` templates (MIT, Pixel Point)
- **Source:** https://www.npmjs.com/package/@pixel-point/toolcraft (tarball path `templates/ui/components/controls/channel-mixer`)
- **Fetched:** 2026-12-12 from the npm tarball
- **npm dependencies:** none beyond React
- **Internal imports:** `../channel-tabs`, `../control-types`, `../slider`, `./channel-mixer-control`
- **Exports:** `ChannelMixerControl`, `ChannelMixerControlProps`, `ChannelMixerValues`

## Install

Part of the Toolcraft starter templates. Scaffold an app with the upstream CLI (documented as text; not run by the pull script):

```bash
npx @pixel-point/toolcraft create my-tool
```

Or copy this folder into a React + Tailwind project and resolve the internal imports against the sibling UI folders and `../../_shared/` (hooks, lib/utils, styles).

## Usage

```tsx
import { /* Channel Mixer exports — see metadata.json */ } from "@/toolcraft/ui/components/controls/channel-mixer";
```

Exact exports are listed above and in `metadata.json`; the source in this folder is the reference.

## License

MIT, from `@pixel-point/toolcraft`. See the `LICENSE-Toolcraft.md` at the
library root. Files here are exact copies from the published tarball.
