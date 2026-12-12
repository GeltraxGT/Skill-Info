# Spotlight Search

A global command palette and search overlay triggered by ⌘K featuring real-time fuzzy filtering, moving active highlight springs, kbd shortcuts, and full keyboard navigation.

_Global ⌘K search overlay with moving highlight spring physics_

- **Category:** Overlays
- **Source:** https://easyui.site/components/spotlight-search
- **Registry:** https://easyui.site/r/spotlight-search.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/SpotlightSearch.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-21
- **Badges:** Command Palette, Search, Overlays

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/spotlight-search
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/spotlight-search.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `spotlight-search.tsx` | `src/components/ui/SpotlightSearch.tsx` | `components/ui/spotlight-search.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |
| `constants.ts` | `src/lib/constants.ts` | `lib/constants.ts` | registry:lib |
| `AccessibleDialog.tsx` | `src/lib/AccessibleDialog.tsx` | `lib/AccessibleDialog.tsx` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Global keyboard listener for ⌘K / Ctrl+K and Escape dismissal
- Animated active highlight tracking item selection with layoutId spring physics
- Categorized search results with contextual icons and technical kbd badges
- Dimmed backdrop with subtle blur preserving focus on command box
- Full arrow key navigation and Enter selection execution

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `false` | Controlled visibility state |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Callback fired when modal visibility toggles |
| `items` | `SpotlightSearchItem[]` | `[...]` | List of searchable actions and components |
| `placeholder` | `string` | `'Search components, actions...'` | Input placeholder text |
| `onSelect` | `(item: SpotlightSearchItem) => void` | `undefined` | Callback fired when item is chosen |

## Accessibility

- Aria-expanded and aria-autocomplete attributes on input
- Complete keyboard control (Up/Down arrows, Enter, Escape)
- Traps focus within dialog while active and restores focus on close

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { SpotlightSearch } from "@/components/ui/spotlight-search";

export function Demo() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen(true)}>Press ⌘K to search</button>
      <SpotlightSearch open={open} onOpenChange={setOpen} />
    </div>
  );
}
```
