# Morphing Blob

An ambient, accessible SVG blob background that continuously morphs with spring physics and subtly follows the cursor for a fluid, interactive visual effect.

_Fluid spring-physics blob with cursor interaction_

- **Category:** Motion
- **Source:** https://easyui.site/components/morphing-blob
- **Registry:** https://easyui.site/r/morphing-blob.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/MorphingBlob.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-09T12:15:29.957Z
- **Badges:** Motion, SVG, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/morphing-blob
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/morphing-blob.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `morphing-blob.tsx` | `src/components/ui/MorphingBlob.tsx` | `components/ui/morphing-blob.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Spring-physics anchor points with Catmull-Rom smoothing for a fluid, organic shape
- Smooth cursor-follow interaction with configurable strength and responsiveness
- Imperative per-frame path updates for smooth animation without unnecessary React re-renders
- Independently configurable SVG width and height
- Customizable point count, radius, variance, speed, stiffness, and damping
- Configurable gradient start and end colors
- Automatically respects the prefers-reduced-motion accessibility preference
- Pointer-events disabled by default so the decorative blob never blocks foreground interactions

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `width` | `number` | `400` | Width of the SVG viewport in pixels |
| `height` | `number` | `400` | Height of the SVG viewport in pixels |
| `points` | `number` | `8` | Number of anchor points used to construct the blob shape |
| `baseRadius` | `number` | `120` | Resting radius of the blob in pixels |
| `variance` | `number` | `28` | Maximum radius variation applied to each anchor point during morphing |
| `speed` | `number` | `0.7` | Controls how frequently new random morph targets are generated |
| `stiffness` | `number` | `45` | Spring stiffness controlling how strongly anchor points move toward their targets |
| `damping` | `number` | `9` | Spring damping controlling the resistance and smoothness of the blob motion |
| `cursorFollow` | `boolean` | `true` | Enables or disables cursor-follow interaction |
| `cursorStrength` | `number` | `0.35` | Controls how strongly the blob moves toward the cursor position |
| `cursorSmoothness` | `number` | `0.08` | Controls how smoothly the blob catches up to the cursor; lower values create more fluid trailing motion |
| `colors` | `[string, string]` | `['#7C3AED', '#06B6D4']` | Two colors used for the blob gradient, from start to end |
| `className` | `string` | `undefined` | Additional CSS classes for positioning, sizing, opacity, layering, and other styling |

## Accessibility

- Respects the prefers-reduced-motion media query by freezing the blob in its static resting shape
- Uses aria-hidden="true" because the blob is purely decorative
- Uses role="presentation" to communicate that the SVG has no meaningful semantic content
- Uses pointer-events-none so the decorative element never intercepts clicks, hover, or other pointer interactions

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { MorphingBlob } from "@/components/ui/morphing-blob";

export function Demo() {
  return (
    <div className="relative h-96 w-full overflow-hidden rounded-2xl bg-[#0E0E0E]">
      <MorphingBlob
        width={600}
        height={400}
        cursorFollow
        cursorStrength={0.35}
        cursorSmoothness={0.08}
        colors={['#7C3AED', '#06B6D4']}
        className="absolute -top-20 -left-20 opacity-70"
      />

      <div className="relative z-10 p-8 text-white">
        Content sits above the blob.
      </div>
    </div>
  );
}
```
