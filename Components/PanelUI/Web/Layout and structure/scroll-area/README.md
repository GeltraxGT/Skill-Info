# Scroll Area (`scroll-area`) — PanelUI Web

A box that scrolls, with a thin scrollbar laid over its content in place of the browser's own.

- **Category:** Layout and structure
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/scroll-area/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `ScrollArea`, `ScrollAreaContent`, `ScrollAreaContentProps`, `ScrollAreaCorner`, `ScrollAreaCornerProps`, `ScrollAreaOrientation`, `ScrollAreaProps`, `ScrollAreaRoot`, `ScrollAreaRootProps`, `ScrollAreaScrollbar`, `ScrollAreaScrollbarProps`, `ScrollAreaViewport`, `ScrollAreaViewportProps`, `scrollAreaVariants`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/scroll-area
```

Or from npm as `panelui-web/scroll-area`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Scroll Area } from "@/components/panelui/scroll-area"
```

```tsx
<ScrollArea className="h-80 rounded-2xl border">
  <article>…</article>
</ScrollArea>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
