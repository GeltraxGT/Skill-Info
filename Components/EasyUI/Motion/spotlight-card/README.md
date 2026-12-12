# Spotlight Card

A dark elevated surface that illuminates border and inner surfaces dynamically based on mouse pointer coordinates.

_Radial pointer tracking over dark layered surface_

- **Category:** Motion
- **Source:** https://easyui.site/components/spotlight-card
- **Registry:** https://easyui.site/r/spotlight-card.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/SpotlightCard.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-15
- **Badges:** Shader Feel, Pointer Physics, Dark Elevation

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/spotlight-card
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/spotlight-card.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `spotlight-card.tsx` | `src/components/ui/SpotlightCard.tsx` | `components/ui/spotlight-card.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Hardware-accelerated dynamic radial mask
- Dual illumination (border beam + ambient inner glow)
- Near-black layered background preservation

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `spotlightColor` | `string` | `'rgba(56, 189, 248, 0.08)'` | Inner ambient radial color |
| `spotlightSize` | `number` | `350` | Radius of spotlight effect in pixels |

## Accessibility

- Accessible contrast ratio for all nested text and actions
- No reliance on animation for critical content reading

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { SpotlightCard } from "@/components/ui/spotlight-card";

export function Demo() {
  return (
    <SpotlightCard className="max-w-sm">
      <h3 className="text-base font-semibold text-white">Edge Computing</h3>
      <p className="text-sm text-neutral-400 mt-2">
        Deploy globally distributed stateful workloads in 35 regions.
      </p>
    </SpotlightCard>
  );
}
```
