# Butterfly

A split-medium butterfly with fine SVG line-art wings on one side and live frame-rasterized ASCII character wings on the other, driven by a natural flap, glide, and perch flight cycle.

_Half line-art, half live ASCII butterfly with natural wing physics_

- **Category:** Motion
- **Source:** https://easyui.site/components/butterfly
- **Registry:** https://easyui.site/r/butterfly.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/Butterfly.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-11-26
- **Badges:** SVG, ASCII, Reduced Motion, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/butterfly
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/butterfly.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `butterfly.tsx` | `src/components/ui/Butterfly.tsx` | `components/ui/butterfly.tsx` | registry:ui |

## Dependencies

- npm: none
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Vector line-art and live-rasterized ASCII wings computed from the same Catmull-Rom wing geometry
- Natural flight state machine alternating between flapping bursts, open glides, and slow perches
- Asymmetric wing-beat waveform with trailing hindwings, body bob, drift, and swaying antennae
- Interactive hover or tap startle response that triggers an excited flutter
- Supports split, all-lines, and all-ASCII variants with light and dark gradient defaults
- Automatically pauses off-screen and in background tabs, and honors prefers-reduced-motion

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `"split" \| "lines" \| "ascii"` | `"split"` | Render mode combining line-art and ASCII, all vector lines, or all ASCII text |
| `asciiSide` | `"right" \| "left"` | `"right"` | Which side renders as ASCII characters when variant is "split" |
| `behavior` | `"natural" \| "flap" \| "glide" \| "perch"` | `"natural"` | Flight mode: cycles naturally or locks to flap, glide, or perch |
| `size` | `number` | `380` | Maximum width in pixels; shrinks smoothly to fit its container |
| `speed` | `number` | `1` | Wing-beat and flight speed multiplier |
| `float` | `boolean` | `true` | Enables gentle ambient drift and tilt motion |
| `paused` | `boolean` | `false` | Pauses the animation loop while keeping the current frame |
| `colors` | `[string, string, string?]` | `undefined` | Up to three CSS colors for the line and text gradient |
| `interactive` | `boolean` | `true` | Hovering or tapping startles the butterfly into a brief flutter |
| `ariaLabel` | `string` | `"A butterfly slowly beating its wings"` | Accessible label for the butterfly visual |
| `className` | `string` | `""` | Additional CSS classes merged into the outer container |

## Accessibility

- Container exposes role="img" with a customizable ariaLabel
- Decorative SVG and ASCII <pre> layers are marked aria-hidden
- Honors prefers-reduced-motion by rendering a calm static resting pose
- Uses IntersectionObserver and visibilitychange to pause rendering off-screen or in hidden tabs

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { Butterfly } from "@/components/ui/Butterfly";

export function Demo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <Butterfly variant="split" behavior="natural" size={380} />
    </div>
  );
}
```
