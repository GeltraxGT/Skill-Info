# Otp Boxed Input (`otp-boxed-input`)

Full email verification card with icon header, destination text, animated square cells, progress dots, shake-on-error, and resend countdown.

- **Category:** OTP
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/otp/otp-boxed-input.tsx
- **Live catalog:** https://opensourceui.in/components/otp-boxed-input
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `OtpBoxedInput`, `OtpBoxedInputProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `otp-boxed-input.tsx` from this folder into
your project (upstream path `components/otp/otp-boxed-input.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { OtpBoxedInput } from "@/components/otp/otp-boxed-input";

<OtpBoxedInput destination="you@email.com" error={invalid} onComplete={verify} onResend={sendAgain} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
