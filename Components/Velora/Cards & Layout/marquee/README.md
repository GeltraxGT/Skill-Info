# Marquee

Seamless scrolling loop — horizontal, vertical, hover-pause.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 0.9 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/marquee
- **Registry:** https://velora.colorlib.com/r/marquee.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/marquee.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/marquee
```

## Files

- `marquee.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### Marquee
- `reverse?: boolean` (default `false`) — Reverse the scroll direction
- `pauseOnHover?: boolean` (default `false`) — Pause the animation while hovered (it always pauses while focus is inside)
- `vertical?: boolean` (default `false`) — Scroll vertically instead of horizontally
- `repeat?: number` (default `4`) — Number of content copies (keep >=2 for a seamless loop)
- `fade?: boolean` (default `true`) — Fade the edges with a mask
- `children: React.ReactNode`
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: Scrolling stops and only the first copy is shown, without the edge fade; horizontal items wrap onto extra rows and a vertical marquee becomes scrollable, so no item is clipped out of reach.
- Keyboard: The marquee itself is not focusable; scrolling pauses while focus is inside it (and on hover with pauseOnHover), and the duplicate copies are inert, so Tab only visits the first copy's links or buttons.
- Screen readers: The content is read once; copies 2 and up are aria-hidden.

## CSS the registry adds to your globals.css

```json
{
 "cssVars": {
  "theme": {
   "animate-marquee": "marquee var(--duration, 40s) linear infinite",
   "animate-marquee-vertical": "marquee-vertical var(--duration, 40s) linear infinite"
  }
 },
 "css": {
  "@keyframes marquee": {
   "from": {
    "transform": "translateX(0)"
   },
   "to": {
    "transform": "translateX(calc(-100% - var(--gap)))"
   }
  },
  "@keyframes marquee-vertical": {
   "from": {
    "transform": "translateY(0)"
   },
   "to": {
    "transform": "translateY(calc(-100% - var(--gap)))"
   }
  }
 }
}
```

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { Marquee } from "@/components/velora/marquee";

const chips = ["Astro", "Next.js", "Remix", "Vite", "Nuxt", "SvelteKit"];

export default function MarqueeDemo() {
  return (
    <Marquee pauseOnHover className="w-full [--duration:18s]">
      {chips.map((chip) => (
        <span
          key={chip}
          className="mx-2 rounded-full border bg-card px-4 py-1.5 text-sm font-medium"
        >
          {chip}
        </span>
      ))}
    </Marquee>
  );
}
```
