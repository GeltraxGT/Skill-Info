# OriginDropdown

A dropdown with origin-aware expansion — the menu materializes from the chosen side with a slight scale and an inward translation, so its perceived origin is the trigger edge closest to the menu.

_Origin-aware expansion_

- **Category:** Overlays
- **Source:** https://easyui.site/components/origin-dropdown
- **Registry:** https://easyui.site/r/origin-dropdown.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/OriginDropdown.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-03
- **Badges:** Origin-Aware, Spring In, Accessible, Light & Dark

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/origin-dropdown
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/origin-dropdown.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `origin-dropdown.tsx` | `src/components/ui/OriginDropdown.tsx` | `components/ui/origin-dropdown.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Menu expansion originates from one of four sides (top/right/bottom/left)
- Snappy spring (springSnappy) with origin-based transform-origin per side
- Optional items array with icon, description, and destructive variants
- Chevron rotates 180° on open; Escape and outside-click close
- Light/dark theme aware via CSS variables

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `trigger` | `React.ReactNode` | `undefined` | Custom trigger content |
| `items` | `OriginDropdownItem[]` | `undefined` | Menu items (alternative to children) |
| `children` | `React.ReactNode` | `undefined` | Custom menu content |
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'bottom'` | Side the menu opens from |
| `open` | `boolean` | `undefined` | Controlled open state |
| `defaultOpen` | `boolean` | `false` | Initial open state |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Open state change callback |

## Accessibility

- aria-haspopup / aria-expanded / role="menu" / role="menuitem" wired correctly
- Escape and outside-click dismiss the menu
- Disabled items skip the onSelect handler and have proper ARIA

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { OriginDropdown } from "@/components/ui/origin-dropdown";
import { Settings, LogOut, User } from "lucide-react";

export function Demo() {
  return (
    <div className="flex flex-wrap gap-3">
      <OriginDropdown
        trigger="Account"
        side="bottom"
        items={[
          { id: "profile", label: "Profile", description: "Account settings", icon: <User className="w-3.5 h-3.5" /> },
          { id: "settings", label: "Preferences", description: "Theme, motion, layout", icon: <Settings className="w-3.5 h-3.5" /> },
          { id: "signout", label: "Sign out", destructive: true, icon: <LogOut className="w-3.5 h-3.5" /> },
        ]}
      />
      <OriginDropdown
        trigger="Origin top"
        side="top"
        items={[
          { id: "a", label: "Option A" },
          { id: "b", label: "Option B" },
        ]}
      />
    </div>
  );
}
```
