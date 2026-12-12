# Shooting Stars

A high-performance deep-space cosmos background featuring multi-depth twinkling celestial stars, glowing atmospheric nebula clouds, and cinematic shooting stars with luminous head flares, tapered fading trails, ember stardust, and click-to-summon interactivity.

_Deep space canvas cosmos with glowing shooting stars, radiant twinkling starfield, and interactive stardust_

- **Category:** Motion
- **Source:** https://easyui.site/components/shooting-stars
- **Registry:** https://easyui.site/r/shooting-stars.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/ShootingStars.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-20
- **Badges:** Canvas, Space, Stars, Interactive, Background

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/shooting-stars
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/shooting-stars.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `shooting-stars.tsx` | `src/components/ui/ShootingStars.tsx` | `components/ui/shooting-stars.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Zero external runtime dependencies: 100% native HTML5 Canvas 2D with sub-pixel DPR scaling
- Multi-depth twinkling starfield with radiant 4-point celestial cross-sparkles and soft halo blooms
- Cinematic meteors with radiant head bursts, tapered linear-gradient fading trails, and custom trajectory angles
- Stardust ember particles dynamically shed from traveling meteor tails for realistic atmospheric burns
- Subtle ambient cosmic nebula haze clouds rendering layered indigo, violet, and cyan deep-space depth
- Interactive mouse parallax tilt creating multi-plane 3D astronomical perspective
- Interactive click & tap summons custom meteors sweeping directly across the interaction point
- Full prefers-reduced-motion compliance freezing meteors and twinkle to a serene static night sky
- Stratified children wrapper supporting titles, hero copy, and buttons with intact pointer events

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | `` | Optional content rendered above the starry sky with full interactivity and clickability |
| `background` | `string` | `'#020617'` | Deep space background color (CSS color, hex, rgba, or gradient) |
| `starCount` | `number` | `120` | Total number of ambient background stars distributed across the sky |
| `starColors` | `string[]` | `['#FFFFFF', '#E0F2FE', '#C7D2FE', '#FEF08A']` | Palette of celestial tints applied to ambient background stars |
| `minStarSize` | `number` | `0.6` | Minimum radius in pixels of ambient stars |
| `maxStarSize` | `number` | `2.2` | Maximum radius in pixels of ambient stars |
| `twinkleSpeed` | `number` | `1` | Frequency speed multiplier for ambient star twinkle pulsation |
| `trailColor` | `string` | `'#38BDF8'` | Primary neon/atmospheric color of the shooting star trail |
| `headColor` | `string` | `'#FFFFFF'` | Luminous core burst color of the shooting star meteor head |
| `interval` | `number` | `2200` | Average delay in milliseconds between automatic shooting star spawns |
| `speed` | `[number, number] \| number` | `[12, 22]` | Speed range [min, max] or uniform velocity in pixels per frame |
| `trailLength` | `[number, number] \| number` | `[90, 180]` | Trail length range [min, max] or uniform length in pixels |
| `angle` | `number` | `42` | Trajectory flight angle in degrees clockwise from horizontal (45° is down-right) |
| `maxActiveShootingStars` | `number` | `2` | Maximum concurrent active meteors streaking across the sky at once |
| `showEmbers` | `boolean` | `true` | Whether shooting stars shed glowing stardust ember particles in their wake |
| `nebula` | `boolean` | `true` | Enables layered atmospheric cosmic nebula clouds in the deep background |
| `clickToSpawn` | `boolean` | `true` | Enables clicking or tapping to summon a shooting star sweeping past the cursor |
| `parallax` | `boolean` | `true` | Enables subtle mouse parallax perspective shifting background stars by depth |
| `className` | `string` | `` | Additional CSS classes for container sizing, layout, and styling |

## Accessibility

- Cosmic canvas is marked with aria-hidden="true" and pointer-events-none
- Child elements retain standard focus order, screen reader accessibility, and pointer handling
- Supports prefers-reduced-motion media query: disables meteor spawning, particle embers, and twinkle oscillations

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { ShootingStars } from "@/components/ui/shooting-stars";

export function SpaceHeroDemo() {
  return (
    <div className="relative w-full h-[520px] rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center">
      <ShootingStars
        starCount={140}
        interval={1800}
        trailColor="#38BDF8"
        headColor="#FFFFFF"
        angle={45}
        nebula={true}
        parallax={true}
        clickToSpawn={true}
        className="w-full h-full"
      >
        <div className="flex flex-col items-center justify-center h-full text-center px-6">
          <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-mono font-medium text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 rounded-full mb-4">
            ✦ Celestial Cosmos
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400 tracking-tight">
            Journey Into The Stars
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-400 max-w-lg">
            High-performance cosmic background with realistic meteors, radiant starfields, and atmospheric nebula glow.
          </p>
        </div>
      </ShootingStars>
    </div>
  );
}
```
