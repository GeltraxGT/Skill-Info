# Home (`mac-dock`)

Frosted macOS-style app dock with smooth hover lift, tooltips, and brand icons — Tailwind-only, no motion library.

- **Category:** Docks
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/docks/mac-dock.tsx
- **Live catalog:** https://opensourceui.in/components/mac-dock
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `next`
- **Internal imports:** `./Icons`, `@/lib/cn`
- **Exports:** `MacDock`, `MacDockItem`, `MacDockProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `mac-dock.tsx` from this folder into
your project (upstream path `components/docks/mac-dock.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { MacDock } from "@/components/docks/mac-dock";

<MacDock items={[{ title: "Home", href: "/", icon: <Home className="size-full" /> }]} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
