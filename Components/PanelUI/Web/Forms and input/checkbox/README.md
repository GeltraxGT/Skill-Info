# Checkbox (`checkbox`) — PanelUI Web

One choice that is on or off, with a tick that draws itself and a parent box for a group.

- **Category:** Forms and input
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/checkbox/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Checkbox`, `CheckboxColor`, `CheckboxGroup`, `CheckboxGroupProps`, `CheckboxProps`, `CheckboxSize`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/checkbox
```

Or from npm as `panelui-web/checkbox`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Checkbox } from "@/components/panelui/checkbox"
```

```tsx
<Label>
  <Checkbox defaultChecked />
  <Label.Text>Email me a receipt</Label.Text>
</Label>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
