# Testimonial (`testimonial`)

Auto-advancing testimonial carousel with stars, quote, avatar, and dot navigation. Social proof that moves on its own.

- **Category:** Users
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/users/testimonial-card.tsx
- **Live catalog:** https://opensourceui.in/components/testimonial
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`, `next`
- **Internal imports:** `@/lib/cn`, `@/lib/home/testimonials`
- **Exports:** `TestimonialCard`, `TestimonialCardProps`, `TestimonialItem`

## Install

OpenSourceUI is copy-paste, not a package: copy `testimonial-card.tsx` from this folder into
your project (upstream path `components/users/testimonial-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { TestimonialCard } from "@/components/users/testimonial-card";

<TestimonialCard />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
