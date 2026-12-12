# Slate Chip Switch (`slate-chip-switch`)

Smooth pill chip switch with a white thumb and sky on-state fill — a cleaner alternative to textured toggles.

- **Category:** Buttons
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/buttons/slate-chip-switch.tsx
- **Live catalog:** https://opensourceui.in/components/slate-chip-switch
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `SlateChipSwitch`, `SlateChipSwitchProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `slate-chip-switch.tsx` from this folder into
your project (upstream path `components/buttons/slate-chip-switch.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { SlateChipSwitch } from "@/components/buttons/slate-chip-switch";

<SlateChipSwitch defaultChecked onCheckedChange={setMode} label="Enable mode" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
