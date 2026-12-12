# Reveal Card

A high-definition product card with smooth cursor-driven 3D perspective rotation, dynamic glare, and revealed content.

_3D cursor physics tilt with interactive glare reveal_

- **Category:** Motion
- **Source:** https://easyui.site/components/reveal-card
- **Registry:** https://easyui.site/r/reveal-card.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/RevealCard.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-06
- **Badges:** 3D Tilt, Dynamic Glare, Micro-interaction

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/reveal-card
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/reveal-card.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `reveal-card.tsx` | `src/components/ui/RevealCard.tsx` | `components/ui/reveal-card.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Cursor-aware 3D perspective rotation springs
- Dynamic radial glare reflection overlay
- Hidden metadata section revealed on hover

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `maxTilt` | `number` | `12` | Max tilt angle in degrees |
| `revealContent` | `ReactNode` | `undefined` | Content shown on hover |

## Accessibility

- Subtle tilt respects reduced-motion settings
- All content accessible via DOM

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { RevealCard } from "@/components/ui/reveal-card";

export function Demo() {
  return (
    <RevealCard revealContent={<div>Expanded analytics & telemetry</div>}>
      <h4>Cloud Engine</h4>
    </RevealCard>
  );
}
```
