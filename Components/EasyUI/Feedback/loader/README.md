# Loader

A minimal, purpose-driven loading indicator with 4 calm, non-anxious motion variants.

_Calm, continuous feedback states with zero visual stress_

- **Category:** Feedback
- **Source:** https://easyui.site/components/loader
- **Registry:** https://easyui.site/r/loader.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/Loader.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-24
- **Badges:** CSS & SVG, Calm Motion, Zero Deps, Accessible

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/loader
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/loader.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `loader.tsx` | `src/components/ui/Loader.tsx` | `components/ui/loader.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- 4 refined motion variants: rotating arc, breathing dots, sliding line, and expanding concentric rings
- Configurable dimensions and stroke colors with seamless dark mode support
- Accessible role="status" and aria-busy telemetry without screen reader interruption
- Automatic reduced-motion adaptation for sensitive viewers

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `number` | `32` | Diameter or width scale in pixels |
| `variant` | `'arc' \| 'dots' \| 'line' \| 'rings'` | `'arc'` | Visual animation mode |
| `label` | `string` | `'Loading...'` | Accessible screen reader text label |
| `reduceMotion` | `boolean` | `false` | Disables high-velocity continuous spins |
| `color` | `string` | `'currentColor'` | CSS color string for indicator strokes |
| `className` | `string` | `undefined` | Additional CSS class names |

## Accessibility

- Includes role="status" and aria-busy="true" on container
- Screen reader-only label announcement prevents repetitive speech spam
- Full prefers-reduced-motion compatibility with gentle opacity pulsing

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { Loader } from "@/components/ui/loader";

export function Demo() {
  return (
    <div className="flex items-center gap-6 p-8 bg-[#0A0A0A] rounded-2xl border border-[#222222]">
      <Loader variant="arc" size={32} />
      <Loader variant="dots" size={28} />
      <Loader variant="line" size={36} />
      <Loader variant="rings" size={32} />
    </div>
  );
}
```
