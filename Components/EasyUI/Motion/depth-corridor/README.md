# Depth Corridor

A 3D spatial layer stack with receding perspective depth, progressive focal blurs, and pointer parallax motion.

_CSS 3D perspective tunnel with progressive depth blur_

- **Category:** Motion
- **Source:** https://easyui.site/components/depth-corridor
- **Registry:** https://easyui.site/r/depth-corridor.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/DepthCorridor.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-24
- **Badges:** Framer Motion, 3D Perspective, Parallax, Motion

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/depth-corridor
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/depth-corridor.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `depth-corridor.tsx` | `src/components/ui/DepthCorridor.tsx` | `components/ui/depth-corridor.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- True 3D perspective translation (translateZ) and multi-layered receding depth geometry
- Progressive depth-of-field focal blurring and subtle mouse tracking parallax
- Keyboard arrow navigation (Left/Right/Up/Down) with smooth spring transitions
- Tactile indicator pills and interactive layer selection

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `layers` | `DepthLayer[]` | `` | Array of layer objects (id, title, subtitle, content, blurAmount) |
| `activeLayerIndex` | `number` | `0` | Controlled active foreground layer index |
| `onLayerChange` | `(index: number) => void` | `undefined` | Layer change event callback |
| `perspectiveDepth` | `number` | `1000` | CSS 3D perspective container depth in pixels |
| `enableParallax` | `boolean` | `true` | Enables mouse coordinate responsive 3D tilt |

## Accessibility

- Focusable region with role="region" and aria-label
- Arrow key support for rapid layer switching
- Respects reduced motion by calming perspective tilt and blur values

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { DepthCorridor } from "@/components/ui/depth-corridor";

export function Demo() {
  return (
    <DepthCorridor
      layers={[
        { id: '1', title: 'Edge Telemetry', subtitle: 'Real-time p99 latency', content: <div>12.4ms global response</div> },
        { id: '2', title: 'Cluster Workers', subtitle: 'Serverless nodes', content: <div>64 active workers</div> },
        { id: '3', title: 'Cache Invalidation', subtitle: 'Instant purge API', content: <div>0.4s TTL sync</div> },
      ]}
    />
  );
}
```
