# Sticky Note Polaroid Frame (`sticky-note-polaroid-frame`)

Polaroid-style frame with a paper-clipped sticky note overlay — pass noteHeader, noteBody, noteFooter, and any image or video as children.

- **Category:** Frames
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/frames/sticky-note-polaroid-frame.tsx
- **Live catalog:** https://opensourceui.in/components/sticky-note-polaroid-frame
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `StickyNotePolaroidFrame`, `StickyNotePolaroidFrameProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `sticky-note-polaroid-frame.tsx` from this folder into
your project (upstream path `components/frames/sticky-note-polaroid-frame.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { StickyNotePolaroidFrame } from "@/components/frames/sticky-note-polaroid-frame";

<StickyNotePolaroidFrame noteBody="open studio this weekend" noteFooter="details @bidyut.cc"><img src="/photo.jpg" alt="" /></StickyNotePolaroidFrame>
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
