# ContactCard (`contact-card`)

A Contact link that lives inside a sentence ("Not just a simple Contact button."), set in the sentence's own size, weight and colour with just an arrow after it. Hovering draws an underline under it, turns the arrow up toward the card and lifts a white contact card out of it with a soft spring and a blur, its rows rising in one after another: an avatar with a breathing "available" dot, the name and role, the email address, a LinkedIn link and a Book a call button. Pressing the email copies it, the icon flipping to a check while the label rolls to Copied. The LinkedIn and Book arrows slide through on hover. The card stays open while the pointer travels from the link onto it, and closes a moment after it leaves, on Escape, or on a click elsewhere. Keyboard focus and a tap on touch open it too.

- **Category:** Cards
- **Trigger:** hover (plus focus and press). The link reports whether the card is open, the card is a labelled dialog, and reduced motion keeps every state but drops the movement.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/contact-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `contact-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { ContactCard } from "@/components/contact-card";

export default function Page() {
  return (
    <p className="text-[28px] font-semibold leading-[1.3] tracking-[-0.025em]">
      Not just a simple{" "}
      <ContactCard
        name="Maya Lindqvist"
        role="Design lead"
        avatar="/team/maya.jpg"
        email="maya@studio.co"
        linkedin="https://www.linkedin.com/in/maya"
        bookHref="https://cal.com/maya"
      />{" "}
      button.
    </p>
  );
}
```

## Props

| Prop        | Type         | Default            |                                                       |
| ----------- | ------------ | ------------------ | ----------------------------------------------------- |
| `label`     | `string`     | `"Contact"`        | Pill label                                            |
| `name`      | `string`     | `"Maya Lindqvist"` | Who you are reaching                                  |
| `role`      | `string`     | `"Design lead"`    | Their role                                            |
| `avatar`    | `string`     | a photo            | Their photo                                           |
| `email`     | `string`     | `"maya@studio.co"` | Email address, copied on press                        |
| `linkedin`  | `string`     | linkedin.com       | LinkedIn profile URL                                  |
| `bookHref`  | `string`     |                    | Booking link; without it the button calls `onBook`    |
| `onBook`    | `() => void` |                    | Called by the book button when there is no `bookHref` |
| `bookLabel` | `string`     | `"Book a call"`    | Book button label                                     |
| `available` | `boolean`    | `true`             | Show the available dot                                |
| `className` | `string`     |                    | Placement of the pill                                 |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
