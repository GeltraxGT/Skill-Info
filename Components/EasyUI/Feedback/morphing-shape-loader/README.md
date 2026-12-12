# Morphing Shape Loader

A loading indicator that continuously morphs between configurable SVG shapes via real path interpolation. The transition is a genuine geometric morph — never a fade out / in.

_Continuously morphing SVG shape loader_

- **Category:** Feedback
- **Source:** https://easyui.site/components/morphing-shape-loader
- **Registry:** https://easyui.site/r/morphing-shape-loader.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/MorphingShapeLoader.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-02
- **Badges:** SVG Morph, Configurable, Loop

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/morphing-shape-loader
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/morphing-shape-loader.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `morphing-shape-loader.tsx` | `src/components/ui/MorphingShapeLoader.tsx` | `components/ui/morphing-shape-loader.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `useTheme.tsx` | `src/lib/theme/useTheme.tsx` | `lib/theme/useTheme.tsx` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Continuous morph between matched-control-point shapes
- Configurable shape list, duration, hold time, and loop behavior
- Stroke and filled variants with optional gradient
- Subtle dashed backdrop ring for visual context
- Respects prefers-reduced-motion (renders a single static shape)

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `shapes` | `ShapeKind[]` | `['circle','square','triangle','circle']` | Ordered list of shapes to cycle through |
| `duration` | `number` | `1.6` | Morph duration per shape change in seconds |
| `holdDuration` | `number` | `0.4` | Hold duration at each shape in seconds |
| `loop` | `boolean` | `true` | Loop the shape sequence |
| `size` | `number` | `96` | Loader size in pixels (square) |
| `color` | `string` | `'#FAFAFA'` | Stroke or fill color |
| `filled` | `boolean` | `false` | Filled variant instead of stroke |

## Accessibility

- role="status" with aria-busy on the loader
- Visually hidden text label for screen readers
- Respects prefers-reduced-motion media query

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { MorphingShapeLoader } from "@/components/ui/morphing-shape-loader";

export function Demo() {
  return (
    <MorphingShapeLoader
      shapes={['circle', 'square', 'triangle', 'hexagon', 'star']}
      duration={1.4}
      holdDuration={0.3}
    />
  );
}
```
