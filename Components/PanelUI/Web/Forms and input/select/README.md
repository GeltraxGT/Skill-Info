# Select (`select`) — PanelUI Web

A button that opens a list of options and shows the one chosen.

- **Category:** Forms and input
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/select/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Select`, `SelectContent`, `SelectContentProps`, `SelectGroup`, `SelectGroupLabel`, `SelectGroupLabelProps`, `SelectGroupProps`, `SelectItem`, `SelectItemProps`, `SelectProps`, `SelectSeparator`, `SelectSeparatorProps`, `SelectTrigger`, `SelectTriggerProps`, `SelectValue`, `SelectValueProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/select
```

Or from npm as `panelui-web/select`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Select } from "@/components/panelui/select"
```

```tsx
<Select items={plans} defaultValue="team">
  <Select.Trigger>
    <Select.Value placeholder="Pick a plan" />
  </Select.Trigger>
  <Select.Content>
    {plans.map((plan) => (
      <Select.Item key={plan.value} value={plan.value} description={plan.price}>
        {plan.label}
      </Select.Item>
    ))}
  </Select.Content>
</Select>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
