# Weather Snapshot (`weather-snapshot`)

Compact weather card with temperature, highs/lows, humidity, and wind — clear or rain variants.

- **Category:** Others
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/others/weather-snapshot-card.tsx
- **Live catalog:** https://opensourceui.in/components/weather-snapshot
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `WeatherSnapshotCard`, `WeatherSnapshotCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `weather-snapshot-card.tsx` from this folder into
your project (upstream path `components/others/weather-snapshot-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { WeatherSnapshotCard } from "@/components/others/weather-snapshot-card";

<WeatherSnapshotCard city="Kolkata" variant="rain" temperature={28} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
