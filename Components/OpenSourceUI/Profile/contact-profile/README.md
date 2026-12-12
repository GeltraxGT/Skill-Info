# Contact Profile (`contact-profile`)

Museum placard contact directory — mono labels, serif name, and typographic rows without icon clutter.

- **Category:** Profile
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/profile/contact-profile-card.tsx
- **Live catalog:** https://opensourceui.in/components/contact-profile
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `next`
- **Internal imports:** `@/lib/cn`
- **Exports:** `ContactProfileCard`, `ContactProfileCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `contact-profile-card.tsx` from this folder into
your project (upstream path `components/profile/contact-profile-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { ContactProfileCard } from "@/components/profile/contact-profile-card";

<ContactProfileCard name="Bidyut Kundu" email="hello@site.com" phone="+1 555 0100" location="Berlin" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
