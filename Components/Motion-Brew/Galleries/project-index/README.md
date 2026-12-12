# ProjectIndex (`project-index`)

An editorial project index: a numbered list of projects beside a large image panel. Hover or select a project to bring its photograph into focus through a WebGL transition (Pixel, Grain, Gradient or Mirror), then open it with a single press. The active row gets a gliding highlight and an arrow that springs in, the panel's caption and title roll to match, and the photo leans gently with the pointer. Autoplay can cycle through the list.

- **Category:** Galleries
- **Trigger:** hover or press (plus keys, in view and an optional timeline). Arrow keys move through the list. Reduced motion swaps the photos with a quick fade, and without WebGL it cross fades plain images.
- **Engine:** Motion + GSAP
- **npm packages:** clsx, gsap, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/project-index
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `project-index.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx gsap motion tailwind-merge
```

## Usage

```tsx
import { ProjectIndex } from "@/components/project-index";

export default function Work() {
  return (
    <ProjectIndex
      effect="pixel"
      projects={[
        { title: "Linden House", meta: "Residential, 2026", image: "/work/linden.jpg", href: "/work/linden" },
        { title: "Quiet Rooms", meta: "Interiors, 2025", image: "/work/quiet.jpg", href: "/work/quiet" },
      ]}
    />
  );
}
```

## Props

| Prop           | Type                                             | Default               |                                              |
| -------------- | ------------------------------------------------ | --------------------- | -------------------------------------------- |
| `projects`     | `ProjectItem[]`                                  | four samples          | `title`, `meta`, `image`, `alt`, `href`      |
| `eyebrow`      | `string`                                         | `"Selected projects"` | Above the list                               |
| `effect`       | `"pixel" \| "grain" \| "gradient" \| "mirror"`   | `"pixel"`             | The image transition                         |
| `duration`     | `number`                                         | `0.9`                 | Seconds                                      |
| `intensity`    | `number`                                         | `0.6`                 | How strong the effect is, 0 to 1             |
| `select`       | `"hover" \| "click"`                             | `"hover"`             | Focus a project on hover, or on press        |
| `imageSide`    | `"left" \| "right"`                              | `"right"`             | On wide cards                                |
| `numbers`      | `boolean`                                        | `true`                | Show 01, 02                                  |
| `meta`         | `boolean`                                        | `true`                | Show each meta line                          |
| `autoplay`     | `boolean`                                        | `false`               | Cycle on its own, paused while you are on it |
| `interval`     | `number`                                         | `4`                   | Seconds per project while autoplaying        |
| `parallax`     | `number`                                         | `0.5`                 | How far the photo leans with the pointer     |
| `defaultIndex` | `number`                                         | `0`                   |                                              |
| `onOpen`       | `(project, index) => void`                       |                       | A press on a row or the panel's button       |
| `className`    | `string`                                         |                       |                                              |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
