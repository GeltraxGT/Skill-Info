# Circular Orbit

A circular gallery of image tiles orbiting around a centered title. All motion runs on a single MotionValue driven by useAnimationFrame, so no React renders per frame.

_Continuous circular orbit gallery with depth-aware tiles_

- **Category:** Motion
- **Source:** https://easyui.site/components/circular-orbit
- **Registry:** https://easyui.site/r/circular-orbit.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/CircularOrbit.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-31
- **Badges:** MotionValue, Spatial Animation, Depth Field, Gallery

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/circular-orbit
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/circular-orbit.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `circular-orbit.tsx` | `src/components/ui/CircularOrbit.tsx` | `components/ui/circular-orbit.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Single shared rotation MotionValue drives every tile — no React state per frame
- True circular orbit: x and y use the same radius so tiles trace a perfect circle
- Depth field derived from cos(angle): scale, opacity, blur, and z-index stay internally consistent
- Smooth ease-in / ease-out on hover-pause instead of a hard stop
- Configurable speed, radius, items, and pause-on-hover behaviour
- Respects prefers-reduced-motion: animation loop short-circuits to a static rest pose
- Light and dark surface variants

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `OrbitItem[]` | `14 Unsplash tiles` | Tiles to place around the orbit |
| `title` | `string` | `'Push'` | Centered headline rendered above the orbit |
| `speed` | `number` | `0.00022` | Radians per millisecond. Smaller = slower |
| `radius` | `number` | `270` | Pixel radius of the orbit on the desktop layout |
| `pauseOnHover` | `boolean` | `true` | Smoothly stop the orbit when the pointer enters the gallery |
| `className` | `string` | `undefined` | Additional Tailwind classes merged into the section root |

## Accessibility

- role="region" with aria-label so the gallery is announced as a single landmark
- Decorative tiles and the centered headline are aria-hidden — content is conveyed by the label
- Images use loading="lazy" and decoding="async" and a neutral alt for screen readers
- prefers-reduced-motion short-circuits the animation loop — the gallery rests in place

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { CircularOrbit } from "@/components/ui/circular-orbit";

export function Demo() {
  return (
    <div className="w-full max-w-3xl mx-auto rounded-2xl border border-[#1F1F1F] overflow-hidden">
      <CircularOrbit
        title="Push"
        speed={0.00022}
        radius={240}
        pauseOnHover
      />
    </div>
  );
}
```
