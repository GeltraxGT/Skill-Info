# Tooltip (`tooltip`) — PanelUI Web

A short hint about a control while it is hovered or focused: a pill, a card, its keys or a status.

- **Category:** Overlays
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/tooltip/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Tooltip`, `TooltipContent`, `TooltipContentProps`, `TooltipDescription`, `TooltipDescriptionProps`, `TooltipProps`, `TooltipProvider`, `TooltipProviderProps`, `TooltipShortcut`, `TooltipShortcutProps`, `TooltipTitle`, `TooltipTitleProps`, `TooltipTone`, `TooltipTrigger`, `TooltipTriggerProps`, `TooltipVariant`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/tooltip
```

Or from npm as `panelui-web/tooltip`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Tooltip } from "@/components/panelui/tooltip"
```

```tsx
<Tooltip.Provider>
  <Tooltip>
    <Tooltip.Trigger render={<Button variant="ghost" size="icon" aria-label="Settings" />}>
      <SettingsIcon />
    </Tooltip.Trigger>
    <Tooltip.Content>Settings</Tooltip.Content>
  </Tooltip>
</Tooltip.Provider>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
