# Now Playing Bar (`now-playing-bar`)

Compact dark player bar with artwork, track info, transport controls, and a scrubber. The footer bar every music app eventually needs.

- **Category:** Audio
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/audio/now-playing-bar.tsx
- **Live catalog:** https://opensourceui.in/components/now-playing-bar
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`, `next`
- **Internal imports:** `@/lib/cn`
- **Exports:** `NowPlayingBar`, `NowPlayingBarProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `now-playing-bar.tsx` from this folder into
your project (upstream path `components/audio/now-playing-bar.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { NowPlayingBar } from "@/components/audio/now-playing-bar";

<NowPlayingBar />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
