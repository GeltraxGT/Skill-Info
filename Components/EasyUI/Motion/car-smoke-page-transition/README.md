# Car Smoke Page Transition

A cinematic page transition where a speeding car crosses the screen, leaving a smoke trail before transitioning to the next page.

_Cinematic automotive page transition_

- **Category:** Motion
- **Source:** https://easyui.site/components/car-smoke-page-transition
- **Registry:** https://easyui.site/r/car-smoke-page-transition.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/CarSmokePageTransition.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-08
- **Badges:** Cinematic, Motion Physics, Reduced Motion

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/car-smoke-page-transition
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/car-smoke-page-transition.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `car-smoke-page-transition.tsx` | `src/components/ui/CarSmokePageTransition.tsx` | `components/ui/car-smoke-page-transition.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `useTheme.tsx` | `src/lib/theme/useTheme.tsx` | `lib/theme/useTheme.tsx` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Hardware-accelerated Canvas particle drift smoke physics and realistic skid marks
- Choreographed multi-axis Ferrari drift movement, wheel spin, and speed lines
- Customizable travel direction (left-to-right or right-to-left), density, and scale
- Automatic theme awareness (light and dark mode overlay shading)
- Full accessibility support with automatic prefers-reduced-motion fallback

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `direction` | `'left-to-right' \| 'right-to-left'` | `'left-to-right'` | Direction of car travel |
| `carDuration` | `number` | `700` | Duration of car crossing animation in milliseconds |
| `carDelay` | `number` | `0` | Delay before car starts moving in milliseconds |
| `carSize` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size of the car (affects scale) |
| `smokeDensity` | `'off' \| 'low' \| 'medium' \| 'high'` | `'medium'` | Density of smoke particles emitted |
| `smokeLifetime` | `number` | `1200` | Lifetime of smoke particles in milliseconds |
| `showSpeedLines` | `boolean` | `true` | Whether to show speed lines effect behind the car |
| `pageTransitionDelay` | `number` | `550` | Delay before page transition overlay starts in milliseconds |
| `pageTransitionDuration` | `number` | `350` | Duration of page transition overlay fade in milliseconds |
| `resetDelay` | `number` | `300` | Delay before resetting to idle after transition completes in milliseconds |
| `onTransitionComplete` | `() => void` | `undefined` | Callback fired when transition completes (call navigate() here) |
| `children` | `ReactNode` | `undefined` | The trigger element (typically a Button) |
| `className` | `string` | `undefined` | Additional Tailwind classes merged into the root |

## Accessibility

- The trigger is keyboard accessible via Enter and Space keys
- Reduced motion preference automatically disables the fast car animation and smoke effects
- The overlay background respects the current EasyUI theme (light/dark)

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { CarSmokePageTransition } from "@/components/ui/car-smoke-page-transition";

export function Demo() {
  return (
    <CarSmokePageTransition
      onTransitionComplete={() => {
        // Navigate to new page after animation completes
        window.location.href = "/about";
      }}
    >
      <button className="bg-[#FAFAFA] text-[#050505] hover:bg-white px-4 py-2 rounded-md font-medium transition-colors">
        Start Journey
      </button>
    </CarSmokePageTransition>
  );
}
```
