# Table (`table`) — PanelUI Web

Rows of records with the same columns, with numbers aligned and a header that stays pinned.

- **Category:** Data
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/table/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Table`, `TableAlign`, `TableBody`, `TableCaption`, `TableCell`, `TableCellProps`, `TableDensity`, `TableFooter`, `TableHead`, `TableHeadProps`, `TableHeader`, `TableProps`, `TableRow`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/table
```

Or from npm as `panelui-web/table`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Table } from "@/components/panelui/table"
```

```tsx
<Table>
  <Table.Header>
    <Table.Row>
      <Table.Head>Invoice</Table.Head>
      <Table.Head align="end">Amount</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row>
      <Table.Cell>INV-2041</Table.Cell>
      <Table.Cell align="end">£1,280.00</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
