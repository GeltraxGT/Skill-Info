# Scroll Velocity Text

A direction-aware kinetic typography component that smoothly expands letter-spacing and scale on downward scroll, and winds back on upward scroll, with zero per-frame React re-renders.

_Direction-aware kinetic text that expands and contracts with scroll_

- **Category:** Motion
- **Source:** https://easyui.site/components/scrollvelocitytext
- **Registry:** https://easyui.site/r/scrollvelocitytext.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/Scrollvelocitytext.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-20
- **Badges:** Kinetic Typography, Scroll Driven, Accessibility, Zero Overhead

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/scrollvelocitytext
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/scrollvelocitytext.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `scrollvelocitytext.tsx` | `src/components/ui/Scrollvelocitytext.tsx` | `components/ui/scrollvelocitytext.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: none
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Direction-aware scroll physics: expands on downward scroll, winds back on upward scroll, and holds position on idle
- Zero per-frame React re-renders: progress is written directly to the DOM via requestAnimationFrame batching
- GPU-accelerated CSS transitions with cubic-bezier easing for buttery smooth kinetic tracking
- Screen-reader safe: rendered as an unbroken native text node rather than fragmented per-letter DOM spans
- Customizable expansion range, letter spacing bounds (em), scale multiplier, and fade threshold
- Flexible polymorphic tag rendering via the "as" prop (h1, h2, span, p, etc.) with custom transform-origin
- Supports both global window scroll and scoped scrollable container refs
- Built-in prefers-reduced-motion detection automatically locks text to resting state

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `string` | `` | The text string to render as a single accessible text node |
| `as` | `keyof JSX.IntrinsicElements` | `'span'` | HTML tag to render as (e.g. "h1", "h2", "span", "p", "div") |
| `expandDistance` | `number` | `500` | Net scroll distance in pixels needed to progress from resting size to fully expanded and faded out |
| `intensity` | `number` | `1` | Multiplier on how much each scrolled pixel contributes to expansion progress |
| `minLetterSpacing` | `number` | `0` | Letter-spacing in em units at rest (zero scroll progress) |
| `maxLetterSpacing` | `number` | `1` | Letter-spacing in em units at full scroll expansion |
| `maxScale` | `number` | `1.6` | Scale multiplier at full scroll expansion (1 = no scale change) |
| `fadeStart` | `number` | `0.4` | Progress fraction (0–1) at which the text begins fading out (>= 1 disables fading) |
| `smoothingMs` | `number` | `400` | Duration in milliseconds of the CSS easing transition between scroll updates |
| `transformOrigin` | `string` | `'center center'` | CSS transform origin for expansion and scaling (e.g. "left center" for left-aligned headlines) |
| `scrollContainerRef` | `RefObject<HTMLElement \| null>` | `` | Optional ref to a custom scrollable container instead of the window viewport |
| `className` | `string` | `` | Additional CSS classes for font size, weight, color, and positioning |

## Accessibility

- Renders a single continuous text node rather than splitting words into individual <span> letters, ensuring screen readers announce the text smoothly and search engines index it properly
- Under prefers-reduced-motion: reduce, scroll tracking is disabled, letter-spacing and scale are pinned to resting state, and CSS transitions are neutralized

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { ScrollVelocityText } from "@/components/ui/scrollvelocitytext";

export function Demo() {
  return (
    <div className="min-h-[140vh] flex flex-col items-center justify-center p-8">
      <p className="text-xs font-mono uppercase tracking-widest text-text-muted mb-4">
        Scroll down to expand · Scroll up to wind back
      </p>
      <ScrollVelocityText
        as="h1"
        text="BUILD SOMETHING GREAT"
        intensity={1.2}
        expandDistance={450}
        minLetterSpacing={0.05}
        maxLetterSpacing={0.8}
        maxScale={1.5}
        className="text-4xl sm:text-6xl font-black tracking-tight text-text-primary uppercase select-none text-center"
      />
    </div>
  );
}
```
