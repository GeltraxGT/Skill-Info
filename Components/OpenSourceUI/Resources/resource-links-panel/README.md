# Resource Links Panel (`resource-links-panel`)

Resource link list with logo, name, description, and domain per row — same layout as the homepage Resources section. Copy and pass title + items.

- **Category:** Resources
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/resources/resource-links-panel.tsx
- **Live catalog:** https://opensourceui.in/components/resource-links-panel
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `next`
- **Internal imports:** `@/icons/brands/producthunt`, `@/lib/cn`
- **Exports:** `ResourceLinkItem`, `ResourceLinksPanel`, `ResourceLinksPanelProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `resource-links-panel.tsx` from this folder into
your project (upstream path `components/resources/resource-links-panel.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { ResourceLinksPanel } from "@/components/resources/resource-links-panel";

<ResourceLinksPanel title="Resources" items={[{ name: "Lucide", description: "For icons", href: "https://lucide.dev", imageSrc: "/lucide-logo.svg" }]} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
