# Pagination (`pagination`) — PanelUI Web

Page controls for a long result set: the pages near you, the gaps between them, and a way across.

- **Category:** Navigation
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/pagination/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `tailwind-variants`
- **Internal imports:** `../../lib/cn`, `./pagination-range`
- **Exports:** `Pagination`, `PaginationEllipsis`, `PaginationEllipsisProps`, `PaginationItem`, `PaginationItemProps`, `PaginationItemValue`, `PaginationLink`, `PaginationLinkProps`, `PaginationNext`, `PaginationNextProps`, `PaginationPrevious`, `PaginationPreviousProps`, `PaginationProps`, `PaginationSize`, `PaginationStatus`, `PaginationStatusProps`, `PaginationSummary`, `PaginationSummaryProps`, `PaginationVariant`, `clampPage`, `paginationRange`, `paginationSpan`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/pagination
```

Or from npm as `panelui-web/pagination`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Pagination } from "@/components/panelui/pagination"
```

```tsx
<Pagination count={12} page={page} onPageChange={setPage}>
  <Pagination.Status page={page} pageSize={20} total={240} />
</Pagination>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
