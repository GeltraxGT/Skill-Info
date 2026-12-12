# Combobox (`combobox`) — PanelUI Web

A text field that filters a list of options as you type.

- **Category:** Forms and input
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/combobox/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `../../lib/cn`, `../spinner`
- **Exports:** `Combobox`, `ComboboxGroup`, `ComboboxGroupProps`, `ComboboxItem`, `ComboboxItemProps`, `ComboboxMode`, `ComboboxPresentation`, `ComboboxProps`, `ComboboxSelection`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/combobox
```

Or from npm as `panelui-web/combobox`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Combobox } from "@/components/panelui/combobox"
```

```tsx
<Combobox value={framework} onValueChange={setFramework} placeholder="Search frameworks" clearable>
  <Combobox.Item value="expo" label="Expo" />
  <Combobox.Item value="next" label="Next.js" />
</Combobox>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
