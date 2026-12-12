# Editorial Quote (`editorial-quote`)

Pull quote with issue metadata and a highlighted word inside the line — author and role at the bottom. Built for case studies and long reads.

- **Category:** Text
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/text/editorial-quote-card.tsx
- **Live catalog:** https://opensourceui.in/components/editorial-quote
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `EditorialQuoteCard`, `EditorialQuoteCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `editorial-quote-card.tsx` from this folder into
your project (upstream path `components/text/editorial-quote-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { EditorialQuoteCard } from "@/components/text/editorial-quote-card";

<EditorialQuoteCard />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
