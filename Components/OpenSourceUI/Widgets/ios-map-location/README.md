# Ios Map Location (`ios-map-location`)

Map pin widget with your city name — simple location card in the iOS family. Good for travel apps, weather screens, or profile headers.

- **Category:** Widgets
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/widgets/ios-map-location-widget.tsx
- **Live catalog:** https://opensourceui.in/components/ios-map-location
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `IosMapLocationWidget`, `IosMapLocationWidgetProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `ios-map-location-widget.tsx` from this folder into
your project (upstream path `components/widgets/ios-map-location-widget.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { IosMapLocationWidget } from "@/components/widgets/ios-map-location-widget";

<IosMapLocationWidget city="Kolkata" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
