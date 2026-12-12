# Focus Breath (`focus-breath`)

A breathing guide that pulses between inhale and exhale every four seconds. One tap to start — useful in wellness or focus flows.

- **Category:** Widgets
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/widgets/focus-breath-widget.tsx
- **Live catalog:** https://opensourceui.in/components/focus-breath
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `FocusBreathWidget`, `FocusBreathWidgetProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `focus-breath-widget.tsx` from this folder into
your project (upstream path `components/widgets/focus-breath-widget.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { FocusBreathWidget } from "@/components/widgets/focus-breath-widget";

<FocusBreathWidget label="Breathe" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
