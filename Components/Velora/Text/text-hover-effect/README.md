# Text Hover Effect

Giant outlined word that draws in, then glows in brand colours under the pointer.

- **Type:** component
- **Category:** Text
- **Size:** 2.3 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/text-hover-effect
- **Registry:** https://velora.colorlib.com/r/text-hover-effect.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/text-hover-effect.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/text-hover-effect
```

## Files

- `text-hover-effect.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### TextHoverEffect
- `text: string` — The word or short phrase to draw
- `strokeWidth?: number` (default `0.75`) — Outline width in SVG units (the glyphs are 100 units tall)
- `revealRadius?: number` (default `28`) — Radius of the pointer reveal, as a percentage of the drawing's size
- `drawDuration?: number` (default `3`) — Seconds the outline takes to draw itself in on mount
- …and every `Omit<React.SVGAttributes<SVGSVGElement>, "children">` prop

## Accessibility

- Reduced motion: The outline appears fully drawn with no draw-in, and the spotlight does not track the pointer: hovering fades in the gradient version around the centre of the word.
- Keyboard: Decorative; nothing to operate.
- Screen readers: The SVG is a role="img" named by the text, so the word is read once; the stacked outline and gradient copies are not announced.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { TextHoverEffect } from "@/components/velora/text-hover-effect";

export default function TextHoverEffectDemo() {
  return <TextHoverEffect text="VELORA" className="w-full max-w-2xl" />;
}
```
