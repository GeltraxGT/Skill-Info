# PromptInput (`prompt-input`)

A white composer for an AI assistant. The field grows smoothly as you write, and while it is empty its placeholder rolls through example prompts. Underneath sits a row of tools: an attach icon that plays on hover and adds file chips that pop in (and shrink away when removed), a model picker that opens upward with a sliding highlight, a web search toggle with an earth that turns on hover, and a mic that turns into live sound bars with a running timer, then types out what it heard. The send button stays quiet until there is something to send, then wakes into ink; pressing it (or Enter) launches the arrow upward and turns the button into a stop square while a soft neutral glow breathes around the card and a light shimmer travels round its edge until the reply is done. Shift and Enter make a new line.

- **Category:** Forms
- **Trigger:** type (plus press). Enter sends and Shift+Enter makes a new line. Every tool is a labelled button, the model menu is a listbox that closes on Escape, status is announced in a polite live region, and reduced motion keeps every state but drops the movement.
- **Engine:** Motion + GSAP
- **npm packages:** @gsap/react, clsx, gsap, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/prompt-input
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `prompt-input.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i @gsap/react clsx gsap motion tailwind-merge
```

## Usage

```tsx
import { PromptInput } from "@/components/prompt-input";

export default function Page() {
  return (
    <PromptInput
      onSubmit={({ text, model, web, files }) =>
        ask(text, { model, web, files })
      }
      onAttach={() => openFilePicker()}
    />
  );
}
```

## Props

| Prop           | Type                                               | Default            |                                                                    |
| -------------- | -------------------------------------------------- | ------------------ | ------------------------------------------------------------------ |
| `placeholders` | `string[]`                                         | four examples      | Placeholders the empty field rolls through                         |
| `models`       | `{ id; label; hint }[]`                            | three models       | Models in the picker                                               |
| `onSubmit`     | `({ text, model, web, files }) => void \| Promise` |                    | Called on send; a promise keeps the working state until it settles |
| `onAttach`     | `() => void`                                       | adds a sample file | Called by the attach button                                            |
| `className`    | `string`                                           |                    | Size and shape of the composer                                     |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
