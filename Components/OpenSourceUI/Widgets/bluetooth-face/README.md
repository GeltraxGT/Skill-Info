# Bluetooth Face (`bluetooth-face`)

A teal mascot face that reacts when Bluetooth connects or drops. Toggle on/off with an expression change — playful, but still reads as a real status widget.

- **Category:** Widgets
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/widgets/bluetooth-face-widget.tsx
- **Live catalog:** https://opensourceui.in/components/bluetooth-face
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `BluetoothFaceWidget`, `BluetoothFaceWidgetProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `bluetooth-face-widget.tsx` from this folder into
your project (upstream path `components/widgets/bluetooth-face-widget.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { BluetoothFaceWidget } from "@/components/widgets/bluetooth-face-widget";

<BluetoothFaceWidget deviceName="Bluetooth" defaultOn />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
