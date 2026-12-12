# Newsletter Form (`newsletter-form`)

Email subscribe form with inline button, validation, privacy note, and inline success message — built for footers and landing pages.

- **Category:** Forms
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/forms/newsletter-form.tsx
- **Live catalog:** https://opensourceui.in/components/newsletter-form
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `NewsletterForm`, `NewsletterFormProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `newsletter-form.tsx` from this folder into
your project (upstream path `components/forms/newsletter-form.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { NewsletterForm } from "@/components/forms/newsletter-form";

<NewsletterForm onSubmit={async (email) => subscribe(email)} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
