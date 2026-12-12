# Meteors

Falling meteor streaks for dark hero and CTA sections.

- **Type:** component
- **Category:** Backgrounds
- **Size:** 0.7 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/meteors
- **Registry:** https://velora.colorlib.com/r/meteors.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/meteors.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/meteors
```

## Files

- `meteors.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### Meteors
- `number?: number` (default `12`)
- `className?: string`

## Accessibility

- Reduced motion: The meteors are hidden entirely; no streaks are shown.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Decorative; the wrapper is aria-hidden.

## CSS the registry adds to your globals.css

```json
{
 "cssVars": {
  "theme": {
   "animate-meteor": "meteor 5s linear infinite"
  }
 },
 "css": {
  "@keyframes meteor": {
   "0%": {
    "transform": "rotate(var(--meteor-angle, 215deg)) translateX(0)",
    "opacity": "1"
   },
   "70%": {
    "opacity": "1"
   },
   "100%": {
    "transform": "rotate(var(--meteor-angle, 215deg)) translateX(-600px)",
    "opacity": "0"
   }
  }
 }
}
```

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { Meteors } from "@/components/velora/meteors";

export default function MeteorsDemo() {
  return (
    <div className="relative flex h-full min-h-64 w-full items-center justify-center overflow-hidden rounded-lg bg-neutral-950 text-white">
      <Meteors number={12} className="bg-white/70 before:from-white/60" />
      <p className="relative text-xl font-semibold">Meteors</p>
    </div>
  );
}
```
