# Instagram Post (`instagram-post`)

Full Instagram post layout — header, square image, action icons, like count, caption, and timestamp. Looks native, props for your content.

- **Category:** Socials
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/socials/instagram-post-card.tsx
- **Live catalog:** https://opensourceui.in/components/instagram-post
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`, `next`
- **Internal imports:** `@/lib/cn`
- **Exports:** `InstagramPostCard`, `InstagramPostCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `instagram-post-card.tsx` from this folder into
your project (upstream path `components/socials/instagram-post-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { InstagramPostCard } from "@/components/socials/instagram-post-card";

<InstagramPostCard username="you" caption="Your caption" avatar="/avatar.png" postImage="/post.jpg" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
