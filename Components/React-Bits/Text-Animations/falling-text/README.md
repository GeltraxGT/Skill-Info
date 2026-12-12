# FallingText (React Bits)

Text that breaks apart and tumbles into a pile you can drag, throw and swipe, then flies back into place.

- Category: Text-Animations (upstream llms.txt)
- Variants available: TS-TW, TS-CSS, JS-TW, JS-CSS
- Canonical variant indexed here: TS-TW (`FallingText-TS-TW`)
- npm dependencies: `matter-js@^0.20.0`
- Registry dependencies: none
- Docs / live demo / props: https://www.reactbits.dev/text-animations/falling-text
- Registry item (source, upstream): https://reactbits.dev/r/FallingText-TS-TW.json

Files in the canonical variant (paths only — source is not copied here):

- `FallingText/FallingText.tsx`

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
npx shadcn@latest add @react-bits/FallingText-TS-TW
```

## License

React Bits is MIT + Commons Clause License Condition v1.0, Copyright (c) 2026 David Haz. You may use the
component as part of an application, website, or product, including
commercially, but you may not sell, sublicense, or redistribute the
components themselves — alone, in a bundle, or as a ported version. That is
why this folder contains metadata only, not source. Full text:
`../../LICENSE-React-Bits.md` and https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md
