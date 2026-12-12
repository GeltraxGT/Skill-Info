# Tilt Card (`tilt-card`) — PanelUI Web

A card that leans towards the pointer, with layers inside it that move by their depth.

- **Category:** Layout and structure
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/tilt-card/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `TiltCard`, `TiltCardColor`, `TiltCardDescription`, `TiltCardDescriptionProps`, `TiltCardLayer`, `TiltCardLayerProps`, `TiltCardProps`, `TiltCardTitle`, `TiltCardTitleProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/tilt-card
```

Or from npm as `panelui-web/tilt-card`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Tilt Card } from "@/components/panelui/tilt-card"
```

```tsx
<TiltCard color="info" cardClassName="p-5">
  <TiltCard.Layer depth={24}>{figure}</TiltCard.Layer>
  <TiltCard.Layer depth={8}>
    <TiltCard.Title>Sync</TiltCard.Title>
    <TiltCard.Description>Changes reach your other devices in seconds.</TiltCard.Description>
  </TiltCard.Layer>
</TiltCard>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
