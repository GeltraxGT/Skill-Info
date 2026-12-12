# Globe

Dotted canvas globe with markers, great-circle arcs, drag and keyboard rotation.

- **Type:** component
- **Category:** Data & Maps
- **Size:** 5.2 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/globe
- **Registry:** https://velora.colorlib.com/r/globe.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/globe.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/globe
```

## Files

- `globe.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### Globe
- `markers?: GlobeMarker[]` (default `[]`) — Highlighted points, as { lat, lng, label? }
- `arcs?: GlobeArc[]` (default `[]`) — Great-circle connections, as { from: [lat, lng], to: [lat, lng] }
- `center?: [number, number]` (default `[20, 10]`) — [lat, lng] facing the viewer on first paint
- `speed?: number` (default `6`) — Auto-rotation in degrees per second (negative spins west); 0 turns it off
- `samples?: number` (default `12000`) — Points sampled over the sphere; roughly 3 in 10 land and become dots
- `dotColor?: string` (default `"var(--muted-foreground)"`) — Land dot color: any CSS color, var() tokens included
- `accentColor?: string` (default `"var(--brand)"`) — Marker and arc color: any CSS color, var() tokens included
- `label?: string` — Accessible name; generated from marker labels when omitted
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: Auto-rotation, marker pulses and travelling arc highlights stop; one static frame is drawn with arcs shown in full. Dragging and arrow keys still rotate it, arrow keys in instant 15° steps.
- Keyboard: The globe is a single Tab stop with a focus ring; Left/Right arrows turn it west/east and Up/Down tilt it north/south. Auto-rotation pauses while it has focus or is hovered.
- Screen readers: Exposed as one image (role="img") named from the marker labels and arc count, or from the label prop; the canvas is aria-hidden.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { Globe, type GlobeArc } from "@/components/velora/globe";

const markers = [
  { lat: 51.51, lng: -0.13, label: "London" },
  { lat: 40.71, lng: -74.01, label: "New York" },
  { lat: -23.55, lng: -46.63, label: "São Paulo" },
  { lat: 25.2, lng: 55.27, label: "Dubai" },
  { lat: 1.35, lng: 103.82, label: "Singapore" },
];

const arcs: GlobeArc[] = [
  { from: [51.51, -0.13], to: [40.71, -74.01] },
  { from: [51.51, -0.13], to: [25.2, 55.27] },
  { from: [40.71, -74.01], to: [-23.55, -46.63] },
];

export default function GlobeDemo() {
  return (
    <Globe
      markers={markers}
      arcs={arcs}
      center={[30, -25]}
      className="max-w-sm"
    />
  );
}
```
