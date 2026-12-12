# Dot Shader

A GPU-accelerated interactive dot matrix background shader with magnetic cursor repulsion, proximity illumination glow, dynamic lens scaling, and ambient wave motion.

_Interactive GPU dot matrix background with cursor proximity shader dynamics_

- **Category:** Motion
- **Source:** https://easyui.site/components/dot-shader
- **Registry:** https://easyui.site/r/dot-shader.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/DotShader.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-20
- **Badges:** WebGL, GLSL Shader, Interactive, Background

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/dot-shader
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/dot-shader.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `dot-shader.tsx` | `src/components/ui/DotShader.tsx` | `components/ui/dot-shader.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: none
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Hardware-accelerated WebGL point primitive vertex & fragment shader with Canvas 2D fallback
- Interactive cursor proximity illumination transitioning smoothly to accent color
- Magnetic/gravitational radial repulsion with smooth exponential damping
- Dynamic scale expansion creating a 3D lens bulge around the cursor
- Ambient wave undulation breathing subtle life into the background when idle
- Zero CPU overhead during rendering via GPU vertex shader positioning
- Supports wrapping arbitrary children without interfering with pointer interactions
- Full prefers-reduced-motion compliance freezing displacement and waves

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | `` | Optional content rendered above the interactive dot shader canvas with full clickability |
| `dotColor` | `string` | `'rgba(255, 255, 255, 0.15)'` | Idle color of the background matrix dots (hex, rgb, or rgba) |
| `accentColor` | `string` | `'#00F0FF'` | Luminous highlight color of dots illuminated by cursor proximity |
| `dotSize` | `number` | `1.5` | Base radius in pixels of each individual dot |
| `spacing` | `number` | `22` | Distance in pixels between adjacent dots in the grid |
| `cursorRadius` | `number` | `180` | Radius in pixels of cursor influence and repulsion |
| `distortionStrength` | `number` | `0.35` | Force multiplier of magnetic repulsion away from the cursor (0 to 1) |
| `maxScale` | `number` | `2.2` | Maximum scale multiplier of dots at peak cursor proximity |
| `waveIntensity` | `number` | `0.25` | Amplitude of ambient idle sinusoidal wave motion |
| `speed` | `number` | `1` | Speed multiplier for the ambient background waves |
| `interactive` | `boolean` | `true` | Whether dots react to cursor movements with repulsion and illumination |
| `overlay` | `boolean` | `true` | Enables a soft radial vignette gradient to seamlessly blend container edges |
| `className` | `string` | `` | Additional CSS classes for container sizing and layout |

## Accessibility

- Shader canvas is marked with aria-hidden="true" and pointer-events-none
- Child content remains fully accessible with standard keyboard, focus, and pointer events
- prefers-reduced-motion automatically disables wave animations and repulsion displacement, preserving calm static dots

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { DotShader } from "@/components/ui/dot-shader";

export function Demo() {
  return (
    <div className="relative w-full min-h-[500px] rounded-2xl overflow-hidden bg-background border border-border">
      <DotShader
        dotColor="rgba(255, 255, 255, 0.15)"
        accentColor="#00F0FF"
        spacing={24}
        dotSize={1.5}
        cursorRadius={200}
        distortionStrength={0.4}
        maxScale={2.5}
      >
        <div className="min-h-[500px] flex flex-col items-center justify-center text-center p-8">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">
            GPU WebGL Shader
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-text-primary">
            Interactive Dot Matrix
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-text-secondary max-w-md">
            Move your cursor across the canvas to experience magnetic repulsion and proximity illumination.
          </p>
        </div>
      </DotShader>
    </div>
  );
}
```
