# Wave Transition

A source-aware view transition with a soft rainbow light wave, refracted color, and theme-friendly edge glow.

_Carry the interface forward on a smooth wave of color_

- **Category:** Motion
- **Source:** https://easyui.site/components/wave-transition
- **Registry:** https://easyui.site/r/wave-transition.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/WaveTransition.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-11-18
- **Badges:** View Transition, Motion, Reduced Motion

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/wave-transition
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/wave-transition.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `wave-transition.tsx` | `src/components/ui/WaveTransition.tsx` | `components/ui/wave-transition.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Vertical, horizontal, and center-origin wave geometry
- Optional source element anchors the reveal to its measured center
- Organic rainbow light wash and six configurable color palettes
- Color and edge glow remain visible on light and dark surfaces
- Controlled revealed state with completion callback
- Reduced-motion mode replaces the expanding clip with a simple fade

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `revealed` | `boolean` | `required` | Controls which view is shown and the wave direction |
| `revealedContent` | `React.ReactNode` | `required` | The view revealed by the wave |
| `children` | `React.ReactNode` | `required` | The starting view |
| `type` | `"vertical" \| "horizontal" \| "center"` | `"vertical"` | Wave shape and default origin |
| `source` | `React.RefObject<HTMLElement \| null>` | `undefined` | Optional element whose center anchors the wave |
| `palette` | `WavePalette` | `"colorful"` | Colorful, rainbow, ocean, sunset, green, mono, or three custom colors |
| `duration` | `number` | `1.1` | Outgoing wave duration in seconds; return is 25% faster |
| `overlay` | `React.ReactNode` | `undefined` | Persistent content layered above both views |
| `onFinish` | `(revealed: boolean) => void` | `undefined` | Called when the wave finishes |

## Accessibility

- The inactive view is hidden from assistive technology and made inert
- Respects prefers-reduced-motion by skipping the clip-path expansion
- Overlay controls remain interactive above the transitioning views

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { useRef, useState } from "react";
import { WaveTransition } from "@/components/ui/WaveTransition";

export function Demo() {
  const [revealed, setRevealed] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <WaveTransition
      revealed={revealed}
      revealedContent={<div className="grid h-64 place-items-center">New view</div>}
      source={triggerRef}
      palette="rainbow"
      overlay={(
        <button ref={triggerRef} onClick={() => setRevealed((value) => !value)}>
          Toggle view
        </button>
      )}
    >
      <div className="grid h-64 place-items-center">Current view</div>
    </WaveTransition>
  );
}
```
