# Text Shimmer

A soft light sweep — great for AI loading states.

- **Type:** component
- **Category:** Text
- **Size:** 0.4 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/text-shimmer
- **Registry:** https://velora.colorlib.com/r/text-shimmer.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/text-shimmer.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/text-shimmer
```

## Files

- `text-shimmer.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### TextShimmer
- `children: React.ReactNode`
- …and every `React.HTMLAttributes<HTMLSpanElement>` prop

## Accessibility

- Reduced motion: The sweep is off; the text rests in the muted foreground colour with a slight brightening at the right edge and stays fully readable.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Children are read as normal text. It is not a live region, so add role="status" yourself if you use it as a loading indicator.

## CSS the registry adds to your globals.css

```json
{
 "cssVars": {
  "theme": {
   "animate-shimmer": "shimmer 2.5s linear infinite"
  }
 },
 "css": {
  "@keyframes shimmer": {
   "from": {
    "background-position": "200% 0"
   },
   "to": {
    "background-position": "-200% 0"
   }
  }
 }
}
```

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { TextShimmer } from "@/components/velora/text-shimmer";

export default function TextShimmerDemo() {
  return (
    <TextShimmer className="text-2xl font-semibold">
      Generating your page…
    </TextShimmer>
  );
}
```
