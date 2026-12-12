# Orbital Loading Ring

A lightweight loading indicator with layered rings and orbiting particles that communicate active processing.

_Layered orbital processing indicator_

- **Category:** Feedback
- **Source:** https://easyui.site/components/orbital-loading-ring
- **Registry:** https://easyui.site/r/orbital-loading-ring.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/OrbitalLoadingRing.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-28
- **Badges:** CSS Motion, Accessible, Lightweight

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/orbital-loading-ring
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/orbital-loading-ring.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `orbital-loading-ring.tsx` | `src/components/ui/OrbitalLoadingRing.tsx` | `components/ui/orbital-loading-ring.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: none
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Two coordinated orbital rhythms with a subtle center pulse
- Size, speed, and density variants
- No external runtime beyond React

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `number` | `72` | Rendered width and height in pixels |
| `speed` | `number` | `1` | Multiplier for orbital animation speed |
| `variant` | `'default' \| 'dense' \| 'minimal'` | `'default'` | Particle density around the secondary orbit |
| `label` | `string` | `'Loading'` | Accessible status label |

## Accessibility

- Uses role="status" with a screen-reader label
- Reduced motion freezes the orbital movement while preserving the loading affordance

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { OrbitalLoadingRing } from "@/components/ui/orbital-loading-ring";

export function Demo() {
  return <OrbitalLoadingRing size={84} variant="dense" label="Syncing registry" />;
}
```
