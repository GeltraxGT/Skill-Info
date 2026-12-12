# Keyline Icons

**2525 icons on one 24×24 grid**, from [`@keyline-icons/react`](https://www.npmjs.com/package/@keyline-icons/react)
3.5.0 ([keylineicons.com](https://keylineicons.com)), pulled 2026-12-12 as data from the npm
registry tarball and extracted icon by icon. Four styles — stroke, two-tone, duotone, fill —
each in rounded and sharp corners: **8 variants × 2525 icons = 20200 icon instances**,
every icon individually downloadable as a standalone `.svg` and a self-contained React `.tsx`
component under `Components/Keyline-Icons/<variant>/<slug>.svg|.tsx`. Built for shadcn/ui.

## Install (package)

```bash
npm i @keyline-icons/react
```

## Usage per style

```tsx
import { Bell } from "@keyline-icons/react"          // stroke, rounded
import { Bell } from "@keyline-icons/react/two-tone" // two-tone, rounded
import { Bell } from "@keyline-icons/react/duotone"  // duotone, rounded
import { Bell } from "@keyline-icons/react/fill"     // fill, rounded

import { Bell } from "@keyline-icons/react/sharp"           // stroke, sharp
import { Bell } from "@keyline-icons/react/sharp/two-tone"  // two-tone, sharp
import { Bell } from "@keyline-icons/react/sharp/duotone"  // duotone, sharp
import { Bell } from "@keyline-icons/react/sharp/fill"     // fill, sharp
```

```tsx
import { ArrowUpRight, Check, Menu } from "@keyline-icons/react"

export function Example() {
  return (
    <>
      <Check className="size-4" />
      <ArrowUpRight size={16} />
      <Menu strokeWidth={1.5} />
    </>
  )
}
```

Every icon takes the standard `SVGProps<SVGSVGElement>` plus `size` (default 24, sets both
width and height); `strokeWidth` defaults to 2 (the set is drawn at 2 on a 24 grid) and colour
comes from `currentColor`. Every name also answers to its name plus `Icon` (`CheckIcon` is
`Check`), in every entry point. A shadcn/ui project can import from
`@keyline-icons/react/shadcn` (or `/sharp/shadcn`), which carries the names shadcn/ui's own
components import, each pointing at the drawing that stands for it here (for example
`Loader2Icon` is `LoaderCircle`, `TrashIcon` is `Bin`); the full alias maps are in
[shadcn-aliases.json](shadcn-aliases.json) (446 rounded names,
446 sharp names).

## Use an individual file instead

Copy `Components/Keyline-Icons/<variant>/<slug>.tsx` into your project — it is a
self-contained component with the same props as the package icon, no package needed — or use
`<slug>.svg` directly anywhere an SVG file works. Per-variant indexes list every icon:
[stroke](stroke/README.md), [two-tone](two-tone/README.md), [duotone](duotone/README.md), [fill](fill/README.md), [sharp-stroke](sharp-stroke/README.md), [sharp-two-tone](sharp-two-tone/README.md), [sharp-duotone](sharp-duotone/README.md), [sharp-fill](sharp-fill/README.md).

## Variants and counts

| Variant | Folder | Package import | Icons |
|---|---|---|---|
| [Stroke (rounded)](stroke/) | `stroke` | `@keyline-icons/react` | 2525 |
| [Two-tone (rounded)](two-tone/) | `two-tone` | `@keyline-icons/react/two-tone` | 2525 |
| [Duotone (rounded)](duotone/) | `duotone` | `@keyline-icons/react/duotone` | 2525 |
| [Fill (rounded)](fill/) | `fill` | `@keyline-icons/react/fill` | 2525 |
| [Stroke (sharp)](sharp-stroke/) | `sharp-stroke` | `@keyline-icons/react/sharp` | 2525 |
| [Two-tone (sharp)](sharp-two-tone/) | `sharp-two-tone` | `@keyline-icons/react/sharp/two-tone` | 2525 |
| [Duotone (sharp)](sharp-duotone/) | `sharp-duotone` | `@keyline-icons/react/sharp/duotone` | 2525 |
| [Fill (sharp)](sharp-fill/) | `sharp-fill` | `@keyline-icons/react/sharp/fill` | 2525 |

Total: 2525 unique icon names, 20200 icon instances across the 8 variants,
40400 icon files (`.svg` + `.tsx` each). Machine-readable index:
`docs/components-keyline-icons.json` (per-variant entries with the full icon name/slug arrays,
because the set is far larger than a flat per-icon manifest should be).

## How this was extracted

The npm tarball ships only bundled `dist/*.js` (22 files, no per-icon source), so
`scripts/pull-keyline-icons.py` downloads the tarball as data, verifies its registry sha512
integrity, and parses the dist JS as text — root presentation attributes and `<path>` data
literals per exported component — without executing any package code or running `npm install`.
Path data and attributes in the `.svg`/`.tsx` files are verbatim from the package; only the
wrapper markup is regenerated (same `viewBox`, `size`, `aria-hidden`, and prop-override order
as the package's own wrapper).

## License

MIT License, Copyright (c) 2026 Keyline Icons. See
[LICENSE-Keyline-Icons.md](LICENSE-Keyline-Icons.md). The upstream README notes the licence
does not grant rights in the name "Keyline Icons".
