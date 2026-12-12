# Photo Box

Tactile Japanese stationery-inspired photo box featuring frosted glass translucency, sliding paper box mechanics, fanning polaroid prints, and full-bleed image zoom.

_Frosted paper box with fanning polaroids and tactile zoom inspection_

- **Category:** Motion
- **Source:** https://easyui.site/components/photo-box
- **Registry:** https://easyui.site/r/photo-box.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/PhotoBox.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-14
- **Badges:** Polaroid, Stationery, Glassmorphism, Motion, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/photo-box
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/photo-box.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `photo-box.tsx` | `src/components/ui/PhotoBox.tsx` | `components/ui/photo-box.tsx` | registry:ui |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Translucent frosted glass cover with realistic backdrop-blur and warm gradient sheen
- Sliding paper box drawer physics with spring-tuned easing and offset lip reveal
- Tri-slot polaroid fanning layout that expands on hover, tap, or focus
- Click-to-zoom polaroid inspection view with high-res framing and title captions
- Accessible keyboard navigation (Tab through prints, Enter to expand, Esc to dismiss)
- Responsive auto-scaling stage with ResizeObserver keeping pixel-perfect geometry down to mobile screens

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `prints` | `PhotoPrint[]` | `DEFAULT_PRINTS` | Up to 3 photo prints to display inside the box slots (title, caption, src or art) |
| `title` | `string` | `'写真箱'` | Headline kanji or text displayed on the frosted cover |
| `subtitle` | `string` | `'Photo Box · 3 prints'` | Subtext printed beneath the headline title |
| `open` | `boolean` | `undefined` | Optional controlled open state for external hover or trigger controls |
| `className` | `string` | `''` | Optional CSS class overrides applied to the outer stage container |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Callback invoked whenever the box opens or closes |
| `onSelect` | `(id: string \| null) => void` | `undefined` | Callback invoked when an individual polaroid print is inspected or closed |

## Accessibility

- Full keyboard navigation allowing Tab selection and Enter activation of unboxed polaroid prints
- Esc key listener to collapse enlarged polaroids and pinned touch drawers
- ARIA attributes including role="dialog", aria-modal="true", and aria-expanded
- Automatic prefers-reduced-motion detection with instantaneous transitions

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { PhotoBox } from "@/components/ui/photo-box";

export function Demo() {
  return (
    <div className="w-full py-12 flex justify-center">
      <PhotoBox />
    </div>
  );
}
```
