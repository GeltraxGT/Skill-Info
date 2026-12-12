# TestimonialStack (`testimonial-stack`)

A stack of white testimonial cards that you swipe through like a deck. Each card has the company's logo, the quote in large type and the person behind it with their photo, name and role, plus an optional row of stars. The first time it scrolls into view the deck is dealt: the cards glide up into the stack one by one, back card first. Cards behind the front one are ghosts, soft gray shapes where their logo, quote and person will be, so nothing is readable before it comes to the front. Grab the front card and it follows your hand, leaning into the drag; throw it any way and it flies off and tucks in at the back, while the stack slides up a step. Every card that reaches the front plays a small arrival: the logo slides in, its stars (when shown) pop in one after another, its words come into focus in a quick wave, then the photo settles in and the name and role rise in. With autoplay on it swipes itself every few seconds, a random way each time, pausing while you hover, drag or focus it, and while it is off screen.

- **Category:** Cards
- **Trigger:** drag (plus hover, press and keys). A click or Enter sends the front card on, the arrow keys throw it that way, touch keeps the page scrolling and throws on a sideways swipe or flick, on narrow screens the cards narrow to 320px (quote down to 20px) before the stack scales down to fit, and reduced motion swaps the throws and arrivals for quick moves.
- **Engine:** Motion + GSAP
- **npm packages:** @gsap/react, clsx, gsap, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/testimonial-stack
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `testimonial-stack.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i @gsap/react clsx gsap motion tailwind-merge
```

## Usage

```tsx
import { TestimonialStack } from "@/components/testimonial-stack";

const testimonials = [
  { quote: "It finally feels as good as it works.", name: "Maya Chen", role: "Design lead", avatar: "/maya.jpg", logo: <img src="/logos/northwind.svg" alt="Northwind" className="h-6" /> },
  { quote: "Our users noticed before we told them.", name: "Daniel Okafor", role: "Founder", avatar: "/daniel.jpg", logo: <img src="/logos/harbor.svg" alt="Harbor" className="h-6" />, rating: 4 },
];

export default function Page() {
  return <TestimonialStack testimonials={testimonials} />;
}
```

## Props

| Prop           | Type                                         | Default            |                                           |
| -------------- | -------------------------------------------- | ------------------ | ----------------------------------------- |
| `testimonials` | `{ quote; name; role; avatar; logo?; rating? }[]` | six examples  | Cards, front first; `logo` is a node about 24px tall, `rating` is out of 5 |
| `width`        | `number`                                     | `480`              | Widest card width in px; narrows to 320 on small screens first |
| `height`       | `number`                                     | `360`              | Card height in px; keep quotes short      |
| `stars`        | `boolean`                                    | `false`            | Show each card's rating as stars          |
| `stackSpeed`   | `number`                                     | `1`                | How fast the deck is dealt; 2 is twice as fast |
| `autoplay`     | `number \| false`                            | `4000`             | Swipes on by itself every this many ms    |
| `onChange`     | `(testimonial, index) => void`               |                    | Called with the card now at the front     |
| `className`    | `string`                                     |                    | Placement                                 |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
