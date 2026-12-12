# Command Menu

A global keyboard-first command palette with fuzzy filtering, category badges, and keyboard arrow controls.

_Global ⌘K fuzzy palette with category grouping_

- **Category:** Overlays
- **Source:** https://easyui.site/components/command-menu
- **Registry:** https://easyui.site/r/command-menu.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/CommandMenu.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-01
- **Badges:** Keyboard First, ⌘K / Ctrl+K, Fuzzy Filtering

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/command-menu
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/command-menu.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `command-menu.tsx` | `src/components/ui/CommandMenu.tsx` | `components/ui/command-menu.tsx` | registry:ui |
| `github-icon.tsx` | `src/components/icons/GithubIcon.tsx` | `components/icons/github-icon.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `constants.ts` | `src/lib/constants.ts` | `lib/constants.ts` | registry:lib |
| `AccessibleDialog.tsx` | `src/lib/AccessibleDialog.tsx` | `lib/AccessibleDialog.tsx` | registry:lib |

## Dependencies

- npm: `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Global hotkey listener (⌘K / Ctrl+K)
- Arrow key navigation with wrapping
- Category badges and action shortcuts

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `isOpen` | `boolean` | `false` | Control visibility |
| `onClose` | `() => void` | `Required` | Close handler callback |

## Accessibility

- ARIA combobox pattern
- Keyboard-only navigation

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { CommandMenu } from "@/components/ui/command-menu";
import { useState } from "react";

export function Demo() {
  const [open, setOpen] = useState(false);
  return <CommandMenu isOpen={open} onClose={() => setOpen(false)} />;
}
```
