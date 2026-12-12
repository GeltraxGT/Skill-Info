# Otp Underline Input (`otp-underline-input`)

Editorial underline OTP with serif heading and animated focus rules. Same edge-case handling as boxed — typing, delete, paste, and one-time-code autocomplete.

- **Category:** OTP
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/otp/otp-underline-input.tsx
- **Live catalog:** https://opensourceui.in/components/otp-underline-input
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `OtpUnderlineInput`, `OtpUnderlineInputProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `otp-underline-input.tsx` from this folder into
your project (upstream path `components/otp/otp-underline-input.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { OtpUnderlineInput } from "@/components/otp/otp-underline-input";

<OtpUnderlineInput length={6} label="Enter code" onComplete={handleVerify} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
