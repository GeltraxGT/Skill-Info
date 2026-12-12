# Meteors

A lightweight, highly aesthetic animated meteor shower effect that streams diagonal glowing celestial light beams across cards, badges, hero containers, and call-to-action sections.

_Luminous diagonal meteor trails streaming across cards and hero containers_

- **Category:** Motion
- **Source:** https://easyui.site/components/meteors
- **Registry:** https://easyui.site/r/meteors.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/Meteors.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-20
- **Badges:** CSS Animation, Meteors, Card Effect, New

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/meteors
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/meteors.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `meteors.tsx` | `src/components/ui/Meteors.tsx` | `components/ui/meteors.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: none
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Super lightweight pure CSS keyframe hardware-accelerated animations
- Configurable trajectory angle (default 215° diagonal down-left)
- Customizable head color, tail gradient, tail length, and speed
- Randomized distribution and staggered delays preventing rhythmic clustering
- Drop-in compatible with cards, hero banners, and button containers
- Full prefers-reduced-motion support disabling animations automatically

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `number` | `number` | `20` | Total number of animated meteor streaks to generate |
| `color` | `string` | `'#94A3B8'` | Luminous head color and halo glow tint |
| `trailColor` | `string` | `'#64748B'` | Base color of the gradient fading tail |
| `tailLength` | `number` | `60` | Length in pixels of each meteor streak tail |
| `angle` | `number` | `215` | Flight trajectory angle in degrees (215° is down-left) |
| `minDelay` | `number` | `0.2` | Minimum animation delay in seconds |
| `maxDelay` | `number` | `1.2` | Maximum animation delay in seconds |
| `minDuration` | `number` | `2` | Minimum animation duration in seconds |
| `maxDuration` | `number` | `8` | Maximum animation duration in seconds |
| `className` | `string` | `` | Additional CSS classes for container positioning |
| `children` | `ReactNode` | `` | Optional content rendered above or inside the meteor container |

## Accessibility

- Meteor container is marked with aria-hidden="true" and pointer-events-none
- prefers-reduced-motion automatically hides and freezes meteor animations

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { Meteors } from "@/components/ui/meteors";

export function MeteorCardDemo() {
  return (
    <div className="relative w-full max-w-sm rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 p-8 shadow-2xl">
      <Meteors number={25} color="#38BDF8" trailColor="#0284C7" />
      <div className="relative z-10">
        <span className="text-xs font-mono uppercase text-sky-400">Card Meteors</span>
        <h3 className="text-xl font-bold text-white mt-2">Space Exploration</h3>
        <p className="text-sm text-slate-400 mt-2">
          Streams of glowing meteors darting across dark surfaces with gradient tails.
        </p>
      </div>
    </div>
  );
}
```
