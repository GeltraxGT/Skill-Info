# Glass (`glass`) — Liquid-Glass

A headless React liquid-glass lens that refracts the live DOM. Apple-style Liquid Glass that works in Chrome, Safari, and Firefox. Zero runtime dependencies.

- **Category:** Effects
- **Library:** `@samasante/liquid-glass@0.1.1` (MIT, Sam Asante)
- **Source:** https://www.npmjs.com/package/@samasante/liquid-glass · https://github.com/samasante/liquid-glass
- **Live demo/docs:** https://glass.samasante.com
- **Fetched:** 2026-12-12 from the npm tarball
- **npm dependencies:** none (zero runtime dependencies; `react`/`react-dom` >= 18 are peers)
- **Exports:** `Glass`, `GlassAnimation`, `GlassDiv`, `GlassMotionValue`, `GlassOptics`, `GlassProps`, `GlassSurfaceLens`, `GlassValue`, `animateGlassValue`, `cubicBezier`, `deriveGlass`, `glassEase`, `glassValue`, `rubberBand`, `useLensWobble`

## Install

Documented as text; not run by the pull script:

```bash
npm i @samasante/liquid-glass
```

Or vendor the exact build from this folder: `dist/index.js` + `dist/index.d.ts`.
The npm package ships no TypeScript source, so `src/` here holds the original
sources recovered verbatim from the bundle's sourcemap `sourcesContent`
(`displacement.ts`, `signal.ts`, `glassWebGL.ts`, `GlassSurface.tsx`, `GlassMaterial.tsx`, `Glass.tsx`, `interaction.tsx`); the map file itself is
not vendored. `UPSTREAM-README.md` is the package README as published.

## Usage

Wrap any styled box and it becomes a glass material — it frosts and tints the
page behind it, rims it with a soft bright edge, and in Chrome/Edge bends the
live page through it. No provider, no CSS import, no config:

```tsx
import { Glass } from "@samasante/liquid-glass";

<Glass style={{ background: "rgba(248,113,113,0.4)", borderRadius: 14, padding: "12px 22px" }}>
  Save
</Glass>;
```

To bend in every browser, refract a copy: give `<Glass>` geometry
(`size` + `center`) to bend its own children in place, pass `refract={node}`
to float a lens over content it does not own, or use `src`/`draw` + `lenses`
for video/canvas media (WebGL). Children always render crisp on top.

## Props (`<Glass>`)

| Prop | Type | Default | Notes |
|---|---|---|---|
| `children` | `ReactNode` | none | The DOM the lens refracts (DOM mode). |
| `refract` | `ReactNode` | none | Refract this instead (e.g. a sibling image/video); children render crisp on top. |
| `behind` | `string` | auto | Solid fill for the bleed edge of a `refract` copy; `"transparent"` opts out. |
| `optics` | `Partial<GlassOptics>` | balanced default | The look: depth, dispersion, strength, frost, curvature, sheen, glow, … (see `dist/index.d.ts`). |
| `width`, `height` | `number \| motion` | fit the element | Lens size in full px. |
| `size` | `number \| [w, h]` | — | Shorthand for `width` + `height`. |
| `radius` | `number \| motion` | element's radius | Corner radius in px. |
| `center` | `{ x, y }` | `{ 0.5, 0.5 }` | Lens centre as a 0..1 fraction of the element. |
| `src`, `draw` | `string`, `fn` | — | Video URL or per-frame canvas painter (WebGL mode). |
| `lenses` | `GlassSurfaceLens[]` | — | Many lenses over one `src` medium, one renderer. |
| `filterResolution` | `number` | `1` | Chromium-only supersample; forced to 1 in Safari. |
| `live` | `boolean` | `false` | Re-rasterize every frame for self-animating refracted content. |

Geometry props also accept motion values (`{ get(); on('change', cb) }`,
e.g. framer-motion `MotionValue`, or the bundled `glassValue` signal) so a
lens can follow the pointer at 60fps without re-rendering React. Full types
are in `dist/index.d.ts`; the long-form guide is `UPSTREAM-README.md`.

## License

MIT, from `@samasante/liquid-glass`. See `../../LICENSE-Liquid-Glass.md`.
