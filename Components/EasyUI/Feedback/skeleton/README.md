# Skeleton

Placeholder blocks with a subtle light sweep, text/avatar presets, and a SkeletonReveal container that eases real content in with a gentle rise and un-blur.

_Subtle shimmer sweep and smooth content reveal_

- **Category:** Feedback
- **Source:** https://easyui.site/components/skeleton
- **Registry:** https://easyui.site/r/skeleton.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/skeleton.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-11
- **Badges:** Light Sweep, Content Reveal, Avatar & Text, Light & Dark

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/skeleton
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/skeleton.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `skeleton.tsx` | `src/components/ui/skeleton.tsx` | `components/ui/skeleton.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Quiet shimmer blocks with smooth gradient light sweep animation
- SkeletonReveal transitions seamlessly to live content using fade, subtle rise, and un-blur
- Convenient SkeletonText preset with natural staggered line length distribution
- SkeletonAvatar preset for profile pictures and user thumbnails
- Clean reduced-motion fallback that disables continuous sweeping

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `className` | `string` | `undefined` | CSS classes to size and position the skeleton block |
| `lines` | `number` | `3` | Number of lines for the SkeletonText component |
| `size` | `number` | `40` | Pixel size for the circular SkeletonAvatar component |
| `loading` | `boolean` | `undefined` | Active loading state for the SkeletonReveal wrapper |
| `skeleton` | `React.ReactNode` | `undefined` | Placeholder element rendered while loading is true |

## Accessibility

- Applies aria-hidden to placeholder skeletons to avoid cluttering screen readers
- SkeletonReveal uses role="status" and aria-busy="true" during loading
- Respects prefers-reduced-motion without disorienting fast flashing

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { Skeleton, SkeletonAvatar, SkeletonText, SkeletonReveal } from "@/components/ui/skeleton";

<SkeletonReveal
  loading={isLoading}
  skeleton={
    <div className="flex gap-3">
      <SkeletonAvatar size={40} />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-1/3" />
        <SkeletonText lines={2} />
      </div>
    </div>
  }
>
  <UserCard user={user} />
</SkeletonReveal>
```
