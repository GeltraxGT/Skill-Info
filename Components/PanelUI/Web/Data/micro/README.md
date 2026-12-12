# Micro (`micro`) — PanelUI Web

A pill holding one small reading or control: a count with its trend, a ring, a timecode, a stepper.

- **Category:** Data
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/micro/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `tailwind-variants`
- **Internal imports:** `../rolling-number`, `../switch`
- **Exports:** `Micro`, `MicroButton`, `MicroButtonProps`, `MicroDelta`, `MicroDeltaProps`, `MicroFace`, `MicroFaces`, `MicroFacesProps`, `MicroInput`, `MicroInputProps`, `MicroKbd`, `MicroKbdProps`, `MicroLabel`, `MicroLabelProps`, `MicroMono`, `MicroMonoProps`, `MicroProgress`, `MicroProgressProps`, `MicroProps`, `MicroPulse`, `MicroPulseProps`, `MicroRing`, `MicroRingProps`, `MicroSegment`, `MicroSegmentProps`, `MicroSegments`, `MicroSegmentsProps`, `MicroSeparator`, `MicroSeparatorProps`, `MicroSize`, `MicroSpark`, `MicroSparkProps`, `MicroStepper`, `MicroStepperProps`, `MicroSwitch`, `MicroSwitchProps`, `MicroText`, `MicroTextProps`, `MicroTone`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/micro
```

Or from npm as `panelui-web/micro`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Micro } from "@/components/panelui/micro"
```

```tsx
<Micro>
  <Micro.Text value="12.4k" label="listens · 30 days" />
  <Micro.Spark values={[4, 5, 4, 6, 7, 8, 11]} tone="info" />
  <Micro.Delta value={9} />
</Micro>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
