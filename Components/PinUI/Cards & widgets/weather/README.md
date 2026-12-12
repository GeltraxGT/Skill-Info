# Weather

A weather square that opens out into a five-day forecast.

- **Type:** component
- **Category:** Cards & widgets
- **Source:** https://pinui.xyz/components/weather
- **Registry:** https://www.pinui.xyz/r/weather.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/weather.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `Weather.tsx` | `components/pinui/Weather.tsx` | `components/pinui/Weather.tsx` |
| `weather.css` | `components/pinui/weather.css` | `components/pinui/weather.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { Weather } from "@/components/pinui/Weather";

export default function WeatherDemo() {
  return <Weather />;
}
```
