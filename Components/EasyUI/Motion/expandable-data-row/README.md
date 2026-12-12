# Expandable Data Row

A polished table component with fluid accordion row unfolding, revealing deep metadata, audit activity feeds, and quick actions, with automatic card restructuring on mobile viewports.

_Smooth unfolding table row with deep metadata and responsive mobile conversion_

- **Category:** Motion
- **Source:** https://easyui.site/components/expandable-data-row
- **Registry:** https://easyui.site/r/expandable-data-row.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/ExpandableDataRow.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-21
- **Badges:** Tables, Accordion Motion, Responsive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/expandable-data-row
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/expandable-data-row.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `expandable-data-row.tsx` | `src/components/ui/ExpandableDataRow.tsx` | `components/ui/expandable-data-row.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Soft accordion expansion unfolding details directly beneath rows without modals
- Single or multi-row simultaneous expansion modes
- Full metadata breakdown with account metrics and historical activity timeline
- Adaptive layout engine transforming desktop table into touch cards on mobile devices
- Integrated quick actions with one-click email copying and callback hooks

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `DataRowItem[]` | `[...]` | Data records with user, status, revenue, and metadata |
| `allowMultiple` | `boolean` | `false` | Permit multiple expanded rows concurrently |
| `defaultExpandedIds` | `string[]` | `['usr_01']` | Initially expanded row identifiers |
| `isLoading` | `boolean` | `false` | Displays pulse skeleton loaders during data fetch |
| `onRowAction` | `(action: string, row: DataRowItem) => void` | `undefined` | Callback fired on row action buttons |

## Accessibility

- Aria-expanded attributes and keyboard navigation (Enter, Space, Tab)
- Semantic table row and button hierarchy compliant with WCAG 2.1 AA
- Reduced motion support with instant height visibility toggle

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { ExpandableDataRow } from "@/components/ui/expandable-data-row";

export function Demo() {
  return (
    <ExpandableDataRow
      items={[
        {
          id: "usr_01",
          user: { name: "Sarah Connor", email: "sarah@cyberdyne.io" },
          status: "active",
          revenue: "$4,280",
          date: "Oct 24, 2026",
          metadata: { plan: "Enterprise Plus", sessions: 482 },
        }
      ]}
    />
  );
}
```
