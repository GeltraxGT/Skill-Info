# Thinking Orb

Minimalist monochrome spherical particle vortex with orbital physics, pure black-and-white luminous styling, and 9 cognitive state deformations.

_Minimalist monochrome particle vortex for AI interfaces_

- **Category:** Motion
- **Source:** https://easyui.site/components/thinking-orb
- **Registry:** https://easyui.site/r/thinking-orb.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/ThinkingOrb.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-11
- **Badges:** HTML5 Canvas, Monochrome, Orbital Physics, Reduced Motion, AI Indicator

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/thinking-orb
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/thinking-orb.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `thinking-orb.tsx` | `src/components/ui/ThinkingOrb.tsx` | `components/ui/thinking-orb.tsx` | registry:ui |

## Dependencies

- npm: none
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Pure monochrome aesthetic (clean white/silver on dark, deep obsidian on light) with zero colors
- 9 unique cognitive states: working, searching, solving, listening, connecting, weaving, composing, breathing, and shaping
- GPU-accelerated Canvas rendering with 3D spherical trigonometry and perspective projection
- Adaptive particle density scaling automatically calibrated to size
- Full accessibility support with automatic prefers-reduced-motion fallback
- Minimalist optical core with subtle particle motion trailing and star sparkles

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `state` | `'working' \| 'searching' \| 'solving' \| 'listening' \| 'connecting' \| 'weaving' \| 'composing' \| 'breathing' \| 'shaping'` | `'working'` | Cognitive animation behavior preset and mathematical deformation pattern |
| `size` | `number` | `64` | Diameter of the canvas orb in pixels (e.g. 64 for avatar/assistant, 20 for inline text) |
| `speed` | `number` | `1` | Animation playback speed multiplier (1 = standard, 2 = 2x faster, 0.5 = slow) |
| `dark` | `boolean` | `true` | Dark mode tuning: true renders luminous white particles, false renders crisp dark graphite particles |
| `paused` | `boolean` | `false` | Freezes animation frame progression while preserving current particle positions |
| `className` | `string` | `undefined` | Optional CSS class string applied to the outer container |
| `style` | `CSSProperties` | `undefined` | Inline styles passed directly to the container span |
| `aria-label` | `string` | `'${state} orb'` | Accessible label for screen readers announcing the orb state |

## Accessibility

- Canvas is marked with aria-hidden="true" while wrapper span maintains descriptive ARIA role and label
- Automatically honors prefers-reduced-motion by freezing time-based coordinate progression
- Zero layout shift using explicit inline-flex dimensions and flex-shrink protection

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { ThinkingOrb } from "@/components/ui/thinking-orb";
import { useState } from "react";

export function Demo() {
  const [state, setState] = useState<
    "working" | "searching" | "solving" | "listening" | "connecting" | "weaving" | "composing" | "breathing" | "shaping"
  >("working");

  return (
    <div className="flex flex-col items-center gap-6 p-8 rounded-2xl bg-[#09090b] border border-[#27272a]">
      <ThinkingOrb state={state} size={72} speed={1} dark={true} />
      <div className="flex flex-wrap justify-center gap-1.5">
        {(["working", "searching", "solving", "listening", "connecting", "weaving", "composing", "breathing", "shaping"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setState(s)}
            className={`px-3 py-1 text-xs rounded-lg transition-colors ${
              state === s
                ? "bg-white text-black font-semibold"
                : "bg-[#18181b] text-neutral-400 hover:text-white"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
```
