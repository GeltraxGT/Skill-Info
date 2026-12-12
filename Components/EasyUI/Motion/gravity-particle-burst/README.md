# Gravity Particle Burst

A pointer-triggered canvas particle burst with velocity, gravity, friction, and short-lived physical follow-through.

_Pointer-driven gravity particle feedback_

- **Category:** Motion
- **Source:** https://easyui.site/components/gravity-particle-burst
- **Registry:** https://easyui.site/r/gravity-particle-burst.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/GravityParticleBurst.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-28
- **Badges:** Canvas, Pointer Physics, Reduced Motion

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/gravity-particle-burst
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/gravity-particle-burst.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `gravity-particle-burst.tsx` | `src/components/ui/GravityParticleBurst.tsx` | `components/ui/gravity-particle-burst.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Particles inherit a shared origin from the pointer location
- Canvas rendering keeps the effect performant without many DOM nodes
- Gravity and friction make particles arc and settle naturally

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | `'Create particle burst'` | Default button label and accessible text |
| `particleCount` | `number` | `34` | Number of canvas particles emitted per burst |
| `children` | `ReactNode` | `undefined` | Custom button content |

## Accessibility

- The canvas overlay is aria-hidden and does not intercept pointer input
- Reduced motion disables the particle burst while keeping the button usable

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { GravityParticleBurst } from "@/components/ui/gravity-particle-burst";

export function Demo() {
  return <GravityParticleBurst>Commit release</GravityParticleBurst>;
}
```
