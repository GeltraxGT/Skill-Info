# Nimbu Mirchi

A hanging lemon-and-green-chilli charm that swings with realistic inertia in response to the pointer, built from layered physical springs rather than a single rigid illustration.

_Pointer-driven hanging charm with layered spring physics_

- **Category:** Motion
- **Source:** https://easyui.site/components/nimbu-mirchi
- **Registry:** https://easyui.site/r/nimbu-mirchi.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/NimbuMirchi.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-31
- **Badges:** Spring Physics, Pointer Tracking, Layered Motion

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/nimbu-mirchi
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/nimbu-mirchi.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `nimbu-mirchi.tsx` | `src/components/ui/NimbuMirchi.tsx` | `components/ui/nimbu-mirchi.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Pointer position drives a normalized MotionValue pipeline (no React renders per frame)
- Layered secondary motion — chillies, lemon, and trailing strings each swing independently
- Configurable spring stiffness, damping, and max rotation for tuning the physical feel
- Geometry-aware normalization that adapts to the actual container size
- Respects prefers-reduced-motion with a clean static rest pose
- Graceful degradation when pointer events are unavailable

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `maxRotation` | `number` | `13` | Maximum rotation in degrees at full pointer offset |
| `stiffnessX` | `number` | `55` | Pointer X spring stiffness (higher = snappier follow) |
| `stiffnessY` | `number` | `45` | Pointer Y spring stiffness |
| `damping` | `number` | `9` | Spring damping (higher = less swing overshoot) |
| `caption` | `string` | `undefined` | Optional screen-reader caption for the charm |
| `className` | `string` | `undefined` | Additional Tailwind classes merged into the container |

## Accessibility

- role="img" with descriptive aria-label for screen readers
- Touch-none and select-none to avoid stray text selection while interacting
- Complete prefers-reduced-motion fallback: pointer listeners are never wired, charm rests in place
- Decorative SVG and dot textures marked aria-hidden

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { NimbuMirchi } from "@/components/ui/nimbu-mirchi";

export function Demo() {
  return (
    <div className="w-full max-w-md mx-auto rounded-2xl border border-[#1F1F1F] overflow-hidden">
      <NimbuMirchi
        maxRotation={13}
        stiffnessX={55}
        stiffnessY={45}
        damping={9}
        caption="Hanging nimbu-mirchi charm"
      />
    </div>
  );
}
```
