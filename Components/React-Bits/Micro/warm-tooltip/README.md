# WarmTooltip (React Bits)

Tooltip group where the first label waits, then its siblings open instantly while warm.

- Category: Micro (upstream llms.txt)
- Variants available: TS-TW, TS-CSS, JS-TW, JS-CSS
- Canonical variant indexed here: TS-TW (`WarmTooltip-TS-TW`)
- npm dependencies: `react-dom@^19.0.0`, `motion@^12.23.12`
- Registry dependencies: none
- Docs / live demo / props: https://www.reactbits.dev/micro/warm-tooltip
- Registry item (source, upstream): https://reactbits.dev/r/WarmTooltip-TS-TW.json

Files in the canonical variant (paths only — source is not copied here):

- `WarmTooltip/WarmTooltip.tsx`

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
npx shadcn@latest add @react-bits/WarmTooltip-TS-TW
```

## License

React Bits is MIT + Commons Clause License Condition v1.0, Copyright (c) 2026 David Haz. You may use the
component as part of an application, website, or product, including
commercially, but you may not sell, sublicense, or redistribute the
components themselves — alone, in a bundle, or as a ported version. That is
why this folder contains metadata only, not source. Full text:
`../../LICENSE-React-Bits.md` and https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md
