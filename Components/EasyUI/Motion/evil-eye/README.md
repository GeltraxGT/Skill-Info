# Evil Eye

A hanging navy amulet disc with concentric sky-blue and white rings that swings with realistic inertia in response to the pointer, painted as a layered SVG and driven by a single spring pipeline.

_Pointer-driven hanging amulet with layered spring physics_

- **Category:** Motion
- **Source:** https://easyui.site/components/evil-eye
- **Registry:** https://easyui.site/r/evil-eye.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/EvilEye.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-31
- **Badges:** Spring Physics, Pointer Tracking, Layered Motion, Painted SVG

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/evil-eye
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/evil-eye.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `evil-eye.tsx` | `src/components/ui/EvilEye.tsx` | `components/ui/evil-eye.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Pointer position drives a normalized MotionValue pipeline (no React renders per frame)
- Layered secondary motion — braided cord, metallic cap, and amulet disc each swing independently
- Painted SVG with radial gradients for the navy disc, sky-blue ring, and the signature pupil glint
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
| `caption` | `string` | `undefined` | Optional screen-reader caption for the amulet |
| `className` | `string` | `undefined` | Additional Tailwind classes merged into the container |

## Accessibility

- role="img" with descriptive aria-label for screen readers
- Touch-none and select-none to avoid stray text selection while interacting
- Complete prefers-reduced-motion fallback: pointer listeners are never wired, amulet rests in place
- Decorative SVG marked aria-hidden

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { EvilEye } from "@/components/ui/evil-eye";

export function Demo() {
  return (
    <EvilEye
      maxRotation={13}
      stiffnessX={55}
      stiffnessY={45}
      damping={9}
      caption="Hanging evil eye amulet"
    />
  );
}
```
