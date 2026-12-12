# Spinner (`spinner`) — PanelUI Web

Something working that has not finished: an arc, spokes, dots, an orbit, a pulse or a dither cell.

- **Category:** Feedback and status
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/spinner/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Spinner`, `SpinnerProps`, `SpinnerVariant`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/spinner
```

Or from npm as `panelui-web/spinner`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Spinner } from "@/components/panelui/spinner"
```

```tsx
<Spinner />
<Spinner variant="dots" size="lg" label="Writing a reply" />

<Button disabled>
  <Spinner size="sm" label="Exporting" />
  Exporting
</Button>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
