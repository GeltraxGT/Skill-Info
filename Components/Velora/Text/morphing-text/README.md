# Morphing Text

Blurs one phrase out as the next resolves in.

- **Type:** component
- **Category:** Text
- **Size:** 0.9 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/morphing-text
- **Registry:** https://velora.colorlib.com/r/morphing-text.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/morphing-text.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/morphing-text
```

## Files

- `morphing-text.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### MorphingText
- `texts: string[]`
- `hold?: number` (default `2`) — Seconds each phrase is held at full clarity
- `morph?: number` (default `0.8`) — Seconds spent blurring between phrases
- `className?: string`

## Accessibility

- Reduced motion: Only the first phrase is shown, statically, with no blur. With motion allowed, cycling pauses while the pointer is over the text, while focus is inside it, and while the tab is hidden.
- Keyboard: Decorative; nothing to operate.
- Screen readers: All phrases are exposed once, comma-separated, in an sr-only span; the morphing visual phrase is aria-hidden, so nothing is announced on change.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { MorphingText } from "@/components/velora/morphing-text";

export default function MorphingTextDemo() {
  return (
    <div className="text-2xl font-semibold">
      <MorphingText texts={["Animate", "Measure", "Ship"]} />
    </div>
  );
}
```
