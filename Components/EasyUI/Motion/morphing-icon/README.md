# Morphing Icon

An animated micro-interaction wrapper that smoothly morphs between two icon states with coordinated rotation, scale, and cross-fade transitions.

_Smooth cross-fade rotation morphing between two icons or states._

- **Category:** Motion
- **Source:** https://easyui.site/components/morphing-icon
- **Registry:** https://easyui.site/r/morphing-icon.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/MorphingIcon.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-16
- **Badges:** Framer Motion, Micro-interactions, Icon Transition

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/morphing-icon
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/morphing-icon.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `morphing-icon.tsx` | `src/components/ui/MorphingIcon.tsx` | `components/ui/morphing-icon.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Coordinated rotation, scaling, and opacity cross-fade for fluid icon transformations
- Supports any icon component (Lucide, Radix, custom SVGs)
- Zero layout shift with absolute positioning within a fixed-size container
- Configurable duration and cubic-bezier easing curve

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `from` | `React.ReactNode` | `undefined` | Default icon element shown when inactive |
| `to` | `React.ReactNode` | `undefined` | Target icon element shown when active |
| `active` | `boolean` | `false` | Whether the target icon state is currently active |
| `duration` | `number` | `0.3` | Duration of the morph transition in seconds |
| `size` | `number` | `20` | Width and height of the icon container in pixels |
| `className` | `string` | `undefined` | Optional CSS class for styling the container |

## Accessibility

- Toggles aria-hidden on inactive states to prevent duplicate announcement by screen readers
- Preserves static container dimensions during rotation to prevent surrounding layout shifts

## Example

Upstream `usageCode` from the component's meta file:

```tsx
<button
  onClick={() => setIsBookmarked((prev) => !prev)}
  className="p-2 rounded-xl bg-surface-raised border border-border hover:bg-surface-hover transition-colors"
  aria-label={isBookmarked ? "Remove bookmark" : "Save bookmark"}
>
  <MorphingIcon
    active={isBookmarked}
    from={<Bookmark className="w-5 h-5 text-text-secondary" />}
    to={<BookmarkCheck className="w-5 h-5 text-emerald-400" />}
    size={20}
  />
</button>
```
