# BrandBridge (`brand-bridge`)

A feature card for any site or app. On top, brand tiles (Google, Facebook, Slack, GitHub, Stripe and Spotify by default) stand in two columns either side of a hub, and only the connected ones are wired in. Each wire is a gradient in its brand's own colours fading into ink at the hub, and a glowing comet runs along it now and then; when it lands the hub's rotating colour ring pulses and a few sparks fly off. Press a tile to connect it: the wire draws itself in, brand coloured particles stream to the hub and the logo turns from gray to colour. Press again to disconnect. On its own it wires the brands in one at a time in a random order and then stays connected; a reload plays it again. Pressing a tile takes over. The wires are magnetic: bring the pointer near one and it bends toward it, lights up, and springs back with a wobble when you move away. Behind the graphic a sparse field of particles drifts, circles the hub and scatters from the pointer. A centred heading and line sit underneath.

- **Category:** Cards
- **Trigger:** press and hover (plus in view). Tiles are toggle buttons with `aria-pressed`, and changes are announced politely. Everything pauses off screen. Reduced motion keeps the wires and particles still.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/brand-bridge
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `brand-bridge.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { BrandBridge } from "@/components/brand-bridge";

export default function Integrations() {
  return (
    <BrandBridge
      title="All your tools, one hub"
      onToggle={(id, on) => (on ? connect(id) : disconnect(id))}
    />
  );
}
```

## Props

| Prop               | Type                          | Default                        |                                               |
| ------------------ | ----------------------------- | ------------------------------ | --------------------------------------------- |
| `brands`           | `BridgeBrand[]`               | six brands (`DEFAULT_BRANDS`)  | `id`, `name`, `colors` (the wire gradient), `logo`; up to eight, half on each side. `BRANDS` also has YouTube and Apple |
| `defaultConnected` | `string[]`                    | none                           | Ids wired in at first                         |
| `autoplay`         | `boolean`                     | `true`                         | Connects the brands one by one in a random order, then stays connected; pauses on hover, stops once a tile is pressed |
| `onToggle`         | `(id, connected) => void`     |                                |                                               |
| `title`            | `ReactNode`                   | `"All your tools, one hub"`    | The centred heading                           |
| `description`      | `ReactNode`                   | a short line                   | Under the heading                             |
| `hub`              | `ReactNode`                   | a small mark                   | Inside the hub                                |
| `particles`        | `number`                      | `48`                           | Background particles, 0 to 240                |
| `speed`            | `number`                      | `1`                            | Comet speed                                   |
| `className`        | `string`                      |                                |                                               |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
