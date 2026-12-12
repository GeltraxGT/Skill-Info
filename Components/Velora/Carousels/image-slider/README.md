# Image Slider

Full-bleed image slider with crossfade-zoom, autoplay, dots, arrows and swipe.

- **Type:** component
- **Category:** Carousels
- **Size:** 3.0 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/image-slider
- **Registry:** https://velora.colorlib.com/r/image-slider.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/image-slider.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/image-slider
```

## Files

- `image-slider.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### ImageSlider
- `images: SliderImage[]` — Images to cycle through
- `children?: React.ReactNode` — Content layered above the images (headline, call-to-action…)
- `autoplay?: boolean` (default `true`) — Advance automatically (never starts on its own under reduced motion)
- `interval?: number` (default `5000`) — ms each slide stays on screen while autoplaying
- `scrim?: boolean` (default `true`) — Darken the images so overlay text and controls stay legible
- `label?: string` (default `"Image slider"`) — Accessible name for the carousel region
- …and every `React.HTMLAttributes<HTMLElement>` prop

## Accessibility

- Reduced motion: Autoplay never starts on its own and slides change instantly with no fade or zoom; pressing Play opts in to autoplay with instant changes.
- Keyboard: Previous, next, pause/play and dot buttons are native buttons; Left/Right arrows (and Home/End) change slides while focus is inside the slider. Autoplay pauses while hovered or while focus is inside.
- Screen readers: A region with aria-roledescription="carousel" whose current slide is a group labelled "n of N"; image alt text is read, and slide changes are announced politely only while autoplay is not running.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { ImageSlider } from "@/components/velora/image-slider";

const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=1600&q=70&auto=format&fit=crop`;

const images = [
  { src: photo("1506905925346-21bda4d32df4"), alt: "Mountain peaks rising above a sea of clouds" },
  { src: photo("1507525428034-b723cf961d3e"), alt: "An empty beach at golden hour" },
  { src: photo("1470071459604-3b5ec3a7fe05"), alt: "Morning fog over green highland hills" },
  { src: photo("1531366936337-7c912a4589a7"), alt: "Northern lights over a snowy ridge" },
  { src: photo("1500530855697-b586d89ba3ee"), alt: "A road winding through red rock canyons" },
];

export default function ImageSliderDemo() {
  return (
    <ImageSlider
      images={images}
      label="Landscapes"
      className="h-80 rounded-2xl sm:h-96"
    />
  );
}
```
