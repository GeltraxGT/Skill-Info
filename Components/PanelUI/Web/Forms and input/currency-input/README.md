# CurrencyInput (`currency-input`) — PanelUI Web

An amount in the currency it is counted in, in one card: the figure, the currency's pill and a list to choose from.

- **Category:** Forms and input
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/currency-input/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `tailwind-variants`
- **Internal imports:** `../scroll-area`, `./parse`
- **Exports:** `CurrencyColor`, `CurrencyInput`, `CurrencyInputProps`, `CurrencyOption`, `CurrencyValue`, `parseAmount`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/currency-input
```

Or from npm as `panelui-web/currency-input`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { CurrencyInput } from "@/components/panelui/currency-input"
```

```tsx
<CurrencyInput currencies={currencies} label="Amount" defaultValue={{ code: 'USD', amount: 250 }} />
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
