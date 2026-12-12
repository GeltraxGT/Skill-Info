# Input (`input`) — PanelUI Web

A single line to type into, with icons, units and buttons set inside its box.

- **Category:** Forms and input
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/input/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Input`, `InputAddon`, `InputAddonProps`, `InputGroup`, `InputGroupProps`, `InputProps`, `InputSize`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/input
```

Or from npm as `panelui-web/input`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Input } from "@/components/panelui/input"
```

```tsx
<Input placeholder="you@company.com" type="email" />

<Input.Group>
  <Input.Addon>
    <SearchIcon />
  </Input.Addon>
  <Input placeholder="Search" aria-label="Search" />
  <Input.Addon align="end">
    <kbd>⌘K</kbd>
  </Input.Addon>
</Input.Group>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
