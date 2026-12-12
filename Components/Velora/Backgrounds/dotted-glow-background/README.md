# Dotted Glow Background

Canvas dot grid where drifting glows brighten dots and tint them toward the brand.

- **Type:** component
- **Category:** Backgrounds
- **Size:** 2.4 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/dotted-glow-background
- **Registry:** https://velora.colorlib.com/r/dotted-glow-background.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/dotted-glow-background.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/dotted-glow-background
```

## Files

- `dotted-glow-background.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### DottedGlowBackground
- `gap?: number` (default `18`) — Distance between dot centres in px
- `radius?: number` (default `1.2`) — Dot radius in px (lit dots grow up to 1.6×)
- `opacity?: number` (default `0.25`) — Opacity of unlit dots, 0–1
- `speed?: number` (default `1`) — Glow travel speed multiplier
- `glows?: number` (default `3`) — Number of travelling glows
- `pauseOnHover?: boolean` (default `true`) — Pause while the pointer is over the parent element (focus inside it always pauses)
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: No animation runs: one still frame with the glows at fixed positions is drawn, and redrawn on resize and theme change.
- Keyboard: Not focusable. The glows stop while focus is inside the parent element (and while it is hovered, unless pauseOnHover is false); they also stop offscreen and in hidden tabs.
- Screen readers: Decorative; the wrapper and canvas are aria-hidden, so only the content layered above is announced.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { DottedGlowBackground } from "@/components/velora/dotted-glow-background";

export default function DottedGlowBackgroundDemo() {
  return (
    <div className="relative flex min-h-80 w-full items-center justify-center overflow-hidden rounded-xl border bg-background">
      <DottedGlowBackground />
      <div className="relative px-6 text-center">
        <p className="text-sm font-medium text-muted-foreground">Realtime sync</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance">
          Every edit, everywhere, instantly
        </h2>
      </div>
    </div>
  );
}
```
