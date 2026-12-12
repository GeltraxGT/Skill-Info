# Breadcrumb (`breadcrumb`) — PanelUI Web

The trail of links back up a hierarchy to the page you are on, with the middle folded away when the path runs long.

- **Category:** Navigation
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/breadcrumb/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `./collapse`
- **Exports:** `Breadcrumb`, `BreadcrumbEllipsis`, `BreadcrumbEllipsisProps`, `BreadcrumbItem`, `BreadcrumbItemProps`, `BreadcrumbLink`, `BreadcrumbLinkProps`, `BreadcrumbList`, `BreadcrumbListProps`, `BreadcrumbPage`, `BreadcrumbPageProps`, `BreadcrumbProps`, `BreadcrumbSeparator`, `BreadcrumbSeparatorProps`, `BreadcrumbSize`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/breadcrumb
```

Or from npm as `panelui-web/breadcrumb`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Breadcrumb } from "@/components/panelui/breadcrumb"
```

```tsx
<Breadcrumb>
  <Breadcrumb.List>
    <Breadcrumb.Item>
      <Breadcrumb.Link href="/">Home</Breadcrumb.Link>
    </Breadcrumb.Item>
    <Breadcrumb.Item>
      <Breadcrumb.Link href="/projects">Projects</Breadcrumb.Link>
    </Breadcrumb.Item>
    <Breadcrumb.Item>
      <Breadcrumb.Page>Autumn catalogue</Breadcrumb.Page>
    </Breadcrumb.Item>
  </Breadcrumb.List>
</Breadcrumb>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
