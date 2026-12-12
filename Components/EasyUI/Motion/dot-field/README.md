# Dot Field

High-performance lightweight static Canvas dot matrix background with dynamic gradient coloring and responsive density scaling.

_Lightweight static Canvas particle matrix background_

- **Category:** Motion
- **Source:** https://easyui.site/components/dot-field
- **Registry:** https://easyui.site/r/dot-field.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/DotField.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-08
- **Badges:** HTML5 Canvas, Static Visual, Zero Overhead

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/dot-field
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/dot-field.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `dot-field.tsx` | `src/components/ui/DotField.tsx` | `components/ui/dot-field.tsx` | registry:ui |
| `dot-field.css` | `src/components/ui/DotField.css` | `components/ui/dot-field.css` | registry:ui |

## Dependencies

- npm: none
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Hardware-accelerated HTML5 Canvas rendering
- Zero CPU overhead — renders once and updates only on resize
- Clean linear gradient coloring with custom stops
- Responsive ResizeObserver layout support

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `dotRadius` | `number` | `1.5` | Radius of each individual dot (px) |
| `dotSpacing` | `number` | `14` | Spacing between adjacent dots in the grid (px) |
| `gradientFrom` | `string` | `'rgba(56, 189, 248, 0.35)'` | Start gradient color |
| `gradientTo` | `string` | `'rgba(168, 85, 247, 0.25)'` | End gradient color |
| `className` | `string` | `''` | Optional container CSS class |

## Accessibility

- Canvas decorative element
- Aria-hidden/pointer-events safe layer

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { DotField } from "@/components/ui/dot-field";

export function Demo() {
  return (
    <div className="relative w-full h-[300px] overflow-hidden rounded-xl bg-[#0A0A0A]">
      <DotField
        dotRadius={1.5}
        dotSpacing={14}
        gradientFrom="rgba(56, 189, 248, 0.35)"
        gradientTo="rgba(168, 85, 247, 0.25)"
      />
    </div>
  );
}
```
