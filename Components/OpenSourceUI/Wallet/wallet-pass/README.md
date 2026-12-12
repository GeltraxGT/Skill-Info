# Wallet Pass (`wallet-pass`)

Flippable membership pass — gradient front with tier and expiry, QR grid on the back. Tap or hover to flip between sides.

- **Category:** Wallet
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/wallet/wallet-pass-card.tsx
- **Live catalog:** https://opensourceui.in/components/wallet-pass
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `next`
- **Internal imports:** `@/lib/cn`
- **Exports:** `WalletPassCard`, `WalletPassCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `wallet-pass-card.tsx` from this folder into
your project (upstream path `components/wallet/wallet-pass-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { WalletPassCard } from "@/components/wallet/wallet-pass-card";

<WalletPassCard />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
