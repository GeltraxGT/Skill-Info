# Sling Slider

A slider you can drag, or sling: pull the ball back and let it fly to the value.

- **Type:** component
- **Category:** Inputs & controls
- **Source:** https://pinui.xyz/components/sling-slider
- **Registry:** https://www.pinui.xyz/r/sling-slider.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/sling-slider.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `SlingSlider.tsx` | `components/pinui/SlingSlider.tsx` | `components/pinui/SlingSlider.tsx` |
| `sling-slider.css` | `components/pinui/sling-slider.css` | `components/pinui/sling-slider.css` |

## Dependencies

- npm: none
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { SlingSlider } from "@/components/pinui/SlingSlider";

export default function SlingSliderDemo() {
  return <SlingSlider />;
}
```
