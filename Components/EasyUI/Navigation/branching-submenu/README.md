# Branching Submenu

A spatial submenu that connects parent options to child actions with staged branch motion.

_Animated tree navigation with keyboard support_

- **Category:** Navigation
- **Source:** https://easyui.site/components/branching-submenu
- **Registry:** https://easyui.site/r/branching-submenu.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/BranchingSubmenu.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-28
- **Badges:** Navigation, Keyboard Friendly, Reduced Motion

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/branching-submenu
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/branching-submenu.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `branching-submenu.tsx` | `src/components/ui/BranchingSubmenu.tsx` | `components/ui/branching-submenu.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Parent and child panels communicate hierarchy through position and stagger
- Arrow keys, Enter, and Escape support menu exploration
- Responsive layout stacks cleanly on narrow screens

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `BranchingSubmenuItem[]` | `demo items` | Parent items and optional child branches |
| `label` | `string` | `'Branching navigation'` | Accessible navigation label |

## Accessibility

- Uses a labeled navigation region and focus-visible rings
- Supports Escape to close the branch panel and arrow-key parent navigation
- Reduced motion replaces branch movement with a simple fade

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { BranchingSubmenu } from "@/components/ui/branching-submenu";

export function Demo() {
  return <BranchingSubmenu />;
}
```
