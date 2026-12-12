# Badge (`badge`) — PanelUI Web

A short label for a state or a kind, tinted in its theme colour, with a dot for a state that is still changing.

- **Category:** Data
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/badge/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Badge`, `BadgeProps`, `BadgeSize`, `BadgeVariant`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/badge
```

Or from npm as `panelui-web/badge`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Badge } from "@/components/panelui/badge"
```

```tsx
<Badge>New</Badge>
<Badge variant="success" dot>Paid</Badge>
<Badge variant="info" dot="pulse">Syncing</Badge>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
