# Wallet Balance

An interactive wallet balance component where branded cards tuck neatly into an embossed leather pouch with spring physics. Tap the eye button to reveal or mask balances with smooth blur-crossfade transitions.

_Interactive payment cards tucked into a leather pouch with eye-toggle balance obscuring_

- **Category:** Motion
- **Source:** https://easyui.site/components/wallet-balance
- **Registry:** https://easyui.site/r/wallet-balance.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/WalletBalance.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-14
- **Badges:** Wallet, Spring Physics, Privacy Eye, Motion

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/wallet-balance
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/wallet-balance.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `wallet-balance.tsx` | `src/components/ui/WalletBalance.tsx` | `components/ui/wallet-balance.tsx` | registry:ui |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Interactive eye-toggle button to reveal or mask balances with blur-crossfade and popLayout transitions
- Staggered spring animations for fanning out and tucking cards into the pouch
- Responsive stage scaling with ResizeObserver for crisp rendering on any viewport width
- Customizable accounts array with brand marks, individual balances, and background themes
- Full accessibility support with aria-pressed, live screen reader announcements, and prefers-reduced-motion

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `accounts` | `WalletAccount[]` | `DEFAULT_ACCOUNTS` | Array of up to 3 accounts displaying logo, balance, and custom colors |
| `visible` | `boolean` | `undefined` | Controlled visibility state for balances and cards |
| `defaultVisible` | `boolean` | `true` | Uncontrolled initial visibility state |
| `onVisibleChange` | `(visible: boolean) => void` | `undefined` | Callback fired when balance visibility is toggled |
| `currency` | `string` | `'USD'` | ISO currency symbol used for formatted card amounts |
| `locale` | `string` | `'en-US'` | Locale string for number formatting |
| `totalLabel` | `string` | `'Total Balance'` | Caption label displayed below the total balance figure |
| `className` | `string` | `''` | Optional CSS class overrides for the outer container |

## Accessibility

- Toggle button provides aria-pressed and dynamic aria-label ("Show balances" / "Hide balances")
- Polite aria-live region announces total balance changes when revealed or hidden
- Card graphics and pocket SVG elements are marked aria-hidden to eliminate screen reader noise
- Full keyboard navigation with visible focus outline on the interactive eye toggle
- Respects prefers-reduced-motion with instant transitions and zero blur effects

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { WalletBalance } from "@/components/ui/wallet-balance";

export function Demo() {
  return (
    <div className="w-full py-12 flex justify-center">
      <WalletBalance />
    </div>
  );
}
```
