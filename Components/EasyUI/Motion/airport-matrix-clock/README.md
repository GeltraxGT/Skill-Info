# Airport Matrix Clock

A live world clock that renders local times and city names as crisp dot-matrix characters with restrained, character-level rolling transitions.

_World time, one rolling matrix character at a time_

- **Category:** Motion
- **Source:** https://easyui.site/components/airport-matrix-clock
- **Registry:** https://easyui.site/r/airport-matrix-clock.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/AirportMatrixClock.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-05
- **Badges:** Live Time, Dot Matrix, Reduced Motion

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/airport-matrix-clock
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/airport-matrix-clock.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `airport-matrix-clock.tsx` | `src/components/ui/AirportMatrixClock.tsx` | `components/ui/airport-matrix-clock.tsx` | registry:ui |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- IANA timezone formatting handles local time and daylight-saving changes without a time service
- Three-city default with a five-city maximum, duplicate removal, and safe fallback for invalid input
- Built-in country and city selectors let viewers add or remove cities from the supported set
- Compact bitmap glyphs for city names and 12-hour or 24-hour time
- Only changed character cells roll; unchanged cells retain their rendered state
- Hovering a city or time rolls its characters through a brief staggered rebuild
- Dedicated dark matrix board surface with authentic high-contrast dot matrix typography

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `cities` | `AirportMatrixCityId[]` | `['los-angeles', 'london', 'tokyo']` | Initial or controlled city IDs; supports one to five cities. |
| `format` | `'12h' \| '24h'` | `'24h'` | Local time display format. |
| `showSeconds` | `boolean` | `false` | Include seconds in each displayed time. |
| `updateInterval` | `number` | `1000` | Shared clock refresh interval in milliseconds. |
| `showCountry` | `boolean` | `false` | Show the country name under each city. |
| `showControls` | `boolean` | `true when cities is omitted` | Show country and city selectors plus add and remove controls. |
| `onCitiesChange` | `(cities: AirportMatrixCityId[]) => void` | `undefined` | Receive city selection changes when using a controlled cities prop. |
| `className` | `string` | `''` | Additional classes for the board container. |

## Accessibility

- The board exposes a concise accessible name with the current times and city names; decorative dot SVGs are hidden from assistive technology.
- Framer Motion reduced-motion preference removes character travel while retaining current values and live updates.
- Semantic section and list markup provides a clear reading order.
- Native country and city selects and labeled remove buttons support keyboard use.

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { AirportMatrixClock } from "@/components/ui/airport-matrix-clock";

export function WorldClocks() {
  return (
    <AirportMatrixClock
      cities={["los-angeles", "london", "tokyo"]}
      format="24h"
    />
  );
}

// India: new-delhi, mumbai, bengaluru, hyderabad, chennai, kolkata, lucknow,
// ahmedabad, pune, jaipur, varanasi. United States: new-york, los-angeles,
// san-francisco, chicago, houston, miami, seattle, boston. United Kingdom:
// london, manchester, birmingham, edinburgh, glasgow. UAE: dubai, abu-dhabi,
// sharjah. Japan: tokyo, osaka, kyoto, nagoya, yokohama.
<AirportMatrixClock cities={["new-delhi", "mumbai", "tokyo"]} format="12h" showSeconds showCountry showControls />
```
