# Pill Navigation

A restrained segmented navigation control with shared pill layout morphing and nested submenu dropdown support.

_Minimal shared-pill navigation continuity with fluid submenus_

- **Category:** Navigation
- **Source:** https://easyui.site/components/pill-navigation
- **Registry:** https://easyui.site/r/pill-navigation.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/PillNavigation.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-28
- **Badges:** Layout Springs, Submenu Dropdown, Accessible, Minimal

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/pill-navigation
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/pill-navigation.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `pill-navigation.tsx` | `src/components/ui/PillNavigation.tsx` | `components/ui/pill-navigation.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Single shared indicator preserves spatial continuity
- Interactive nested submenu with fluid spring entrance and layout morphing
- Dual-tier keyboard navigation for parent tabs and sub-items

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `PillNavigationItem[]` | `demo items` | Navigation items with optional submenu children |
| `defaultValue` | `string` | `first item id` | Initial selected item id |
| `defaultSubValue` | `string` | `undefined` | Initial selected submenu item id |
| `onChange` | `(id: string, subId?: string) => void` | `undefined` | Selection callback |

## Accessibility

- Uses tablist and tab roles with aria-selected and aria-expanded state
- Supports ArrowLeft/ArrowRight for main tabs and ArrowUp/ArrowDown for sub-items
- Reduced motion swaps the moving shared pill for an immediate selected background

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { PillNavigation } from "@/components/ui/pill-navigation";

export function Demo() {
  return (
    <PillNavigation
      items={[
        { id: 'overview', label: 'Overview' },
        {
          id: 'motion',
          label: 'Motion',
          children: [
            { id: 'springs', label: 'Spring Physics' },
            { id: 'caustics', label: 'Liquid Caustics' },
          ],
        },
        { id: 'code', label: 'Code' },
      ]}
      onChange={(mainId, subId) => console.log(mainId, subId)}
    />
  );
}
```
