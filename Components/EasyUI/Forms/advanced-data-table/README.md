# Advanced Data Table

A powerful, accessible data table component with multi-column sorting, faceted filters, global search, row selection, bulk actions, expandable sub-rows, and pagination.

_Enterprise-grade data table with sorting, filtering, selection, and expandable rows_

- **Category:** Forms
- **Source:** https://easyui.site/components/advanced-data-table
- **Registry:** https://easyui.site/r/advanced-data-table.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/AdvancedDataTable.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-21
- **Badges:** Table, Interactive, Enterprise, Accessible

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/advanced-data-table
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/advanced-data-table.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `advanced-data-table.tsx` | `src/components/ui/AdvancedDataTable.tsx` | `components/ui/advanced-data-table.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Multi-state column sorting with clean directional indicator icons
- Global live search with instant filtering across all data fields
- Faceted filter chips with multi-selection and reset counters
- Indeterminate select-all checkbox, row selection, and animated bulk actions drawer
- Smooth Framer Motion expandable rows for nested data and telemetry inspection
- Configurable pagination with page size dropdown and first/last page jump buttons
- Dynamic column visibility toggle menu to hide or show columns on demand
- Polished skeleton loading and informative empty state with clear filters trigger

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `data` | `T[]` | `[]` | Array of data records to render in the table |
| `columns` | `ColumnDef<T>[]` | `[]` | Column configuration defining headers, accessors, sorting, filtering, and custom cell renderers |
| `title` | `string` | `undefined` | Optional table title displayed in the toolbar |
| `searchPlaceholder` | `string` | `'Search records...'` | Placeholder text for the global search input |
| `defaultPageSize` | `number` | `10` | Initial number of records to show per page |
| `renderSubComponent` | `(row: T) => ReactNode` | `undefined` | Render prop function for expandable row sub-details |
| `onBulkDelete` | `(selectedIds: string[]) => void` | `undefined` | Callback fired when user executes bulk deletion |
| `onBulkExport` | `(selectedIds: string[]) => void` | `undefined` | Callback fired when user clicks bulk export |
| `isLoading` | `boolean` | `false` | Renders animated skeleton placeholders when true |
| `error` | `string \| null` | `null` | Renders an error state banner when present |
| `className` | `string` | `undefined` | Custom Tailwind class names for styling overrides |

## Accessibility

- Uses semantic HTML <table>, <thead>, <tbody>, <th>, <tr>, <td> elements with appropriate ARIA attributes
- Select-all checkbox supports aria-label and programmatic HTML indeterminate state
- Expandable row triggers declare aria-expanded and descriptive screen-reader labels
- Sortable header buttons announce current sort direction via text and icons
- Full keyboard navigation support with visible focus rings on all interactive elements

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { AdvancedDataTable, type ColumnDef } from "@/components/ui/advanced-data-table";

interface UserRecord {
  id: string;
  name: string;
  role: string;
  status: 'active' | 'pending';
}

const columns: ColumnDef<UserRecord>[] = [
  { id: 'name', header: 'User', accessorKey: 'name', sortable: true },
  { id: 'role', header: 'Role', accessorKey: 'role', sortable: true },
  { id: 'status', header: 'Status', accessorKey: 'status', filterable: true },
];

export function Demo() {
  const data: UserRecord[] = [
    { id: '1', name: 'Alex Chen', role: 'Engineer', status: 'active' },
    { id: '2', name: 'Elena Rostova', role: 'Designer', status: 'pending' },
  ];

  return (
    <AdvancedDataTable
      title="Team Members"
      data={data}
      columns={columns}
      onBulkDelete={(ids) => console.log('Delete:', ids)}
    />
  );
}
```
