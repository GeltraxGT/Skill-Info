# Liquid Toggle

A toggle with a liquid/blob-like transition. The internal shape deforms organically as it travels from off to on — stretching along the travel axis and settling into a natural blob shape rather than simply translating.

_Morphing liquid blob toggle_

- **Category:** Buttons
- **Source:** https://easyui.site/components/liquid-toggle
- **Registry:** https://easyui.site/r/liquid-toggle.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/LiquidToggle.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-02
- **Badges:** SVG Morph, Spring, Accessible

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/liquid-toggle
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/liquid-toggle.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `liquid-toggle.tsx` | `src/components/ui/LiquidToggle.tsx` | `components/ui/liquid-toggle.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `useTheme.tsx` | `src/lib/theme/useTheme.tsx` | `lib/theme/useTheme.tsx` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Internal blob shape continuously morphs between states
- Transient stretch pulse along the travel axis when toggling
- Spring-smoothed progress with mass/damping tuning
- Controlled and uncontrolled usage via value/defaultValue/onChange
- Respects prefers-reduced-motion (uses static state fallback)

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `boolean` | `undefined` | Controlled value |
| `defaultValue` | `boolean` | `false` | Initial value for uncontrolled mode |
| `onChange` | `(value: boolean) => void` | `undefined` | Toggle change callback |
| `disabled` | `boolean` | `false` | Disabled state |
| `offLabel` | `string` | `'Off'` | Screen reader label when off |
| `onLabel` | `string` | `'On'` | Screen reader label when on |
| `accentColor` | `string` | `'#FAFAFA'` | Blob color when on |
| `showLabels` | `boolean` | `true` | Show OFF/ON text inside the track |
| `width` | `number` | `56` | Track width in px |
| `height` | `number` | `32` | Track height in px |

## Accessibility

- role="switch" with aria-checked
- Visually hidden label reflects current state
- Keyboard interaction: Space/Enter toggles; Arrow keys set state
- Respects prefers-reduced-motion media query

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { LiquidToggle } from "@/components/ui/liquid-toggle";

export function Demo() {
  const [on, setOn] = React.useState(false);
  return (
    <div className="flex items-center gap-2">
      <LiquidToggle value={on} onChange={setOn} />
      <span className="text-sm">{on ? 'Enabled' : 'Disabled'}</span>
    </div>
  );
}
```
