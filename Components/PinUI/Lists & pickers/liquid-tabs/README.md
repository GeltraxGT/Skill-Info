# Liquid Tabs

A notifications card whose active tab is liquid, flowing from tab to tab.

- **Type:** component
- **Category:** Lists & pickers
- **Source:** https://pinui.xyz/components/liquid-tabs
- **Registry:** https://www.pinui.xyz/r/liquid-tabs.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/liquid-tabs.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `LiquidTabs.tsx` | `components/pinui/LiquidTabs.tsx` | `components/pinui/LiquidTabs.tsx` |
| `liquid-tabs.css` | `components/pinui/liquid-tabs.css` | `components/pinui/liquid-tabs.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { LiquidTabs } from "@/components/pinui/LiquidTabs";

export default function LiquidTabsDemo() {
  return <LiquidTabs />;
}
```
