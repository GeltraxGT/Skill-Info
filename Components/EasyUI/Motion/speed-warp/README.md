# Speed Warp

A 3D perspective canvas starfield simulation that projects relativistic light streaks toward the viewer, creating an intense hyperspace or warp drive velocity effect.

_High-velocity 3D perspective starfield tunnel with canvas streaks._

- **Category:** Motion
- **Source:** https://easyui.site/components/speed-warp
- **Registry:** https://easyui.site/r/speed-warp.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/SpeedWarp.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-16
- **Badges:** Canvas, Background Effect, 3D Perspective

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/speed-warp
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/speed-warp.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `speed-warp.tsx` | `src/components/ui/SpeedWarp.tsx` | `components/ui/speed-warp.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: none
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Real-time 3D perspective projection with focal length scaling
- Dynamic depth-alpha fading and velocity-driven streak lines
- Completely transparent canvas background for seamless layering over any dark UI or hero section
- Automatic canvas resizing via ResizeObserver to match parent container dimensions

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `speed` | `number` | `25` | Velocity multiplier of stars moving toward the camera |
| `starCount` | `number` | `600` | Total number of 3D stars rendered in the volume |
| `className` | `string` | `undefined` | Optional custom CSS class name for styling |
| `children` | `React.ReactNode` | `` | Optional overlay content rendered above the starfield |

## Accessibility

- Canvas is marked aria-hidden="true" to prevent screen reader interference
- Responsive viewport tracking via ResizeObserver without blocking the main UI thread
- Transparent canvas overlay preserves keyboard access and focus management for interactive children

## Example

Upstream `usageCode` from the component's meta file:

```tsx
<div className="relative h-[480px] w-full overflow-hidden rounded-2xl bg-[#050505] border border-border">
  <SpeedWarp speed={30} starCount={700} />
  <div className="relative z-10 flex h-full items-center justify-center">
    <h2 className="text-3xl font-bold tracking-tight text-white">Engage Warp Drive</h2>
  </div>
</div>
```
