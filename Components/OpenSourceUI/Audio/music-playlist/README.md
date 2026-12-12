# Music Playlist (`music-playlist`)

Playlist card with cover, header stats, and a track list where each row toggles play independently. One component, full playlist UI.

- **Category:** Audio
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/audio/music-playlist-card.tsx
- **Live catalog:** https://opensourceui.in/components/music-playlist
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`, `next`
- **Internal imports:** `@/lib/cn`
- **Exports:** `MusicPlaylistCard`, `MusicPlaylistCardProps`, `PlaylistTrack`

## Install

OpenSourceUI is copy-paste, not a package: copy `music-playlist-card.tsx` from this folder into
your project (upstream path `components/audio/music-playlist-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { MusicPlaylistCard } from "@/components/audio/music-playlist-card";

<MusicPlaylistCard />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
