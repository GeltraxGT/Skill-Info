# ContourLines (`contour-lines`)

A background of live topographic contour lines. Drifting noise is traced into contour lines, every fourth line a little heavier like the index lines on a real map. The pointer raises a soft hill, so the lines bend and crowd around it and light up near it; a press sends a wave out through the terrain, and while the pointer is away one rises on its own now and then. On the way in the lines spread out from the centre. Anything you pass as children sits on top.

- **Category:** Backgrounds
- **Trigger:** hover and press (plus in view). The lines are decorative and hidden from screen readers; the loop pauses when they are off screen, and reduced motion draws one still frame.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/contour-lines
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `contour-lines.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { ContourLines } from "@/components/contour-lines";

export default function Hero() {
  return (
    <ContourLines className="h-[480px] rounded-3xl bg-white" lines={14}>
      <div className="relative grid h-full place-items-center">
        <h1 className="text-[32px] font-medium tracking-tight">Find your way</h1>
      </div>
    </ContourLines>
  );
}
```

## Props

| Prop          | Type        | Default     |                                                  |
| ------------- | ----------- | ----------- | ------------------------------------------------ |
| `color`       | `string`    | `"#242423"` | Line colour                                      |
| `lines`       | `number`    | `14`        | Contour levels to trace; more is tighter         |
| `scale`       | `number`    | `1`         | Size of the hills and valleys                    |
| `speed`       | `number`    | `1`         | Drift speed                                      |
| `lift`        | `number`    | `1`         | How high the pointer's hill rises                |
| `interactive` | `boolean`   | `true`      | Raise a hill under the pointer and wave on press |
| `children`    | `ReactNode` |             | Content laid over the lines                      |
| `className`   | `string`    |             | Size and placement; it fills its width           |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
