# WalletCard (`wallet-card`)

A balance card with a currency switch and quick actions. The balance counts up from zero on odometer wheels when the card comes into view, like the chart cards, while the action circles pop in. Picking another currency from the pill rolls the balance on odometer wheels (with a light motion blur) to the converted amount, formatted the way that currency is written. Each icon enters from the direction of its action, then plays its own animated icon when its circle is hovered: the arrows lift and drop, exchange turns, the card, receipt, coins, phone and trend line each have their own move. Pressing squashes the circle and ripples a ring. "More" expands to reveal more actions in a cascade.

- **Category:** Cards
- **Trigger:** in view, then press and hover. The currency list is a keyboard-friendly listbox (Arrow keys, Enter, Escape) with a sliding highlight; a click outside closes it. Reduced motion keeps every change instant.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/wallet-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `wallet-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { WalletCard } from "@/components/wallet-card";

export default function Page() {
  return (
    <WalletCard
      balance={12480.2}
      currencies={[
        { code: "EUR", flag: "🇪🇺", name: "Euro", rate: 1, locale: "de-DE" },
        { code: "USD", flag: "🇺🇸", name: "US dollar", rate: 1.09 },
      ]}
      actions={[
        { label: "Send", icon: "transfer", onSelect: () => openSend() },
        { label: "Add", icon: "topup", onSelect: () => openTopUp() },
        { label: "Swap", icon: "exchange" },
        { label: "Later", icon: "paylater" },
      ]}
    />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `balance` | `number` | `3840.52` | Balance in the first currency's units |
| `currencies` | `WalletCurrency[]` | USD, EUR, GBP, IDR | `{ code, flag, name, rate, locale?, digits? }`; the first is the base |
| `actions` | `WalletAction[]` | transfer, top up, exchange, pay later | `{ label, icon, onSelect? }` always shown |
| `moreActions` | `WalletAction[]` | bills, savings, mobile, invest | Revealed by "More features"; empty hides the row |
| `color` | `string` | `"#2a2e3c"` | Action circle color |
| `duration` | `number` | `1.4` | Count-up and currency roll length, seconds |

Icons: `transfer`, `topup`, `exchange`, `paylater`, `bills`, `savings`, `mobile`, `invest`.

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
