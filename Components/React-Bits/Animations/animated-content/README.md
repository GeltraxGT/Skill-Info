# AnimatedContent (React Bits)

Wrapper that reveals its content on scroll with slides, blur, 3D tilts, soft wipes and staggered children.

- Category: Animations (upstream llms.txt)
- Variants available: TS-TW, TS-CSS, JS-TW, JS-CSS
- Canonical variant indexed here: TS-TW (`AnimatedContent-TS-TW`)
- npm dependencies: `gsap@^3.13.0`
- Registry dependencies: none
- Docs / live demo / props: https://www.reactbits.dev/animations/animated-content
- Registry item (source, upstream): https://reactbits.dev/r/AnimatedContent-TS-TW.json

Files in the canonical variant (paths only — source is not copied here):

- `AnimatedContent/AnimatedContent.tsx`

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
npx shadcn@latest add @react-bits/AnimatedContent-TS-TW
```

## License

React Bits is MIT + Commons Clause License Condition v1.0, Copyright (c) 2026 David Haz. You may use the
component as part of an application, website, or product, including
commercially, but you may not sell, sublicense, or redistribute the
components themselves — alone, in a bundle, or as a ported version. That is
why this folder contains metadata only, not source. Full text:
`../../LICENSE-React-Bits.md` and https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md
