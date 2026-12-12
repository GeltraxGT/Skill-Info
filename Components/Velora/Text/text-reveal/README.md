# Text Reveal

Word-by-word blur reveal on scroll.

- **Type:** component
- **Category:** Text
- **Size:** 0.8 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/text-reveal
- **Registry:** https://velora.colorlib.com/r/text-reveal.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/text-reveal.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/text-reveal
```

## Files

- `text-reveal.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### TextReveal
- `text: string` — Plain text — revealed word by word
- `className?: string`
- `as?: "h1" | "h2" | "h3" | "p" | "span"` (default `"span"`)
- `delay?: number` (default `0`)
- `stagger?: number` (default `0.045`) — Seconds between each word
- `once?: boolean` (default `true`)

## Accessibility

- Reduced motion: All words are visible immediately, including before hydration, with no fade, blur or slide.
- Keyboard: Decorative; nothing to operate.
- Screen readers: The full sentence is read once from an sr-only span; the per-word animated spans are aria-hidden.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { TextReveal } from "@/components/velora/text-reveal";

export default function TextRevealDemo() {
  return (
    <TextReveal
      text="Every word arrives exactly when it should"
      className="max-w-sm text-center text-2xl font-semibold"
    />
  );
}
```
