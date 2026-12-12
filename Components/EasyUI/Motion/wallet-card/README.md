# Wallet Card

A premium dark wallet card with a blue radial-gradient surface, live balance display, iOS-style toggle, and a primary action button. The card surface responds to the pointer with a soft cyan shine driven entirely by MotionValues.

_Dark wallet card with pointer-driven cyan shine_

- **Category:** Motion
- **Source:** https://easyui.site/components/wallet-card
- **Registry:** https://easyui.site/r/wallet-card.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/WalletCard.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-31
- **Badges:** Pointer Shine, Spring Tap, Painted Surface

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/wallet-card
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/wallet-card.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `wallet-card.tsx` | `src/components/ui/WalletCard.tsx` | `components/ui/wallet-card.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Live balance figure with iOS-style toggle and primary action button
- Painted blue radial-gradient surface with diagonal specular sweep and outer glow
- Pointer-driven cyan shine — same MotionValue architecture as SpotlightCard
- Spring-tap response on the action button (0.97 scale)
- Full keyboard support and visible focus outline on the button
- Respects prefers-reduced-motion — shine is skipped, button tap is disabled
- Responsive aspect ratio; surface adapts without layout shift

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `balance` | `string` | `'$4,566.00'` | Headline balance figure rendered as the dominant type |
| `cardType` | `string` | `'Mastercard'` | Card brand label shown in the subtitle |
| `cardLastFour` | `string` | `'3040'` | Last four digits of the underlying card |
| `buttonLabel` | `string` | `'Use Wallet'` | Label for the primary action button |
| `onUseWallet` | `() => void` | `undefined` | Click handler for the action button |
| `disabled` | `boolean` | `false` | Disable the action button |
| `balanceLabel` | `string` | `'Total Balance'` | Small caption under the balance figure |
| `className` | `string` | `undefined` | Additional Tailwind classes merged into the card root |

## Accessibility

- Semantic <article> root with descriptive title and subtitle
- Native <button> for the action with aria-label and visible focus outline
- Pointer shine is purely decorative — aria-hidden on all glow layers
- prefers-reduced-motion fallback: shine is never tracked, button tap is skipped

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { WalletCard } from "@/components/ui/wallet-card";

export function Demo() {
  return (
    <div className="w-full max-w-md mx-auto">
      <WalletCard
        balance="$4,566.00"
        cardType="Mastercard"
        cardLastFour="3040"
        buttonLabel="Use Wallet"
        onUseWallet={() => console.log('wallet used')}
        balanceLabel="Total Balance"
      />
    </div>
  );
}
```
