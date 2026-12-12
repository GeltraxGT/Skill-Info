# World Map

Dotted SVG world map with markers, pulsing hubs and animated connection arcs.

- **Type:** component
- **Category:** Data & Maps
- **Size:** 3.8 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/world-map
- **Registry:** https://velora.colorlib.com/r/world-map.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/world-map.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/world-map
```

## Files

- `world-map.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### WorldMap
- `markers?: WorldMapMarker[]` (default `[]`) — Highlighted points, as { lat, lng, label?, pulse? }
- `arcs?: WorldMapArc[]` (default `[]`) — Curved connections, as { from: [lat, lng], to: [lat, lng] }
- `duration?: number` (default `4`) — Seconds for one highlight to travel along an arc (including a short rest)
- `label?: string` — Accessible name; generated from the arcs and marker labels when omitted
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: Arcs are drawn in full with no travelling highlight and markers do not pulse. The server render is this static state too; animation is added after hydration.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Exposed as one image (role="img") whose name lists each connection by marker label (or coordinates), or uses the label prop; the SVG and label pills are aria-hidden.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { WorldMap, type WorldMapArc } from "@/components/velora/world-map";

const markers = [
  { lat: 37.77, lng: -122.42, label: "San Francisco", pulse: true },
  { lat: 40.71, lng: -74.01 },
  { lat: 51.51, lng: -0.13 },
  { lat: -23.55, lng: -46.63 },
  { lat: 1.35, lng: 103.82 },
  { lat: 35.68, lng: 139.69 },
];

const arcs: WorldMapArc[] = [
  { from: [37.77, -122.42], to: [40.71, -74.01] },
  { from: [37.77, -122.42], to: [-23.55, -46.63] },
  { from: [40.71, -74.01], to: [51.51, -0.13] },
  { from: [51.51, -0.13], to: [1.35, 103.82] },
  { from: [1.35, 103.82], to: [35.68, 139.69] },
];

export default function WorldMapDemo() {
  return <WorldMap markers={markers} arcs={arcs} className="max-w-3xl" />;
}
```
