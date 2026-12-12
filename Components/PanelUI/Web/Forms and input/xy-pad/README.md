# XY Pad (`xy-pad`) — PanelUI Web

Two numbers set with one drag: a point moved across a field.

- **Category:** Forms and input
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/xy-pad/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `XYPad`, `XYPadColor`, `XYPadPoint`, `XYPadProps`, `XYPadValue`, `XYPadValueProps`, `xyPadVariants`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/xy-pad
```

Or from npm as `panelui-web/xy-pad`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { XY Pad } from "@/components/panelui/xy-pad"
```

```tsx
<XYPad label="Framing" defaultValue={{ x: 0.3, y: -0.2 }}>
  <XYPad.Value />
</XYPad>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
