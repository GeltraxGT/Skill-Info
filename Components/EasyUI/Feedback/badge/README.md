# Badge

An animated status badge where numbers and strings roll on value change, with live status pulse dot, removable chip actions, and rich tone variants.

_Rolling number animation & live status pulse_

- **Category:** Feedback
- **Source:** https://easyui.site/components/badge
- **Registry:** https://easyui.site/r/badge.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/badge.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-11
- **Badges:** Roll Animation, Status Dot, Removable Chip, Light & Dark

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/badge
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/badge.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `badge.tsx` | `src/components/ui/badge.tsx` | `components/ui/badge.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Numbers and text roll up with spring physics when updated
- Optional live status dot with pulsing radar ping effect
- Interactive removable chip support with animated onRemove trigger
- 3 styles (soft, solid, outline) × 4 tones (neutral, success, warning, danger)
- Motion-ready component accepting initial, animate, and layout animations directly

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'soft' \| 'solid' \| 'outline'` | `'soft'` | Visual style of the badge |
| `tone` | `'neutral' \| 'success' \| 'warning' \| 'danger'` | `'neutral'` | Color tone of the badge |
| `dot` | `boolean` | `false` | Displays a leading status indicator dot |
| `pulse` | `boolean` | `false` | Adds a soft animated pulse ring to the status dot |
| `onRemove` | `() => void` | `undefined` | Callback enabling dismissible chip mode with an × icon |
| `children` | `React.ReactNode` | `undefined` | Badge contents (strings & numbers auto-roll on change) |

## Accessibility

- Removable chips provide aria-label="Remove" and focus visible rings
- Pulse animations respect motion-reduce preferences
- High-contrast tone combinations tested in both light and dark modes

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { Badge } from "@/components/ui/badge";

<Badge>Draft</Badge>
<Badge tone="success" dot pulse>Live</Badge>
<Badge variant="solid" tone="danger">{unreadCount}</Badge>
<Badge variant="outline" tone="warning" onRemove={() => removeTag()}>Tag</Badge>
```
