# Table of Contents (`table-of-contents`) — PanelUI Web

The sections of a long page as a quiet rail, with one mark that moves to what you are reading.

- **Category:** Navigation
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/table-of-contents/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `./spy`
- **Exports:** `TableOfContents`, `TableOfContentsCode`, `TableOfContentsCodeProps`, `TableOfContentsItem`, `TableOfContentsItemProps`, `TableOfContentsLink`, `TableOfContentsLinkProps`, `TableOfContentsList`, `TableOfContentsListProps`, `TableOfContentsProps`, `TableOfContentsTitle`, `TableOfContentsTitleProps`, `TableOfContentsVariant`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/table-of-contents
```

Or from npm as `panelui-web/table-of-contents`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Table of Contents } from "@/components/panelui/table-of-contents"
```

```tsx
<TableOfContents defaultValue="install" offset={80}>
  <TableOfContents.Title>On this page</TableOfContents.Title>
  <TableOfContents.List>
    <TableOfContents.Item value="install">
      <TableOfContents.Link href="#install">Install</TableOfContents.Link>
    </TableOfContents.Item>
    <TableOfContents.Item value="configure" depth={1}>
      <TableOfContents.Link href="#configure">Configure</TableOfContents.Link>
    </TableOfContents.Item>
    <TableOfContents.Item value="api">
      <TableOfContents.Link href="#api">API reference</TableOfContents.Link>
    </TableOfContents.Item>
  </TableOfContents.List>
</TableOfContents>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
