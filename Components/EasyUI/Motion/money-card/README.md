# Money Card

An interactive financial wallet card featuring animated live balance updates, quick-send contact shortcuts, recent transaction history, and responsive modal sheets for sending, receiving, and viewing activity.

_Interactive financial wallet card with quick-send contacts and animated transfer sheets_

- **Category:** Motion
- **Source:** https://easyui.site/components/money-card
- **Registry:** https://easyui.site/r/money-card.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/MoneyCard.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-14
- **Badges:** Financial Card, Quick Send, Interactive Sheet, Motion

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/money-card
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/money-card.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `money-card.tsx` | `src/components/ui/MoneyCard.tsx` | `components/ui/money-card.tsx` | registry:ui |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Animated balance counter utilizing MotionValue and custom formatters for fluid number interpolation
- Interactive send and receive sheets with built-in keypad, contact selector, note input, and error handling
- Quick-send contact avatars straddling the card boundary with spring-press tactile response
- Animated transaction feed displaying directional amount badges and expandable activity list
- Settings drawer with toggleable balance masking and copyable personal payment link
- Container query architecture ensuring flawless responsiveness across all screen sizes

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `user` | `{ name: string; avatar: string }` | `DEFAULT_USER` | User profile with display name and avatar icon |
| `balance` | `number` | `52002.5` | Headline account balance in major currency units |
| `contacts` | `Contact[]` | `DEFAULT_CONTACTS` | List of quick-send contacts with avatars and tints |
| `transactions` | `Transaction[]` | `DEFAULT_TRANSACTIONS` | List of recent transactions sorted newest first |
| `onSend` | `(req: TransferRequest) => Promise<void>` | `undefined` | Async handler called upon submitting a send transfer |
| `onRequest` | `(req: TransferRequest) => Promise<void>` | `undefined` | Async handler called upon submitting a request transfer |
| `onViewAll` | `() => void` | `undefined` | Optional callback overriding default activity list opening |
| `currency` | `string` | `'USD'` | ISO currency symbol used for formatted monetary values |
| `locale` | `string` | `'en-US'` | Locale string for number and date formatting |
| `paymentLink` | `string` | `'pay.example/ana'` | Personal payment link displayed on receive and settings sheets |
| `className` | `string` | `''` | Optional CSS class overrides for the outer container |

## Accessibility

- Accessible dialog sheets with focus traps, Escape key dismissal, and backdrop click handlers
- Polite aria-live region announcing balance changes and masked privacy states
- Touch-friendly drag dismiss handles on mobile bottom sheets with reduced motion alternatives
- Semantic role="switch" for privacy balance toggle with visible keyboard focus rings

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { MoneyCard } from "@/components/ui/money-card";

export function Demo() {
  return (
    <div className="w-full py-12 flex justify-center">
      <MoneyCard
        balance={52002.5}
        onSend={async ({ contact, amount }) => {
          console.log(`Sent ${amount} to ${contact.name}`);
        }}
        onRequest={async ({ contact, amount }) => {
          console.log(`Requested ${amount} from ${contact.name}`);
        }}
      />
    </div>
  );
}
```
