# PaymentForm (`payment-form`)

A white card for adding a payment card. Every field is a soft gray pill with a label that floats up on focus, and one ink focus ring glides from field to field as you move through the form; each field's icon gives the same quick pop and tilt when it takes focus. The card number groups itself as you type and the card network logo rolls in when the number is recognised. The expiry adds its own slash. Valid fields draw a light check; a field left wrong shakes once and rolls in a hint. A spring switch saves the card. The button stays muted until the form is complete, its lock shackle snapping shut when it is ready; a press runs a spinner, then the button turns green and draws a check. Then the whole card becomes a confirmation in the style of VerifyFlow: the green seal spins in, draws its check and bursts sparks, a pill shows the card's logo, last four and expiry, and Add another and Continue sit side by side. When the card scrolls into view, the title, fields, switch and button rise out of a soft blur one after another; Add another blurs the confirmation away and plays the same rise back into a fresh form with the cursor in the number field.

- **Category:** Forms
- **Trigger:** type (plus focus and press). Fields use the standard card autocomplete names, errors are tied to their inputs, results are announced in a polite live region, and reduced motion swaps the movement for fades. Card numbers are checked for length and the Luhn checksum; real payments still need your provider's own validation.
- **Engine:** Motion + GSAP
- **npm packages:** @gsap/react, clsx, gsap, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/payment-form
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `payment-form.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i @gsap/react clsx gsap lucide-react motion tailwind-merge
```

## Usage

```tsx
import { PaymentForm } from "@/components/payment-form";

export default function Page() {
  return (
    <PaymentForm
      onSubmit={(details) =>
        fetch("/api/cards", { method: "POST", body: JSON.stringify(details) })
      }
    />
  );
}
```

## Props

| Prop            | Type                           | Default                  |                                                                                                                        |
| --------------- | ------------------------------ | ------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| `title`         | `string`                       | `"Payment details"`      | Card title                                                                                                             |
| `subtitle`      | `string`                       | a short line             | Line under the title                                                                                                   |
| `cta`           | `string`                       | `"Save card"`            | Button label                                                                                                           |
| `doneLabel`     | `string`                       | `"Card saved"`           | Button label once saved                                                                                                |
| `defaultSave`   | `boolean`                      | `true`                   | Whether the save switch starts on                                                                                      |
| `onSubmit`      | `(details) => void \| Promise` |                          | Called with `{ number, name, expiry, cvc, brand, save }`; a promise holds the spinner, a rejection returns to the form |
| `continueLabel` | `string`                       | `"Continue to checkout"` | Confirmation button label                                                                                              |
| `onContinue`    | `() => void`                   |                          | Called by the confirmation's continue button                                                                           |
| `className`     | `string`                       |                          | Size and shape of the card                                                                                             |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
