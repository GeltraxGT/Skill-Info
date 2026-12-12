# Focus Mode

An atmospheric focus-mode interaction that isolates selected cards or sections by smoothly dimming surrounding distractions with zero layout shift, tactile spring scaling, and Escape key dismissal.

_Atmospheric UI isolation dimming background distractions without layout shifts_

- **Category:** Motion
- **Source:** https://easyui.site/components/focus-mode
- **Registry:** https://easyui.site/r/focus-mode.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/FocusMode.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-21
- **Badges:** Focus Mode, Motion Physics, Overlays

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/focus-mode
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/focus-mode.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `focus-mode.tsx` | `src/components/ui/FocusMode.tsx` | `components/ui/focus-mode.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Subtle background opacity dampening bringing selected components into focus
- Zero layout shift architecture keeping existing dashboard grid geometry intact
- Tactile spring scaling and border elevation on active focused target
- Keyboard Escape key listener and explicit exit controls
- Reduced motion support with instant opacity transitions

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `FocusModeItem[]` | `[...]` | List of dashboard cards or sections |
| `focusedId` | `string \| null` | `null` | Controlled focused card ID |
| `onFocusChange` | `(id: string \| null) => void` | `undefined` | Callback fired when focused element changes |
| `dimOpacity` | `number` | `0.2` | Opacity applied to unfocused background cards |

## Accessibility

- Escape key listener automatically dismisses focus mode and restores full viewport opacity
- Focus rings remain strictly compliant with EasyUI sky-400 tokens

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { FocusMode } from "@/components/ui/focus-mode";

export function Demo() {
  return (
    <FocusMode
      items={[
        {
          id: "mrr",
          title: "Monthly Recurring Revenue",
          metric: "$148,290",
          delta: "+18.4%",
          content: <p>Enterprise plan renewals</p>
        }
      ]}
    />
  );
}
```
