# BellToggle (`bell-toggle`)

A pill toggle for notifications. Off, it is a soft gray pill with a muted bell crossed by a slash. Pressing it turns it on: the pill unfurls wider and turns white, the slash draws itself away, the bell rings (it swings on its hanger while the clapper swings the other way a beat behind, and two sound waves draw out on each side and fade), and the label crossfades to the on text. Pressing again turns it off: the slash strokes back across the bell, the bell gives a small droop, the label crossfades back and the pill folds down to its gray rest. Hovering the on pill gives the bell a little nudge.

- **Category:** Buttons
- **Trigger:** press. It is a real switch (`role="switch"` with `aria-checked`), works controlled or uncontrolled, and reduced motion keeps the changes but drops the swinging.
- **Engine:** Motion + GSAP
- **npm packages:** @gsap/react, clsx, gsap, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/bell-toggle
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `bell-toggle.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i @gsap/react clsx gsap motion tailwind-merge
```

## Usage

```tsx
import { BellToggle } from "@/components/bell-toggle";

export default function Page() {
  const [on, setOn] = useState(false);
  return <BellToggle on={on} onChange={setOn} />;
}
```

## Props

| Prop        | Type                    | Default              |                                                          |
| ----------- | ----------------------- | -------------------- | -------------------------------------------------------- |
| `on`        | `boolean`               |                      | Whether it is on; leave out to let it keep its own state |
| `defaultOn` | `boolean`               | `false`              | Whether it starts on                                     |
| `onChange`  | `(on: boolean) => void` |                      | Called with the new state                                |
| `label`     | `string`                | `"Notify me"`        | Label while off                                          |
| `onLabel`   | `string`                | `"Notifications on"` | Label while on                                           |
| `className` | `string`                |                      | Size and shape of the pill                               |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
