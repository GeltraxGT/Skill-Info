# Ink Stamp Document (`ink-stamp-document`)

Paper filing card with reference metadata and a rotated approval stamp — contracts, invoices, and admin dashboards.

- **Category:** Files
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/files/ink-stamp-document-card.tsx
- **Live catalog:** https://opensourceui.in/components/ink-stamp-document
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `InkStampDocumentCard`, `InkStampDocumentCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `ink-stamp-document-card.tsx` from this folder into
your project (upstream path `components/files/ink-stamp-document-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { InkStampDocumentCard } from "@/components/files/ink-stamp-document-card";

<InkStampDocumentCard stampLabel="Approved" title="Vendor Agreement" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
