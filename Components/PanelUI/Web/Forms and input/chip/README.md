# Chip (`chip`) — PanelUI Web

A pill that can be pressed: a filter turned on and off, or an added value with a × to take it out.

- **Category:** Forms and input
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/chip/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Chip`, `ChipColor`, `ChipGroup`, `ChipGroupProps`, `ChipProps`, `ChipRemovableProps`, `ChipSize`, `ChipToggleProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/chip
```

Or from npm as `panelui-web/chip`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Chip } from "@/components/panelui/chip"
```

```tsx
<Chip.Group defaultValue={['open']} aria-label="Show">
  <Chip value="open">Open</Chip>
  <Chip value="merged">Merged</Chip>
</Chip.Group>

<Chip onRemove={() => remove('design')}>design</Chip>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
