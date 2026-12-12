# Range Meter (`range-meter`) — PanelUI Web

A reading on a ruler of ticks that rises where the value is, with the number above it.

- **Category:** Data
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/range-meter/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `RangeMeter`, `RangeMeterColor`, `RangeMeterLabel`, `RangeMeterLabelProps`, `RangeMeterProps`, `RangeMeterScale`, `RangeMeterScaleProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/range-meter
```

Or from npm as `panelui-web/range-meter`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Range Meter } from "@/components/panelui/range-meter"
```

```tsx
<RangeMeter.Label>Response time</RangeMeter.Label>
<RangeMeter
  min={80}
  max={600}
  step={10}
  value={time}
  onValueChange={setTime}
  marker={300}
/>
<RangeMeter.Scale start="80 ms" end="600 ms" />
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
