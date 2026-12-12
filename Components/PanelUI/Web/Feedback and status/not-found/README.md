# Not Found (`not-found`) — PanelUI Web

An error code drawn in pixels that come apart near the pointer, with a title and a way out.

- **Category:** Feedback and status
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/not-found/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `./glyphs`
- **Exports:** `NotFound`, `NotFoundActions`, `NotFoundActionsProps`, `NotFoundCode`, `NotFoundCodeProps`, `NotFoundColor`, `NotFoundDescription`, `NotFoundDescriptionProps`, `NotFoundEffect`, `NotFoundProps`, `NotFoundTitle`, `NotFoundTitleProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/not-found
```

Or from npm as `panelui-web/not-found`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Not Found } from "@/components/panelui/not-found"
```

```tsx
<NotFound>
  <NotFound.Code code="404" />
  <NotFound.Title>Nothing lives at this address</NotFound.Title>
  <NotFound.Description>The link may be mistyped, or the page has moved.</NotFound.Description>
  <NotFound.Actions>
    <a href="/">Take me home</a>
  </NotFound.Actions>
</NotFound>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
