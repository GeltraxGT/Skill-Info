# SlidePagination

A pagination control where the active indicator slides between pages rather than instantly switching. The active background uses shared layoutId so the indicator visibly travels from one item to the next.

_Active indicator slides between pages_

- **Category:** Navigation
- **Source:** https://easyui.site/components/slide-pagination
- **Registry:** https://easyui.site/r/slide-pagination.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/SlidePagination.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-03
- **Badges:** Shared Layout, Indicator Travel, Accessible, Light & Dark

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/slide-pagination
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/slide-pagination.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `slide-pagination.tsx` | `src/components/ui/SlidePagination.tsx` | `components/ui/slide-pagination.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Active background uses framer-motion shared layoutId for visible travel between pages
- Snappy spring (springSnappy) drives the indicator for a precise, physical feel
- Configurable siblingCount for windowed page ranges with ellipsis
- Optional previous / next controls; disabled at boundaries
- Light/dark theme aware — works in both palettes

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `pageCount` | `number` | `undefined` | Total number of pages |
| `page` | `number` | `undefined` | Controlled current page |
| `defaultPage` | `number` | `1` | Initial current page (uncontrolled) |
| `siblingCount` | `number` | `1` | Visible pages around the current one |
| `onChange` | `(page: number) => void` | `undefined` | Page change callback |
| `showControls` | `boolean` | `true` | Show previous / next buttons |

## Accessibility

- aria-current="page" on the active item; aria-label per page button
- Disabled state on prev/next at boundaries
- Focus-ring visible on keyboard navigation

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { SlidePagination } from "@/components/ui/slide-pagination";

export function Demo() {
  return (
    <div className="flex items-center justify-center">
      <SlidePagination pageCount={12} defaultPage={5} siblingCount={1} />
    </div>
  );
}
```
