# Slider (`slider`) — PanelUI Web

A number set by dragging along a track, with its name and value written inside it.

- **Category:** Forms and input
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/slider/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Slider`, `SliderColor`, `SliderProps`, `SliderSize`, `SliderStep`, `SliderStepProps`, `SliderVariant`, `sliderVariants`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/slider
```

Or from npm as `panelui-web/slider`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Slider } from "@/components/panelui/slider"
```

```tsx
<Slider label="Opacity" defaultValue={80} format={{ style: "unit", unit: "percent" }} />

<Slider variant="line" label="Zoom" min={25} max={400} defaultValue={100}>
  <Slider.Step by={-25} aria-label="Zoom out">
    <MinusIcon />
  </Slider.Step>
  <Slider.Step by={25} aria-label="Zoom in">
    <PlusIcon />
  </Slider.Step>
</Slider>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
