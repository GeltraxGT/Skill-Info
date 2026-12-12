# Small Floating Dock

A minimal, gesture-responsive floating dock for quick access to 3-5 primary actions.

_Hover proximity scale & tactile action pills_

- **Category:** Navigation
- **Source:** https://easyui.site/components/small-floating-dock
- **Registry:** https://easyui.site/r/small-floating-dock.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/SmallFloatingDock.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-24
- **Badges:** Framer Motion, Spring Physics, Navigation, Accessible

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/small-floating-dock
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/small-floating-dock.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `small-floating-dock.tsx` | `src/components/ui/SmallFloatingDock.tsx` | `components/ui/small-floating-dock.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Proximity-aware hover scale with elastic spring snap-back physics
- Supports 3 to 5 actions with numeric unread badges and contextual tooltips
- Configurable screen positioning (bottom-right, bottom-center, bottom-left)
- Optional hide-on-scroll behavior with smooth viewport transitions
- Full keyboard tab navigation and WCAG AA focus rings

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `DockItem[]` | `[]` | Array of 3 to 5 action items with icon, label, action, and badge |
| `position` | `'bottom-right' \| 'bottom-center' \| 'bottom-left'` | `'bottom-right'` | Screen placement |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Button sizing scale |
| `hideOnScroll` | `boolean` | `false` | Auto-hides dock during downward scroll |
| `variant` | `'icon-only' \| 'icon-label'` | `'icon-only'` | Icon only with tooltips or labeled buttons |
| `activeId` | `string` | `undefined` | Selected active item ID |

## Accessibility

- Semantic <nav> landmark with role="navigation"
- aria-label on all action buttons and aria-current="page" on active item
- Keyboard focus and tooltip synchronization on Tab / Escape

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { SmallFloatingDock } from "@/components/ui/small-floating-dock";
import { Sparkles, Terminal, Code2, Bell } from "lucide-react";

export function Demo() {
  return (
    <SmallFloatingDock
      position="bottom-right"
      items={[
        { id: '1', label: 'AI Assistant', icon: <Sparkles className="w-4 h-4" />, action: () => {} },
        { id: '2', label: 'Terminal', icon: <Terminal className="w-4 h-4" />, action: () => {} },
        { id: '3', label: 'Editor', icon: <Code2 className="w-4 h-4" />, action: () => {} },
        { id: '4', label: 'Notifications', icon: <Bell className="w-4 h-4" />, action: () => {}, badge: 3 },
      ]}
    />
  );
}
```
