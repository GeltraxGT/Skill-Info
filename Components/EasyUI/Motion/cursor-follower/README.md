# Cursor Follower

A smooth spring-based cursor follower with customizable physics, velocity scaling, and custom child icons or badges.

_Spring-damped pointer follower with custom icon content_

- **Category:** Motion
- **Source:** https://easyui.site/components/cursor-follower
- **Registry:** https://easyui.site/r/cursor-follower.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/CursorFollower.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-09
- **Badges:** Framer Motion, Spring Physics, Interactive, Micro-Animation

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/cursor-follower
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/cursor-follower.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `cursor-follower.tsx` | `src/components/ui/CursorFollower.tsx` | `components/ui/cursor-follower.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Configurable spring dynamics (stiffness, damping, and mass)
- Dynamic velocity scaling when pointer is in motion
- Automatic viewport departure detection and graceful exit
- Reduced motion support with instant 1:1 hardware coordinate mapping
- Supports any custom React icon, text pill, or visual indicator

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | `undefined` | Custom icon, text badge, or React element displayed inside the cursor follower. |
| `size` | `number` | `40` | Width and height of the cursor follower in pixels. |
| `offsetX` | `number` | `0` | Horizontal offset from the cursor coordinates. |
| `offsetY` | `number` | `0` | Vertical offset from the cursor coordinates. |
| `stiffness` | `number` | `450` | Spring stiffness controlling how rapidly the follower catches up to the cursor. |
| `damping` | `number` | `32` | Spring damping controlling the smoothness and friction of deceleration. |
| `mass` | `number` | `0.5` | Spring mass controlling inertia and physical weight. |
| `scaleOnMove` | `boolean` | `true` | Scales the cursor follower slightly while the pointer is in active motion. |
| `hideOnLeave` | `boolean` | `true` | Hides the cursor follower when the pointer leaves the browser window or viewport. |
| `className` | `string` | `undefined` | Optional custom Tailwind CSS utility classes. |

## Accessibility

- Includes aria-hidden="true" and pointer-events-none so it never intercepts underlying click or keyboard interactions
- Bypasses spring oscillation under prefers-reduced-motion for zero visual vestibular strain

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { CursorFollower } from "@/components/ui/cursor-follower";
import { ArrowUpRight } from "lucide-react";

export function Demo() {
  return (
    <CursorFollower size={44}>
      <div className="flex h-full w-full items-center justify-center rounded-full bg-white text-black shadow-lg">
        <ArrowUpRight className="h-4 w-4" />
      </div>
    </CursorFollower>
  );
}
```
