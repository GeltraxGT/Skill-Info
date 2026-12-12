# Dock

macOS-style dock with cursor magnification.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 1.4 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/dock
- **Registry:** https://velora.colorlib.com/r/dock.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/dock.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/dock
```

## Files

- `dock.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### Dock
- `children: React.ReactNode`
- `className?: string`
- `baseSize?: number` (default `40`) — Icon size at rest, px
- `magnification?: number` (default `64`) — Icon size under the cursor, px
- `distance?: number` (default `140`) — Cursor influence radius, px

#### DockIcon
- `children: React.ReactNode`
- `className?: string`
- `label?: string` — Accessible name; also used as the tooltip title
- `href?: string` — Render as a link to this URL instead of a button
- `onClick?: React.MouseEventHandler<HTMLElement>` — Click handler for the button (or link)

## Accessibility

- Reduced motion: Icons stay at their base size and never magnify; only the hover color change remains.
- Keyboard: Each DockIcon is a native button, or a link when href is set, reachable with Tab and activated with Enter (and Space for buttons); focus shows a ring and magnifies the icon and its neighbours.
- Screen readers: Each icon is announced as a button or link named by its label prop.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import {
  GaugeIcon,
  LayersIcon,
  PaletteIcon,
  RocketIcon,
  ZapIcon,
} from "lucide-react";

import { Dock, DockIcon } from "@/components/velora/dock";

export default function DockDemo() {
  return (
    <Dock>
      <DockIcon label="Layers">
        <LayersIcon className="size-5" />
      </DockIcon>
      <DockIcon label="Palette">
        <PaletteIcon className="size-5" />
      </DockIcon>
      <DockIcon label="Speed">
        <GaugeIcon className="size-5" />
      </DockIcon>
      <DockIcon label="Energy">
        <ZapIcon className="size-5" />
      </DockIcon>
      <DockIcon label="Launch">
        <RocketIcon className="size-5" />
      </DockIcon>
    </Dock>
  );
}
```
