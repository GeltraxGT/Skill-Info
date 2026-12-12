# AI Image Reveal

A particle cloud gathers into a finished image, then resolves from a noisy mosaic into a sharp result.

_Reveal generated images through a particle mosaic_

- **Category:** Motion
- **Source:** https://easyui.site/components/ai-image-reveal
- **Registry:** https://easyui.site/r/ai-image-reveal.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/AIImageReveal.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-11-20
- **Badges:** Canvas, Framer Motion, Reduced Motion, AI UI

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/ai-image-reveal
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/ai-image-reveal.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `ai-image-reveal.tsx` | `src/components/ui/AIImageReveal.tsx` | `components/ui/ai-image-reveal.tsx` | registry:ui |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Animated idle particles while an image is generating
- Particles gather into image colors before the image resolves
- Handles cross-origin images with a graceful generic color fallback
- Honors reduced-motion preferences and pauses offscreen rendering
- Includes replay controls and accessible loading status

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `src` | `string \| null` | `undefined` | Public image URL to reveal; omit while generating. |
| `alt` | `string` | `` | Alternative text for the finished image. |
| `generating` | `boolean` | `derived from src` | Force the generating state while an image URL is present. |
| `aspectRatio` | `number` | `1` | Width divided by height of the image frame. |
| `prompt` | `string` | `` | Optional caption displayed below the image. |
| `generatingLabel` | `string` | `Generating…` | Status pill label while waiting or gathering. |
| `colors` | `string[]` | `` | Optional particle palette as hex colors. |
| `density` | `number` | `1` | Particle density multiplier from 0.4 to 2. |
| `duration` | `number` | `3.2` | Reveal duration in seconds. |
| `crossOrigin` | `"anonymous" \| "use-credentials" \| ""` | `"anonymous"` | Cross-origin mode used when loading the image. |
| `onReveal` | `() => void` | `` | Called after the image reveal completes. |
| `onImageError` | `() => void` | `` | Called if the image URL cannot be loaded. |
| `ref` | `AIImageRevealHandle` | `` | Exposes replay() to play the reveal again. |

## Accessibility

- The finished image receives the supplied alt text.
- A live status announces image generation and completion.
- Canvas decoration is hidden from assistive technology.
- Reduced-motion preferences replace particle animation with a calm fallback.

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { AIImageReveal } from "@/components/ui/AIImageReveal";

const imageUrl = "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85";

export function Demo() {
  return (
    <AIImageReveal
      src={imageUrl}
      alt="Mountain lake at sunset"
      prompt="A quiet lake beneath the mountains"
      aspectRatio={4 / 3}
    />
  );
}
```
