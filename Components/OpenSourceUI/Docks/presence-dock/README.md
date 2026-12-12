# Presence Dock (`presence-dock`)

Collaborator presence dock with MacDock-sized avatar tiles and expandable member list.

- **Category:** Docks
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/docks/presence-dock.tsx
- **Live catalog:** https://opensourceui.in/components/presence-dock
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `PresenceDock`, `PresenceDockPerson`, `PresenceDockProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `presence-dock.tsx` from this folder into
your project (upstream path `components/docks/presence-dock.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { PresenceDock } from "@/components/docks/presence-dock";

<PresenceDock maxVisible={3} onSelect={(id) => console.log(id)} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
