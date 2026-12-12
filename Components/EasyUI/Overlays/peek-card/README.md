# Peek Card

An origin-anchored contextual preview popover that emerges directly from target triggers on hover or tap with smart collision edge detection and rich metadata summaries.

_Origin-anchored contextual preview card with edge-aware collision detection_

- **Category:** Overlays
- **Source:** https://easyui.site/components/peek-card
- **Registry:** https://easyui.site/r/peek-card.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/PeekCard.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-21
- **Badges:** Popovers, Overlays, Context Preview

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/peek-card
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/peek-card.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `peek-card.tsx` | `src/components/ui/PeekCard.tsx` | `components/ui/peek-card.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Origin-anchored emergence animation feeling connected to source elements
- Automatic edge collision detection preventing viewport bounding overflow
- Rich preset layout for transactions, user profiles, invoices, and metrics
- Mobile tap toggle and desktop hover/focus dual interaction model
- Integrated copy actions and status indicators with reduced-motion support

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | `undefined` | Trigger target element wrapped by peek card |
| `data` | `PeekCardData` | `[...]` | Structured preview dataset |
| `delay` | `number` | `200` | Hover activation delay in milliseconds |
| `placement` | `'top' \| 'bottom' \| 'auto'` | `'auto'` | Preferred emergence direction |
| `isLoading` | `boolean` | `false` | Renders skeleton placeholder during async lookup |

## Accessibility

- Keyboard accessible through native onFocus and onBlur handlers
- Closes automatically on Escape key press or outside click

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { PeekCard } from "@/components/ui/peek-card";

export function Demo() {
  return (
    <PeekCard
      data={{
        title: "Payment #3948",
        amount: "$249.00",
        customer: { name: "Alexander Wright", email: "alex@acme.com" },
        status: "Succeeded",
      }}
    >
      <span className="underline decoration-dotted cursor-pointer">
        Payment #3948
      </span>
    </PeekCard>
  );
}
```
