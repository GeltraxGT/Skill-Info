# ParticleCard (`particle-card`)

A product feature card whose hero visual is made of particles. Any SVG is sampled into a grid, and each cell is drawn as a mono glyph, a solid block or a thin scan dash. Rings spread out from the centre like a droplet on water and morph every region between those three looks while the shape turns. On first view the particles fly in and assemble. Move the cursor through it and the particles part like water, opening a clear pool with a dense, softly rippling rim that flows after you; click to drop a ripple that spreads outward. Reach sets the size of the pool and force how strongly it parts, and a film grain can be dialed over the whole card.

- **Category:** Cards
- **Trigger:** hover (plus click, and once in view). The artwork is decorative and hidden from screen readers; the title, line and button stay real content. Drawing pauses while the card is off screen. Reduced motion draws one still, assembled frame.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/particle-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `particle-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { ParticleCard } from "@/components/particle-card";

const shape = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2l3 7h7l-5.5 4.5 2 7.5L12 16.5 5.5 21l2-7.5L2 9h7z"/></svg>`;

export default function Page() {
  return (
    <ParticleCard
      svg={shape}
      title="Your brand, in motion"
      description="Upload a mark and watch it flow."
      href="/features/particles"
    />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `svg` | `string` | a radiating starburst mark | SVG markup; its shapes become particles |
| `look` | `"mixed" \| "glyph" \| "block" \| "scan"` | `"mixed"` | All three looks morphing, or one only |
| `background` | `string` | `"#ffffff"` | Card color |
| `color` | `string` | `"#242423"` | Particle color; only the artwork uses it |
| `textColor` | `string` | `"#242423"` | Title, line and button color |
| `cell` | `number` | `6` | Grid cell size, px |
| `spin` | `number` | `1` | Turns per minute; `0` holds still |
| `force` | `number` | `0.75` | How strongly the cursor parts the particles, 0 to 3 |
| `reach` | `number` | `130` | Radius of the pool the cursor opens, px |
| `grain` | `number` | `0` | Film grain over the card, 0 to 1 |
| `chars` | `string` | `"01/>."` | Glyph characters, densest first |
| `title` | `string` | a short headline | Feature title |
| `description` | `string` | a short line | One short line about the feature |
| `cta` | `string` | `"Learn more"` | Button label |
| `href` | `string` | | Where the button goes |
| `onOpen` | `() => void` | | Button handler when there is no `href` |
| `className` | `string` | | Size and shape of the card |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
