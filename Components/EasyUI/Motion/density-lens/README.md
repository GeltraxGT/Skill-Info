# Density Lens

An interactive floating lens that tracks pointer movement to reveal high-density data, magnified details, or alternative views.

_Cursor-tracking magnification & detail inspection lens_

- **Category:** Motion
- **Source:** https://easyui.site/components/density-lens
- **Registry:** https://easyui.site/r/density-lens.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/DensityLens.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-24
- **Badges:** Framer Motion, Spring Physics, Inspection, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/density-lens
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/density-lens.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `density-lens.tsx` | `src/components/ui/DensityLens.tsx` | `components/ui/density-lens.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Subtle spring lag cursor tracking for realistic tactile lens momentum
- Automatic coordinate interpolation with 2x magnification or custom overlay renderers
- Configurable lens geometry (circle, oval, rounded square), border glow, and zoom scale
- Zero layout shifts and smooth GPU-accelerated backdrop blur

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | `` | Underlying background content being inspected |
| `renderLensContent` | `(pos: { x: number, y: number, scale: number }) => ReactNode` | `undefined` | Custom overlay rendered inside lens |
| `lensSize` | `number` | `150` | Diameter/width of lens in pixels |
| `lensShape` | `'circle' \| 'oval' \| 'square'` | `'circle'` | Geometric shape of lens |
| `zoomScale` | `number` | `2` | Magnification factor |
| `showBorder` | `boolean` | `true` | Renders border and glass glow around perimeter |

## Accessibility

- Non-destructive hover lens overlay preserves underlying semantic document tree
- Includes crosshair pointer hints and smooth fade transitions
- Touch fallbacks support direct inspection

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { DensityLens } from "@/components/ui/density-lens";

export function Demo() {
  return (
    <DensityLens lensSize={160} zoomScale={2}>
      <div className="p-8 bg-[#0C0C0C] rounded-2xl border border-[#222222]">
        <h3 className="text-sm font-semibold text-white">System Architecture</h3>
        <p className="text-xs text-[#808080] mt-2">
          Hover pointer across surface to inspect high-resolution telemetry nodes.
        </p>
      </div>
    </DensityLens>
  );
}
```
