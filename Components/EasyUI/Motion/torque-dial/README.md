# Torque Dial

A rotational control dial with realistic physical angular momentum, velocity tracking, and exponential friction deceleration.

_Rotational control knob with physical spin momentum_

- **Category:** Motion
- **Source:** https://easyui.site/components/torque-dial
- **Registry:** https://easyui.site/r/torque-dial.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/TorqueDial.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-24
- **Badges:** Framer Motion, Physics Simulation, Precision Control, Forms

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/torque-dial
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/torque-dial.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `torque-dial.tsx` | `src/components/ui/TorqueDial.tsx` | `components/ui/torque-dial.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Natural angular momentum release with exponential friction deceleration decay
- Supports drag rotation, mouse wheel fine-tuning, keyboard arrow adjustments, and double-click centering
- Dynamic SVG radial progress ring with continuous value telemetry
- Full accessibility with role="slider", aria-valuenow, and keyboard stepping

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number` | `` | Current numeric value |
| `min` | `number` | `0` | Minimum dial threshold |
| `max` | `number` | `100` | Maximum dial threshold |
| `step` | `number` | `1` | Step resolution increment |
| `onChange` | `(val: number) => void` | `` | Callback fired on rotation value updates |
| `momentum` | `boolean` | `true` | Enables velocity-based inertial spin after drag release |
| `size` | `number` | `120` | Diameter in pixels |
| `unit` | `string` | `''` | Optional unit suffix (e.g. "%", "dB", "°") |

## Accessibility

- Semantic role="slider" with aria-valuemin, aria-valuemax, and aria-valuenow
- Arrow keys, Home, and End support for fine keyboard tuning
- Visible focus outline around knob bounding perimeter

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { useState } from "react";
import { TorqueDial } from "@/components/ui/torque-dial";

export function Demo() {
  const [gain, setGain] = useState(48);

  return (
    <div className="p-8 flex items-center justify-center bg-[#090909] rounded-2xl border border-[#1F1F1F]">
      <TorqueDial
        value={gain}
        onChange={setGain}
        min={0}
        max={100}
        unit="%"
        label="Gain Level"
      />
    </div>
  );
}
```
