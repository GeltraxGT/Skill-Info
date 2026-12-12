# Selection Basket

A floating bulk-action toolbar that smoothly rises from the bottom of the screen when multiple dataset items are selected, supporting batch operations, horizontal scrolling, and clear triggers.

_Floating bulk-action toolbar for multi-item batch operations and export flows_

- **Category:** Overlays
- **Source:** https://easyui.site/components/selection-basket
- **Registry:** https://easyui.site/r/selection-basket.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/SelectionBasket.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-21
- **Badges:** Bulk Actions, Toolbars, Overlays

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/selection-basket
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/selection-basket.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `selection-basket.tsx` | `src/components/ui/SelectionBasket.tsx` | `components/ui/selection-basket.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Appears naturally with spring rise physics as soon as selected count > 0
- Responsive horizontal scrolling action container preventing mobile cutoff
- Integrated batch action buttons (Delete, Move, Export, Share)
- Dynamic select all / clear all selection toggle synchronization
- Accessible role="toolbar" keyboard navigation and focus rings

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `selectedCount` | `number` | `0` | Current number of selected items |
| `totalCount` | `number` | `undefined` | Total item universe count |
| `actions` | `SelectionActionItem[]` | `[...]` | List of bulk action definitions |
| `onClearSelection` | `() => void` | `undefined` | Callback fired when user clears selection |
| `onSelectAll` | `() => void` | `undefined` | Callback fired when user selects all |

## Accessibility

- ARIA role="toolbar" and aria-label="Bulk actions toolbar"
- Keyboard navigable action items with tab and arrow keys

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { SelectionBasket } from "@/components/ui/selection-basket";

export function Demo() {
  const [selected, setSelected] = useState<string[]>(['item-1', 'item-2']);

  return (
    <SelectionBasket
      selectedCount={selected.length}
      totalCount={10}
      onClearSelection={() => setSelected([])}
      actions={[
        { id: 'export', label: 'Export', onClick: () => console.log('Exporting') },
        { id: 'delete', label: 'Delete', variant: 'danger', onClick: () => console.log('Deleting') }
      ]}
    />
  );
}
```
