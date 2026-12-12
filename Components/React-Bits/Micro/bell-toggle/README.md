# BellToggle (React Bits)

Pill toggle where a press rings the bell, crossfades the label and unfurls the pill.

- Category: Micro (upstream llms.txt)
- Variants available: TS-TW, TS-CSS, JS-TW, JS-CSS
- Canonical variant indexed here: TS-TW (`BellToggle-TS-TW`)
- npm dependencies: `motion@^12.23.12`, `@hugeicons/react@^1.1.10`, `@hugeicons/core-free-icons@^4.3.3`
- Registry dependencies: none
- Docs / live demo / props: https://www.reactbits.dev/micro/bell-toggle
- Registry item (source, upstream): https://reactbits.dev/r/BellToggle-TS-TW.json

Files in the canonical variant (paths only — source is not copied here):

- `BellToggle/BellToggle.tsx`

## Install (into your own app)

Add the registry to your `components.json`:

```json
{
  "registries": {
    "@react-bits": "https://reactbits.dev/r/{name}.json"
  }
}
```

Then:

```bash
npx shadcn@latest add @react-bits/BellToggle-TS-TW
```

## License

React Bits is MIT + Commons Clause License Condition v1.0, Copyright (c) 2026 David Haz. You may use the
component as part of an application, website, or product, including
commercially, but you may not sell, sublicense, or redistribute the
components themselves — alone, in a bundle, or as a ported version. That is
why this folder contains metadata only, not source. Full text:
`../../LICENSE-React-Bits.md` and https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md
