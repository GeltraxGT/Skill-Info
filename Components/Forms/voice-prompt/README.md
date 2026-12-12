# VoicePrompt (`voice-prompt`)

A composer for an AI assistant that you can talk to. At rest a low tide of colour breathes along the bottom of the card. Press the mic and the card opens up while the tide rises: a soft glow that deepens from a lit crest to a dark core, with slow noise swirling through it and a thin light along the crest. The crest is shaped by your voice: a wide lobe swells with low tones, twin lobes with the middle and a fine ripple with the highs. Loud moments overdrive it: rows shear, strips tear and the colour channels split apart, like a signal pushed too hard. With microphone access it follows your real voice; without it, a made-up voice drives it. The words it hears arrive one by one at the top of the card, each sharpening out of a blur, in a two line window that works like a teleprompter: as you keep talking the text glides up and the oldest line fades away through the top. A faint shimmer runs round the card's outline in the glow colours. Press the mic again (now a check) to keep them, ready to send, or the cross to throw them away. A mode picker opens upward with a sliding highlight, and the send button wakes once there is text.

- **Category:** Forms
- **Trigger:** press. Every control is a labelled button, Escape cancels listening, Enter sends and Shift and Enter make a new line. The heard words are announced politely. Reduced motion keeps every state but holds the glow still.
- **Engine:** Motion + GSAP
- **npm packages:** @gsap/react, clsx, gsap, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/voice-prompt
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `voice-prompt.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i @gsap/react clsx gsap motion tailwind-merge
```

## Usage

```tsx
import { VoicePrompt } from "@/components/voice-prompt";

export default function Assistant() {
  return (
    <VoicePrompt
      theme="light"
      onSubmit={({ text, mode }) => ask(text, mode)}
    />
  );
}
```

The demo shows a set line (`script`) as the heard words. Words only advance while the voice level is up, so they follow your speech. Plug in your own speech to text for real transcripts.

## Props

| Prop          | Type                                  | Default             |                                                  |
| ------------- | ------------------------------------- | ------------------- | ------------------------------------------------ |
| `placeholder` | `string`                              | `"Ask me anything"` | Placeholder for the empty field                  |
| `modes`       | `{ id; label; hint }[]`               | Agent, Chat, Research | Modes in the picker                            |
| `colors`      | `string[]`                            | dusk                | Four colours: core, body, crest, outer bloom     |
| `theme`       | `"light" \| "dark"`                   | `"light"`           | Card theme                                       |
| `microphone`  | `boolean`                             | `true`              | Ask for the mic so the wave follows a real voice |
| `script`      | `string`                              | a sample request    | Words revealed while listening                   |
| `onSubmit`    | `({ text, mode }) => void`            |                     | Called on send                                   |
| `onAttach`    | `() => void`                          |                     | Called by the plus button                        |
| `className`   | `string`                              |                     | Placement                                        |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
