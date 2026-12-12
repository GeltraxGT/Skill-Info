# Stat (`stat`) — PanelUI Web

One figure written large, with a label over it, a unit after it and a badge beside it.

- **Category:** Data
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/stat/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Stat`, `StatBadge`, `StatBadgeProps`, `StatContent`, `StatContentProps`, `StatDescription`, `StatDescriptionProps`, `StatLabel`, `StatLabelProps`, `StatProps`, `StatUnit`, `StatUnitProps`, `StatValue`, `StatValueProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/stat
```

Or from npm as `panelui-web/stat`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Stat } from "@/components/panelui/stat"
```

```tsx
<Stat>
  <Stat.Content>
    <Stat.Label>Response time</Stat.Label>
    <Stat.Value>
      240<Stat.Unit>ms</Stat.Unit>
    </Stat.Value>
  </Stat.Content>
  <Stat.Badge>60 ms inside budget</Stat.Badge>
</Stat>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
