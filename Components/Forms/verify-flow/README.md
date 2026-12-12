# VerifyFlow (`verify-flow`)

A verification card in three stages: connect, check, verified. A segmented progress bar fills as it goes, with a rolling timer underneath. First a provider row waits for sign-in, its button shimmering until pressed. Then the checks run in a soft list: a white highlight slides down to whichever check is running, and each row's status rolls from Queued to Checking to Passed while the header icon spins. Finally the header icon turns into a check with a ring pulse, a green seal spins in with a burst of sparks to show the account connected, and the Continue button counts down with a ring that drains inside it. The card's height glides between stages.

- **Category:** Forms
- **Trigger:** timeline. It plays itself as a demo, or you drive it with `stage` and `completed`. Status changes are announced politely to screen readers. Reduced motion swaps states without travel.
- **Engine:** Motion + GSAP
- **npm packages:** @gsap/react, clsx, gsap, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/verify-flow
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `verify-flow.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i @gsap/react clsx gsap lucide-react motion tailwind-merge
```

## Usage

```tsx
import { VerifyFlow } from "@/components/verify-flow";

export default function Verify({ stage, passed }: { stage: "waiting" | "checking" | "done"; passed: number }) {
  return (
    <VerifyFlow
      stage={stage}
      completed={passed}
      provider="GitHub"
      checks={["Account age", "Two-factor enabled", "Public activity"]}
      destination="Acme"
      onSignIn={() => window.open("/auth/github")}
      onContinue={() => (window.location.href = "/app")}
    />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `stage` | `"waiting" \| "checking" \| "done"` | | Current stage; unset runs the demo |
| `completed` | `number` | | Checks passed so far; the next one is running |
| `checks` | `string[]` | three checks | Checks to run |
| `title` | `string` | `"Verify your account"` | Card title |
| `provider` | `string` | `"GitHub"` | Provider on the sign-in row |
| `providerIcon` | `ReactNode` | GitHub mark | Provider icon |
| `onSignIn` | `() => void` | | Sign-in button pressed |
| `destination` | `string` | `"Acme"` | Named on the Continue button |
| `redirectSeconds` | `number` | `5` | Seconds before `onContinue` fires on its own |
| `onContinue` | `() => void` | | Continue pressed, or the countdown ran out |
| `loop` | `boolean` | `false` | Demo only: start over after finishing |
| `accent` | `string` | `"#269a5a"` | Progress and passed-check color |
| `className` | `string` | | Classes on the card |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
