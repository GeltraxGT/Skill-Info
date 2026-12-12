# Data Table

A sortable, searchable data table with sticky headers, row selection and range selection, animated bulk actions, paging, responsive stacked cards, and ready-made sparkline and delta cells.

_Sortable, searchable table that becomes stacked cards on mobile_

- **Category:** Forms
- **Source:** https://easyui.site/components/data-table
- **Registry:** https://easyui.site/r/data-table.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/DataTable.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-11-11
- **Badges:** Table, Data, Responsive, Accessible

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/data-table
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/data-table.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `data-table.tsx` | `src/components/ui/DataTable.tsx` | `components/ui/data-table.tsx` | registry:ui |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Three-state column sorting (ascending, descending, off) with natural string comparison and nulls last
- Sticky header with a subtle elevation shadow once the table is scrolled
- Row selection with select-all, indeterminate state, shift-click ranges, and an animated bulk-action bar
- Animated row reordering on sort using Framer Motion layout transitions
- Search across every column accessor, or supply extra searchable text per row
- Show-more paging, an informative empty state, and a clear-search action
- Responsive layout: below the card breakpoint rows become stacked cards with a dedicated sort menu
- Sparkline and DeltaPill cell helpers for trend and percentage-change columns

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `rows` | `T[]` | `required` | Rows to render. Each row must include a stable id |
| `columns` | `DataTableColumn<T>[]` | `required` | Column definitions with headers, accessors, custom cells, alignment, widths, and mobile behavior |
| `getRowLabel` | `(row: T) => string` | `String(row.id)` | Readable row name used by checkbox labels and screen readers |
| `selectable` | `boolean` | `true` | Enables row selection, select-all, and the bulk-action bar |
| `searchable` | `boolean` | `true` | Shows the search field that filters rows |
| `searchPlaceholder` | `string` | `'Search…'` | Placeholder text for the search field |
| `searchText` | `(row: T) => string` | `undefined` | Extra text to match when searching beyond the column accessors |
| `defaultSort` | `SortState` | `null` | Initial sort used when the sort prop is not controlled |
| `sort` | `SortState` | `undefined` | Controlled sort state |
| `onSortChange` | `(sort: SortState) => void` | `undefined` | Callback fired whenever the sort changes |
| `selected` | `Id[]` | `undefined` | Controlled selection state |
| `onSelectionChange` | `(ids: Id[]) => void` | `undefined` | Callback fired whenever the selection changes |
| `bulkActions` | `(selectedIds: Id[]) => ReactNode` | `undefined` | Buttons rendered in the bar while rows are selected |
| `toolbar` | `ReactNode` | `undefined` | Extra controls rendered on the right side of the toolbar |
| `pageSize` | `number` | `20` | Rows shown initially and revealed per "Show more" click. Infinity shows all rows |
| `maxHeight` | `number` | `520` | Table scroll height in pixels before the header sticks |
| `density` | `'comfortable' \| 'compact'` | `'comfortable'` | Row padding and minimum height |
| `cardBreakpoint` | `number` | `640` | Width below which rows render as stacked cards |
| `onRowClick` | `(row: T) => void` | `undefined` | Makes rows interactive and keyboard-activatable |
| `emptyState` | `ReactNode` | `undefined` | Custom content shown when no rows match |
| `ariaLabel` | `string` | `'Data table'` | Accessible name for the table region |
| `className` | `string` | `undefined` | Custom Tailwind class names for the outer wrapper |

## Accessibility

- Uses table, row, columnheader, and cell roles with aria-rowcount, aria-colcount, aria-rowindex, and aria-sort
- Select-all checkbox exposes a mixed aria-checked state and every row checkbox names its row
- Sortable headers are real buttons with visible focus rings and announced sort direction through a live status region
- On mobile the sort control is a labelled native select that keeps keyboard and screen-reader support
- Reduced motion disables row layout animation while preserving all functionality

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { DataTable, Sparkline, DeltaPill, type DataTableColumn } from "@/components/ui/data-table";

interface Product {
  id: number;
  name: string;
  revenue: number;
  trend: number[];
  change: number;
}

const columns: DataTableColumn<Product>[] = [
  { key: "name", header: "Product", primary: true },
  {
    key: "revenue",
    header: "Revenue",
    align: "right",
    cell: (row) => <span className="tabular-nums">${row.revenue.toLocaleString()}</span>,
  },
  { key: "trend", header: "Trend", sortable: false, cell: (row) => <Sparkline data={row.trend} /> },
  { key: "change", header: "Change", align: "right", cell: (row) => <DeltaPill value={row.change} /> },
];

export function Demo() {
  return (
    <DataTable
      rows={rows}
      columns={columns}
      getRowLabel={(row) => row.name}
      defaultSort={{ key: "revenue", dir: "desc" }}
      bulkActions={(ids) => <button type="button">Export {ids.length}</button>}
    />
  );
}
```
