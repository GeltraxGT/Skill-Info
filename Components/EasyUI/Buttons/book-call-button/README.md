# Book Call Button

A premium "Book a call" pill with a green expanding capsule. At rest, a 36% accent capsule holds a dotted arrow + label; on hover, the capsule fills the pill, the label slides out, and a phone icon with ringing lines fades in centered.

_Expanding accent pill with phone hover state_

- **Category:** Buttons
- **Source:** https://easyui.site/components/book-call-button
- **Registry:** https://easyui.site/r/book-call-button.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/BookCallButton.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-31
- **Badges:** Spring, State Choreography, Reduced Motion, Responsive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/book-call-button
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/book-call-button.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `book-call-button.tsx` | `src/components/ui/BookCallButton.tsx` | `components/ui/book-call-button.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Three independently-timed motion layers: expanding capsule, label/arrow, and phone icon
- Capsule grows from "left center" so the expansion feels directional, not scale-from-middle
- Hover lift (1.01) and tap compression (0.975) on the pill itself, independent of the inner choreography
- Renders as <a> when href is provided so the same component works on a marketing page or a form action
- prefers-reduced-motion collapses every spring to an instant state change — no travel, no entrance
- Decorative SVGs are aria-hidden; the label is conveyed by aria-label on the interactive root
- Native <button> / <a> elements with focus-visible ring tied to the accent color

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `string` | `'Book a call'` | Label rendered to the right of the dotted arrow at rest |
| `onClick` | `() => void` | `undefined` | Click handler — ignored when href is also provided |
| `href` | `string` | `undefined` | When provided, the pill renders as an <a> with this href instead of a <button> |
| `className` | `string` | `undefined` | Additional Tailwind classes merged into the pill root |

## Accessibility

- Semantic <button> by default; <a> when href is provided — no <div onClick>
- aria-label is set from the visible children so screen readers announce the action
- Decorative SVGs (dotted arrow, phone) are aria-hidden
- Visible focus-visible ring tied to the accent (#82ff22) for keyboard navigation
- prefers-reduced-motion fallback: all three motion layers resolve instantly to the final state
- pointer-events-none on the phone overlay ensures clicks always reach the underlying interactive element

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { BookCallButton } from "@/components/ui/book-call-button";

export function Demo() {
  return (
    <div className="flex items-center justify-center py-12">
      <BookCallButton onClick={() => console.log('Book a call clicked')} />
    </div>
  );
}
```
