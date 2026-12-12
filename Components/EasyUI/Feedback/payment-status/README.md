# Payment Status

A calm, Apple-grade payment confirmation card with animated SVG path checkmark drawing, staged verification lifecycle transitions, receipt inspection, and failure recovery.

_Refined transaction status card with self-drawing checkmark and receipt actions_

- **Category:** Feedback
- **Source:** https://easyui.site/components/payment-status
- **Registry:** https://easyui.site/r/payment-status.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/PaymentStatus.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-21
- **Badges:** Payment, Feedback, SVG Motion

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/payment-status
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/payment-status.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `payment-status.tsx` | `src/components/ui/PaymentStatus.tsx` | `components/ui/payment-status.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- 5 clear lifecycle states: Processing, Verifying, Success, Failed, and Refunded
- Self-drawing SVG stroke checkmark animation upon payment confirmation
- Staggered metadata reveal for amount, transaction hash, timestamp, and card info
- Unfolding itemized receipt accordion with instant text-file receipt download
- One-click transaction ID copying with instant checkmark feedback
- Non-aggressive error state with instant retry and payment method alternatives

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `status` | `'processing' \| 'verifying' \| 'success' \| 'failed' \| 'refunded'` | `'processing'` | Current lifecycle state of payment |
| `amount` | `string \| number` | `'$149.00'` | Transaction total amount formatted or numeric |
| `currency` | `string` | `'$'` | Currency symbol prepended to amount |
| `transactionId` | `string` | `'tx_9842a8d11c7f'` | Unique transaction identifier |
| `date` | `string \| Date` | `'Today at 3:42 PM'` | Date/time timestamp of payment |
| `paymentMethod` | `string` | `'Apple Pay'` | Payment gateway or card provider |
| `last4` | `string` | `'4242'` | Last 4 digits of card or account |
| `items` | `PaymentReceiptItem[]` | `[...]` | Itemized purchase items for detailed receipt view |
| `merchantName` | `string` | `'EasyUI Cloud'` | Merchant or brand organization name |
| `onRetry` | `() => void` | `undefined` | Callback fired when user clicks Try Again |
| `onChangePaymentMethod` | `() => void` | `undefined` | Callback fired when user changes card method |

## Accessibility

- Aria-live region alerts assistive technology on status transition updates
- Keyboard accessible receipt toggle and transaction ID copy buttons
- Compliant contrast ratio on dark monochrome surface
- Full reduced-motion compatibility with zero stroke animation lag

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { PaymentStatus } from "@/components/ui/payment-status";

export function Demo() {
  return (
    <PaymentStatus
      status="success"
      amount="$149.00"
      transactionId="tx_8830192a"
      paymentMethod="Apple Pay"
      last4="4242"
    />
  );
}
```
