# Label (`label`) — PanelUI Web

The name of a field, with its required mark, a hint and an action on one line.

- **Category:** Forms and input
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/label/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Label`, `LabelAction`, `LabelActionProps`, `LabelHint`, `LabelHintProps`, `LabelProps`, `LabelText`, `LabelTextProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/label
```

Or from npm as `panelui-web/label`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Label } from "@/components/panelui/label"
```

```tsx
<Label htmlFor="email" required>
  Email
</Label>
<Input id="email" type="email" required />

<Label htmlFor="password">
  <Label.Text>Password</Label.Text>
  <Label.Action>
    <a href="/reset">Forgot it?</a>
  </Label.Action>
</Label>
<Input id="password" type="password" />
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
