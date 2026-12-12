# Minimal Agenda (`minimal-agenda`)

Today's tasks with times — tap a row to mark it done with a strikethrough and checkmark. Clean enough for a daily planner sidebar.

- **Category:** Widgets
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/widgets/minimal-agenda-widget.tsx
- **Live catalog:** https://opensourceui.in/components/minimal-agenda
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `MinimalAgendaWidget`, `MinimalAgendaWidgetProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `minimal-agenda-widget.tsx` from this folder into
your project (upstream path `components/widgets/minimal-agenda-widget.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { MinimalAgendaWidget } from "@/components/widgets/minimal-agenda-widget";

<MinimalAgendaWidget />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
