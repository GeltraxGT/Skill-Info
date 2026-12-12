# Animated Tabs

Tabs with a gliding pill and panels stacked like cards that peek behind.

- **Type:** component
- **Category:** Navigation
- **Size:** 1.9 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/animated-tabs
- **Registry:** https://velora.colorlib.com/r/animated-tabs.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/animated-tabs.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/animated-tabs
```

## Files

- `animated-tabs.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### AnimatedTabs
- `tabs: Tab[]` — The tabs, in order
- `defaultValue?: string` — Value of the tab selected on first render (defaults to the first tab)
- `value?: string` — Controlled selected value
- `onValueChange?: (value: string) => void` — Called with the new value when the selection changes
- `peek?: number` (default `2`) — How many inactive panels peek out behind the active one
- `listClassName?: string` — Classes for the tab list
- `panelClassName?: string` — Classes for every panel card
- …and every `Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue">` prop

## Accessibility

- Reduced motion: The pill jumps to the selected tab and the panels swap places instantly; the stacked, offset layout stays as a static picture.
- Keyboard: One Tab stop for the tab list (roving tabindex). Arrow Left/Right move and select with wrap-around, Home and End jump to the first and last tab, and Tab then moves into the active panel.
- Screen readers: Uses tablist, tab and tabpanel roles with aria-selected, aria-controls and aria-labelledby; the peeking inactive panels are aria-hidden and inert.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { AnimatedTabs } from "@/components/velora/animated-tabs";

const tabs = [
  {
    value: "design",
    title: "Design",
    heading: "Sketch in the browser",
    body: "Start from tokens, not pixels. Every colour and radius maps to a CSS variable you can re-theme later.",
  },
  {
    value: "build",
    title: "Build",
    heading: "Copy, paste, own it",
    body: "Components land in your repo as plain TSX files. No runtime package to upgrade, no black boxes.",
  },
  {
    value: "ship",
    title: "Ship",
    heading: "Fast by default",
    body: "Each component is a few kilobytes and respects reduced motion out of the box.",
  },
  {
    value: "iterate",
    title: "Iterate",
    heading: "Tweak without fear",
    body: "Props are typed and documented, so changing behaviour is a prop away rather than a rewrite.",
  },
].map((tab) => ({
  value: tab.value,
  title: tab.title,
  content: (
    <div>
      <div className="h-1.5 bg-linear-to-r from-brand-from via-brand-via to-brand-to" />
      <div className="space-y-2 p-8">
        <h3 className="text-xl font-semibold tracking-tight">{tab.heading}</h3>
        <p className="max-w-md text-sm text-muted-foreground">{tab.body}</p>
      </div>
    </div>
  ),
}));

export default function AnimatedTabsDemo() {
  return <AnimatedTabs tabs={tabs} className="max-w-xl" />;
}
```
