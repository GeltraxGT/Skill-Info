# DirectionalTooltip

A tooltip that appears from the direction it originates — it starts a small distance outside the trigger in its preferred direction and springs inward, so it feels like it materializes from the trigger.

_Appears from its origin direction_

- **Category:** Overlays
- **Source:** https://easyui.site/components/directional-tooltip
- **Registry:** https://easyui.site/r/directional-tooltip.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/DirectionalTooltip.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-03
- **Badges:** Directional, Spring In, Accessible, Light & Dark

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/directional-tooltip
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/directional-tooltip.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `directional-tooltip.tsx` | `src/components/ui/DirectionalTooltip.tsx` | `components/ui/directional-tooltip.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Entry motion originates from the chosen side (top/right/bottom/left)
- Snappy spring (springSnappy) settles the tooltip into place
- Alignment per side: start / center / end
- Configurable delay, offset, and optional arrow indicator
- Light/dark theme aware via CSS variables

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `content` | `React.ReactNode` | `undefined` | Tooltip body content |
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'top'` | Preferred side for the tooltip |
| `align` | `'start' \| 'center' \| 'end'` | `'center'` | Alignment along the chosen side |
| `delayDuration` | `number` | `150` | Delay before showing, in ms |
| `showArrow` | `boolean` | `true` | Show the arrow indicator |
| `offset` | `number` | `8` | Spacing from the trigger in px |
| `forceOpen` | `boolean` | `false` | Force the tooltip open (for previews) |

## Accessibility

- role="tooltip" with aria-describedby on the trigger when open
- Hover and focus both show the tooltip; blur / mouseleave hide it
- Configurable delay so accidental hovers do not flood the UI

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { DirectionalTooltip } from "@/components/ui/directional-tooltip";
import { PressButton } from "@/components/ui/press-button";

export function Demo() {
  return (
    <div className="flex flex-wrap gap-4">
      <DirectionalTooltip content="Save your changes" side="top">
        <PressButton>Save</PressButton>
      </DirectionalTooltip>
      <DirectionalTooltip content="Open command palette ⌘K" side="bottom" align="end">
        <PressButton variant="secondary">Search</PressButton>
      </DirectionalTooltip>
    </div>
  );
}
```
