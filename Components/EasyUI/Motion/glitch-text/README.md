# Glitch Text

A multi-modal cybernetic glitch typography component featuring 5 distinct animation variants (RGB split chromatic aberration, cyberpunk clip-slicing, analog VHS tracking loss, matrix rune scramble decode, and electrical voltage surge).

_Cybernetic glitch typography with 5 distinct kinetic animation modes_

- **Category:** Motion
- **Source:** https://easyui.site/components/glitch-text
- **Registry:** https://easyui.site/r/glitch-text.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/GlitchText.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-20
- **Badges:** Glitch, Cyberpunk, Kinetic Typography, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/glitch-text
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/glitch-text.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `glitch-text.tsx` | `src/components/ui/GlitchText.tsx` | `components/ui/glitch-text.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- 5 distinct visual glitch modes: 'rgb-split', 'slice', 'vhs', 'scramble', and 'pulse'
- Interactive trigger options: 'continuous' periodic looping, on 'hover', or interactive 'click' burst
- Dual chromatic color customization (color1/color2, with backward-compatible greenColor/purpleColor)
- Calibrated multi-tiered intensity scaling: 'low', 'medium', and 'high'
- Screen-reader safe: rendered as unbroken native text with aria-hidden on decorative duplicate slices
- Full prefers-reduced-motion compliance freezing all displacements into clean resting text
- Polymorphic rendering via the 'as' prop ('span', 'h1', 'h2', 'p', etc.) with full ref forwarding

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `string` | `` | The text string to animate with the cybernetic glitch effects |
| `variant` | `'rgb-split' \| 'slice' \| 'vhs' \| 'scramble' \| 'pulse'` | `'rgb-split'` | Visual animation mode: chromatic aberration, horizontal slicing, VHS jitter, matrix decode, or voltage pulse |
| `trigger` | `'continuous' \| 'hover' \| 'click'` | `'continuous'` | Interaction trigger mode governing when the glitch animation activates |
| `color1` | `string` | `'#00e571'` | Primary chromatic aberration color (alias: greenColor) |
| `color2` | `string` | `'#8b00ff'` | Secondary chromatic aberration color (alias: purpleColor) |
| `intensity` | `'low' \| 'medium' \| 'high'` | `'medium'` | Glitch magnitude scaling multiplier for displacement, skew, and jitter |
| `duration` | `number` | `0.5` | Duration in seconds of an active glitch burst cycle |
| `repeatDelay` | `number` | `2.5` | Rest interval in seconds between continuous glitch bursts |
| `as` | `keyof JSX.IntrinsicElements` | `'span'` | HTML tag to render as (e.g. 'h1', 'h2', 'span', 'p', 'div') |
| `className` | `string` | `` | Additional CSS classes for font size, weight, color, and positioning |

## Accessibility

- Decorative split layers and slice artifacts are marked with aria-hidden='true' so screen readers read the text clearly once
- Under prefers-reduced-motion: reduce, all jitter, slice displacement, and color oscillations are neutralized

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { GlitchText } from "@/components/ui/glitch-text";

export function Demo() {
  return (
    <div className="flex flex-col items-center gap-6 p-8">
      {/* 1. RGB Split (Chromatic Aberration) */}
      <GlitchText
        as="h2"
        text="CHROMATIC SPLIT"
        variant="rgb-split"
        color1="#00f0ff"
        color2="#ff0055"
        className="text-4xl font-black tracking-tight"
      />

      {/* 2. Cyberpunk Slicing */}
      <GlitchText
        as="h2"
        text="CYBERPUNK SLICE"
        variant="slice"
        color1="#22c55e"
        color2="#a855f7"
        className="text-4xl font-black tracking-tight"
      />

      {/* 3. Matrix Scramble Decode on Hover */}
      <GlitchText
        as="span"
        text="SYSTEM BREACH DETECTED"
        variant="scramble"
        trigger="hover"
        color1="#10b981"
        className="text-lg font-mono text-emerald-400 cursor-pointer"
      />
    </div>
  );
}
```
