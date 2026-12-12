# ActionMenu (`action-menu`)

A dropdown of actions and links with a crafted feel. Opening springs the panel out of its trigger while the items cascade in. A soft highlight slides between items as you hover or arrow through them. Copy actions shrink their icon away and draw a check while the label swaps to "Copied"; download actions bounce their arrow while a light gray water fill (the ReceiptButton loader) washes across the row, then draw the check. Link items nudge their arrow.

- **Category:** Navigation
- **Trigger:** press, then hover. Full keyboard support: Arrow keys, Home and End move through items, Enter or Space chooses, Escape closes and returns focus to the trigger, Tab closes. A click outside closes it. Uses menu roles, and confirmations are announced.
- **Engine:** Motion + GSAP
- **npm packages:** @gsap/react, clsx, gsap, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/action-menu
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `action-menu.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i @gsap/react clsx gsap motion tailwind-merge
```

## Usage

```tsx
import { ActionMenu } from "@/components/action-menu";

export default function Page() {
  return (
    <ActionMenu
      label="Export"
      items={[
        { kind: "copy", label: "Copy as Markdown", copyText: markdown },
        { kind: "download", label: "Download PDF", onSelect: () => exportPdf() },
        { kind: "separator" },
        { kind: "link", label: "Open in editor", href: "/editor" },
      ]}
    />
  );
}
```

Download items wait for a returned promise before drawing the check, so the fill covers the real work.

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `label` | `ReactNode` | `"Brand assets"` | Trigger button label |
| `items` | `ActionMenuItem[]` | brand-asset menu | `copy`, `download`, `link` or `separator` entries |
| `defaultOpen` | `boolean` | `false` | Start open |
| `confirmFor` | `number` | `1400` | How long the check shows, ms |

Item fields: `label`, `doneLabel` (copy and download), `copyText` (copy), `onSelect`, `href` (link).

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
