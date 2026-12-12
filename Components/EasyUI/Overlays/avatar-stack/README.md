# Avatar Stack

An interactive, stacked facepile of overlapping avatars that smoothly elevates and scales the hovered avatar to the front with spring physics, revealing the full image and name tooltip.

_Overlapping avatar pile with spring-animated hover elevation and tooltips._

- **Category:** Overlays
- **Source:** https://easyui.site/components/avatar-stack
- **Registry:** https://easyui.site/r/avatar-stack.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/AvatarStack.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-16
- **Badges:** Framer Motion, Interactive, Micro-interactions

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/avatar-stack
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/avatar-stack.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `avatar-stack.tsx` | `src/components/ui/AvatarStack.tsx` | `components/ui/avatar-stack.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Dynamic z-index elevation on hover so the hovered avatar is 100% visible and unclipped
- Spring-animated scale and lift transition powered by Framer Motion
- Floating name tooltip with spring entrance and exit
- Automatic initial extraction when images are unavailable or fail to load
- Truncation badge (+N) with customizable maximum visible avatars

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `avatars` | `AvatarStackItem[]` | `[]` | Array of avatar objects with id, src, alt, and fallback |
| `max` | `number` | `5` | Maximum visible avatars before showing the +N counter |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'lg'` | Dimension variant for each avatar circle |
| `overlap` | `'sm' \| 'md' \| 'lg'` | `'md'` | Negative margin overlap amount between adjacent avatars |
| `showCount` | `boolean` | `true` | Whether to show the +N counter badge for overflow items |
| `showTooltip` | `boolean` | `true` | Whether to show a floating tooltip label on hover |

## Accessibility

- Uses semantic role="group" container with accessible aria labels for remaining count
- Preserves image alt text and falls back to generated initials for screen readers
- Hover tooltip uses pointer-events-none to prevent interfering with clicks

## Example

Upstream `usageCode` from the component's meta file:

```tsx
<AvatarStack
  size="lg"
  overlap="lg"
  avatars={[
    { id: 1, src: 'https://i.pravatar.cc/150?img=1', alt: 'John Doe' },
    { id: 2, src: 'https://i.pravatar.cc/150?img=2', alt: 'Sarah Smith' },
    { id: 3, src: 'https://i.pravatar.cc/150?img=3', alt: 'Mike Johnson' },
    { id: 4, src: 'https://i.pravatar.cc/150?img=4', alt: 'Emily Davis' },
    { id: 5, src: 'https://i.pravatar.cc/150?img=5', alt: 'Alex Wilson' },
    { id: 6, src: 'https://i.pravatar.cc/150?img=6', alt: 'Chris Brown' },
  ]}
/>
```
