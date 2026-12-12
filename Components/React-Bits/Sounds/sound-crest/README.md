# SoundCrest (React Bits)

A brighter four note lift for bigger wins.

- Category: Sounds (upstream sound library (registry Sound* items))
- Variants available: TS, JS
- Canonical variant indexed here: TS (`SoundCrest-TS`)
- npm dependencies: none
- Registry dependencies: `SoundEngine-TS`
- Registry item (source, upstream): https://reactbits.dev/r/SoundCrest-TS.json

Files in the canonical variant (paths only — source is not copied here):

- `crest.ts`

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
npx shadcn@latest add @react-bits/SoundCrest-TS
```

## License

React Bits is MIT + Commons Clause License Condition v1.0, Copyright (c) 2026 David Haz. You may use the
component as part of an application, website, or product, including
commercially, but you may not sell, sublicense, or redistribute the
components themselves — alone, in a bundle, or as a ported version. That is
why this folder contains metadata only, not source. Full text:
`../../LICENSE-React-Bits.md` and https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md
