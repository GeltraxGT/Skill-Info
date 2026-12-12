# Blur Fade

The workhorse entrance — blur, fade and drift into view.

- **Type:** component
- **Category:** Effects
- **Size:** 1.0 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/blur-fade
- **Registry:** https://velora.colorlib.com/r/blur-fade.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/blur-fade.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/blur-fade
```

## Files

- `blur-fade.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### BlurFade
- `children: React.ReactNode`
- `className?: string`
- `delay?: number` (default `0`) — Seconds before the animation starts
- `duration?: number` (default `0.5`)
- `direction?: "up" | "down" | "left" | "right" | "none"` (default `"up"`) — Direction the element enters from
- `offset?: number` (default `16`) — Distance travelled in px
- `once?: boolean` (default `true`) — Animate only the first time it enters the viewport
- `inView?: boolean` — Start animating immediately instead of waiting to scroll into view

## Accessibility

- Reduced motion: Content still starts hidden and appears instantly, with no blur or slide, once it scrolls 10% into view.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Children stay in the DOM before they are revealed, so they are always read.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { BlurFade } from "@/components/velora/blur-fade";

export default function BlurFadeDemo() {
  return (
    <div className="flex gap-3">
      {[0, 0.15, 0.3].map((delay) => (
        <BlurFade key={delay} delay={delay} once={false}>
          <div className="flex size-20 items-center justify-center rounded-xl border bg-card text-sm font-medium">
            {delay}s
          </div>
        </BlurFade>
      ))}
    </div>
  );
}
```
