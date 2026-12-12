# Hamburger Menu

An iconic three-line menu toggle that transforms smoothly into a symmetrical close symbol.

_Architectural line morphing & symmetrical spring motion_

- **Category:** Navigation
- **Source:** https://easyui.site/components/hamburger-menu
- **Registry:** https://easyui.site/r/hamburger-menu.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/HamburgerMenu.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-24
- **Badges:** Framer Motion, Spring Physics, Micro-interaction, Accessible

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/hamburger-menu
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/hamburger-menu.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `hamburger-menu.tsx` | `src/components/ui/HamburgerMenu.tsx` | `components/ui/hamburger-menu.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Symmetric line rotation and middle line dissolution with zero layout shift
- Customizable size, stroke thickness, and color tokens
- Keyboard accessible with Space and Enter triggers and Escape close support
- Integrated aria-expanded and dynamic aria-label status updates

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `isOpen` | `boolean` | `` | Active open/closed toggle state |
| `onChange` | `(isOpen: boolean) => void` | `` | Callback fired on user interaction |
| `size` | `number` | `24` | Width and height of the icon bounding box in pixels |
| `color` | `string` | `'currentColor'` | Color of the SVG/CSS line strokes |
| `label` | `string` | `'Menu'` | Accessible name announced to assistive tech |
| `disabled` | `boolean` | `false` | Disables button interactions |

## Accessibility

- Proper <button> element with type="button"
- Dynamic aria-expanded="true|false" and aria-label updates
- Visible focus-visible ring for full keyboard accessibility

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { useState } from "react";
import { HamburgerMenu } from "@/components/ui/hamburger-menu";

export function Demo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <HamburgerMenu
      isOpen={isOpen}
      onChange={setIsOpen}
      size={24}
    />
  );
}
```
