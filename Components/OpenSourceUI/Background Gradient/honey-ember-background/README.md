# Honey Ember (`honey-ember-background`)

Cozy aurora glow in honey, amber, ember orange, and soft rose over warm ivory — food, bakery, and autumn campaigns.

- **Category:** Background Gradient
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/background-gradient/honey-ember-background.tsx
- **Live catalog:** https://opensourceui.in/components/honey-ember-background
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `HoneyEmberBackground`, `HoneyEmberBackgroundProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `honey-ember-background.tsx` from this folder into
your project (upstream path `components/background-gradient/honey-ember-background.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { HoneyEmberBackground } from "@/components/background-gradient/honey-ember-background";

<HoneyEmberBackground className="min-h-screen p-8"><h1>Harvest</h1></HoneyEmberBackground>
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
