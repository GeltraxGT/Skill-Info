# Floating Action Dock

A floating quick-action toolbar inspired by macOS dock physics with smooth magnification and subtle tooltips.

_Magnification curve with physical spring feedback_

- **Category:** Navigation
- **Source:** https://easyui.site/components/floating-action-dock
- **Registry:** https://easyui.site/r/floating-action-dock.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/FloatingActionDock.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-12
- **Badges:** Pointer Physics, Magnification Curve, Tooltips

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/floating-action-dock
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/floating-action-dock.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `floating-action-dock.tsx` | `src/components/ui/FloatingActionDock.tsx` | `components/ui/floating-action-dock.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Continuous distance interpolation curve
- Tooltips with instant spring opacity
- Active status indicator dot

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `DockItem[]` | `[]` | Dock icons with labels, actions, and icons |
| `activeId` | `string` | `undefined` | Current active item identifier |

## Accessibility

- Standard aria-labels for every button item
- Accessible keyboard focus

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { FloatingActionDock } from "@/components/ui/floating-action-dock";
import { Terminal, Code2, Sparkles, Settings } from "lucide-react";

export function Demo() {
  const items = [
    { id: 'terminal', label: 'Terminal', icon: <Terminal /> },
    { id: 'editor', label: 'Editor', icon: <Code2 /> },
    { id: 'ai', label: 'AI Assistant', icon: <Sparkles /> },
  ];
  return <FloatingActionDock items={items} activeId="terminal" />;
}
```
