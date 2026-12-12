# Tweet Card

Static social-proof card — props, not an API call.

- **Type:** component
- **Category:** Social Proof
- **Size:** 1.2 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/tweet-card
- **Registry:** https://velora.colorlib.com/r/tweet-card.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/tweet-card.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/tweet-card
```

## Files

- `tweet-card.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### TweetCard
- `name: string`
- `handle: string`
- `content: React.ReactNode`
- `avatar?: string` — Optional avatar URL; falls back to the author's initial
- `time?: string` — Free-form, e.g. "2h" or "Mar 14"
- `verified?: boolean` (default `false`)
- …and every `Omit<React.HTMLAttributes<HTMLElement>, "content">` prop

## Accessibility

- Reduced motion: Nothing animates beyond a background-color change on hover.
- Keyboard: Decorative; nothing to operate.
- Screen readers: A figure with name, @handle and time followed by a blockquote; the avatar is decorative and the verified badge is announced as "Verified account".

## CSS the registry adds to your globals.css

```json
{
 "cssVars": {
  "theme": {
   "color-brand": "var(--brand)",
   "color-brand-from": "var(--brand-from)",
   "color-brand-via": "var(--brand-via)",
   "color-brand-to": "var(--brand-to)"
  },
  "light": {
   "brand": "oklch(0.546 0.245 263)",
   "brand-from": "oklch(0.546 0.245 263)",
   "brand-via": "oklch(0.623 0.214 260)",
   "brand-to": "oklch(0.685 0.169 237)"
  },
  "dark": {
   "brand": "oklch(0.623 0.214 260)",
   "brand-from": "oklch(0.623 0.214 260)",
   "brand-via": "oklch(0.707 0.165 255)",
   "brand-to": "oklch(0.746 0.16 233)"
  }
 }
}
```

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { TweetCard } from "@/components/velora/tweet-card";

export default function TweetCardDemo() {
  return (
    <TweetCard
      name="Dana Whitfield"
      handle="danawhit"
      time="2h"
      verified
      content="Velora publishes the gzipped size of every component. Nobody else does this."
    />
  );
}
```
