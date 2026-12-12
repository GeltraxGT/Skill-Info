# Canvas (`canvas`) — PanelUI Web

A surface of dots, lines or crosses for other components to sit on, with a light that can follow the pointer.

- **Category:** Layout and structure
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/canvas/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Canvas`, `CanvasContent`, `CanvasContentProps`, `CanvasFade`, `CanvasPattern`, `CanvasPatternProps`, `CanvasPatternVariant`, `CanvasProps`, `CanvasSpotlight`, `CanvasSpotlightProps`, `CanvasViewport`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/canvas
```

Or from npm as `panelui-web/canvas`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Canvas } from "@/components/panelui/canvas"
```

```tsx
<Canvas className="h-96">
  <Canvas.Pattern variant="dots" />
  <Canvas.Spotlight />
  <Canvas.Content>…</Canvas.Content>
</Canvas>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
