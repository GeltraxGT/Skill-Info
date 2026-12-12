# Evervault Card

Card that reveals shuffling brand-tinted characters through a mask following the pointer.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 1.7 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/evervault-card
- **Registry:** https://velora.colorlib.com/r/evervault-card.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/evervault-card.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/evervault-card
```

## Files

- `evervault-card.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### EvervaultCard
- `label?: React.ReactNode` — Centred badge content (text or an icon) drawn above the character field
- `radius?: number` (default `140`) — Radius of the reveal mask in px
- `interval?: number` (default `60`) — Minimum ms between re-randomising the characters while the pointer moves
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: The characters are drawn once and never reshuffle, and the reveal stays centred instead of following the pointer.
- Keyboard: The card is not focusable itself; keyboard focus on a link or button inside it reveals the characters around the centre.
- Screen readers: The character field is aria-hidden; the label and children are the only content read.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { EvervaultCard } from "@/components/velora/evervault-card";

export default function EvervaultCardDemo() {
  return <EvervaultCard label="Velora" className="size-72" />;
}
```
