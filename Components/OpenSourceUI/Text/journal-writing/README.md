# Journal Writing (`journal-writing`)

Journal card with title, date header, editable textarea, live word count, and saving status. The writing flow, not just a static textarea mockup.

- **Category:** Text
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/text/journal-writing-card.tsx
- **Live catalog:** https://opensourceui.in/components/journal-writing
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `JournalWritingCard`, `JournalWritingCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `journal-writing-card.tsx` from this folder into
your project (upstream path `components/text/journal-writing-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { JournalWritingCard } from "@/components/text/journal-writing-card";

<JournalWritingCard />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
