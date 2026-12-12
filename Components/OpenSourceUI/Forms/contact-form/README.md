# Contact Form (`contact-form`)

Contact form with honeypot spam guard, character count, field validation, loading state, and success confirmation screen.

- **Category:** Forms
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/forms/contact-form.tsx
- **Live catalog:** https://opensourceui.in/components/contact-form
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `ContactForm`, `ContactFormProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `contact-form.tsx` from this folder into
your project (upstream path `components/forms/contact-form.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { ContactForm } from "@/components/forms/contact-form";

<ContactForm onSubmit={async (values) => sendMessage(values)} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
