# Editor Tool Dock (`editor-tool-dock`)

Vertical editor tool dock using MacDock tile size, padding, and ease-smooth hover scale.

- **Category:** Docks
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/docks/editor-tool-dock.tsx
- **Live catalog:** https://opensourceui.in/components/editor-tool-dock
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `EditorToolDock`, `EditorToolDockProps`, `EditorToolItem`

## Install

OpenSourceUI is copy-paste, not a package: copy `editor-tool-dock.tsx` from this folder into
your project (upstream path `components/docks/editor-tool-dock.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { EditorToolDock } from "@/components/docks/editor-tool-dock";

<EditorToolDock activeId="select" onSelect={(id) => console.log(id)} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
