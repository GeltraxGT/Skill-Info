# Apple Hello Loader (`apple-hello-loader`)

Apple-style greeting loader that cycles through hello, bonjour, hola, and more with a soft fade. Pass greetings, intervalMs, and fadeMs to tune the loop.

- **Category:** Loaders
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/loaders/apple-hello-loader.tsx
- **Live catalog:** https://opensourceui.in/components/apple-hello-loader
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `AppleHelloLoader`, `AppleHelloLoaderProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `apple-hello-loader.tsx` from this folder into
your project (upstream path `components/loaders/apple-hello-loader.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { AppleHelloLoader } from "@/components/loaders/apple-hello-loader";

<AppleHelloLoader greetings={["hello", "hola"]} intervalMs={2600} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
