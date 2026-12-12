# Museum Placard (`museum-placard`)

Gallery exhibition label that flips to reveal curator notes and acquisition details. Art portfolios and culture sites love this interaction.

- **Category:** Gallery
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/gallery/museum-placard-card.tsx
- **Live catalog:** https://opensourceui.in/components/museum-placard
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `MuseumPlacardCard`, `MuseumPlacardCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `museum-placard-card.tsx` from this folder into
your project (upstream path `components/gallery/museum-placard-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { MuseumPlacardCard } from "@/components/gallery/museum-placard-card";

<MuseumPlacardCard artist="Name" title="Artwork title" year="2024" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
