# Forgot Password Form (`forgot-password-form`)

Password reset request form with email validation, loading state, success screen, and back-to-login navigation.

- **Category:** Forms
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/forms/forgot-password-form.tsx
- **Live catalog:** https://opensourceui.in/components/forgot-password-form
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`, `next`
- **Internal imports:** `@/lib/cn`
- **Exports:** `ForgotPasswordForm`, `ForgotPasswordFormProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `forgot-password-form.tsx` from this folder into
your project (upstream path `components/forms/forgot-password-form.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { ForgotPasswordForm } from "@/components/forms/forgot-password-form";

<ForgotPasswordForm onSubmit={async (email) => requestReset(email)} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
