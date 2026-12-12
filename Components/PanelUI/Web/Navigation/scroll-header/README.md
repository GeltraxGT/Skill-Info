# Scroll Header (`scroll-header`) — PanelUI Web

A page title with room around it that hands over to a compact sticky bar as the reader scrolls.

- **Category:** Navigation
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/scroll-header/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `../../lib/cn`, `./scroll-header-math`
- **Exports:** `ScrollHeader`, `ScrollHeaderActions`, `ScrollHeaderActionsProps`, `ScrollHeaderBar`, `ScrollHeaderBarProps`, `ScrollHeaderCover`, `ScrollHeaderCoverProps`, `ScrollHeaderDescription`, `ScrollHeaderDescriptionProps`, `ScrollHeaderLarge`, `ScrollHeaderLargeProps`, `ScrollHeaderProps`, `ScrollHeaderScrollSource`, `ScrollHeaderSurface`, `ScrollHeaderTitle`, `ScrollHeaderTitleProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/scroll-header
```

Or from npm as `panelui-web/scroll-header`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Scroll Header } from "@/components/panelui/scroll-header"
```

```tsx
<ScrollHeader>
  <ScrollHeader.Cover />
  <ScrollHeader.Bar>
    <ScrollHeader.Title>Field notes</ScrollHeader.Title>
    <ScrollHeader.Actions>
      <Button variant="ghost" size="icon" aria-label="Share">
        <ShareIcon />
      </Button>
    </ScrollHeader.Actions>
  </ScrollHeader.Bar>
  <ScrollHeader.Large>
    <ScrollHeader.Description>Issue 12 · November</ScrollHeader.Description>
    <ScrollHeader.Title>Field notes from the coast</ScrollHeader.Title>
  </ScrollHeader.Large>
  <article>{body}</article>
</ScrollHeader>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
