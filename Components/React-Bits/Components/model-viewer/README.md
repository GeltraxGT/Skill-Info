# ModelViewer (React Bits)

A product-style 3D model viewer that frames itself and floats over a soft shadow.

- Category: Components (upstream llms.txt)
- Variants available: TS-TW, TS-CSS, JS-TW, JS-CSS
- Canonical variant indexed here: TS-TW (`ModelViewer-TS-TW`)
- npm dependencies: `@react-three/fiber@^9.3.0`, `@react-three/drei@^10.7.4`, `three@^0.180.0`
- Registry dependencies: none
- Docs / live demo / props: https://www.reactbits.dev/components/model-viewer
- Registry item (source, upstream): https://reactbits.dev/r/ModelViewer-TS-TW.json

Files in the canonical variant (paths only — source is not copied here):

- `ModelViewer/ModelViewer.tsx`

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
npx shadcn@latest add @react-bits/ModelViewer-TS-TW
```

## License

React Bits is MIT + Commons Clause License Condition v1.0, Copyright (c) 2026 David Haz. You may use the
component as part of an application, website, or product, including
commercially, but you may not sell, sublicense, or redistribute the
components themselves — alone, in a bundle, or as a ported version. That is
why this folder contains metadata only, not source. Full text:
`../../LICENSE-React-Bits.md` and https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md
