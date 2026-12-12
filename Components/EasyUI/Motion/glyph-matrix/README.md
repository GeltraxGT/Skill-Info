# Glyph Matrix

A high-performance, canvas-driven Matrix digital rain background effect featuring streaming Katakana and numeric glyphs, glowing head highlights, decaying phosphor trails, and interactive cursor disturbances.

_Canvas-driven Matrix digital rain background with glowing phosphor trails._

- **Category:** Motion
- **Source:** https://easyui.site/components/glyph-matrix
- **Registry:** https://easyui.site/r/glyph-matrix.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/GlyphMatrix.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-16
- **Badges:** Canvas, Background Effect, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/glyph-matrix
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/glyph-matrix.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `glyph-matrix.tsx` | `src/components/ui/GlyphMatrix.tsx` | `components/ui/glyph-matrix.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: none
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- GPU-friendly HTML5 Canvas implementation running at silky 60fps
- Phosphor decay trails rendered via progressive alpha blending
- Authentic Katakana, matrix operators, and hexadecimal character set
- Interactive pointer disturbance causing streams near the cursor to flare and accelerate
- Supports both bounded containers and full-page fixed background backdrops

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `fontSize` | `number` | `16` | Font size in pixels for the glyph grid |
| `color` | `string` | `'#00FF66'` | Primary rain stream color |
| `headColor` | `string` | `'#FFFFFF'` | Color of the leading head glyph in each column |
| `backgroundColor` | `string` | `'#050505'` | Background color used for trail fading |
| `speed` | `number` | `1` | Fall speed multiplier |
| `fadeRate` | `number` | `0.06` | Decay rate per frame for phosphor trails |
| `interactive` | `boolean` | `true` | Whether mouse proximity disturbs and accelerates glyph streams |
| `paused` | `boolean` | `false` | Pauses stream animation |
| `fullPage` | `boolean` | `false` | Fixes canvas to fill the entire viewport as a full-page background |
| `opacity` | `number` | `1` | Overall opacity of the matrix backdrop |
| `children` | `React.ReactNode` | `` | Optional content layered over the matrix background |

## Accessibility

- Canvas is marked aria-hidden="true" to keep screen readers focused on content
- Falls back to a static ambient glyph array under prefers-reduced-motion
- Pauses rendering automatically when scrolled out of viewport via IntersectionObserver
- Children layered on top retain full keyboard access and standard browser focus

## Example

Upstream `usageCode` from the component's meta file:

```tsx
<GlyphMatrix
  className="h-[500px] w-full rounded-2xl"
  color="#00FF66"
  headColor="#FFFFFF"
  speed={1.2}
  interactive
>
  <div className="text-center">
    <h2 className="text-3xl font-bold text-white tracking-tight">Wake up, Neo...</h2>
    <p className="text-emerald-400/80 text-sm mt-2 font-mono">The Matrix has you.</p>
  </div>
</GlyphMatrix>
```
