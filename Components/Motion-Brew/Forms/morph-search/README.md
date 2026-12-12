# MorphSearch (`morph-search`)

A search pill that turns into a white card on focus. Each typed letter rises out of a light blur while the real input stays underneath, so the caret, selection and paste behave normally. Matches grow the card and cascade in, re-flowing smoothly as the list narrows, with the matched part of each title marked by a soft highlighter tint. A query with no matches gets a small head-shake and a friendly empty state: a puzzled face that tilts its head while a question mark pops up beside it, a hint, and a Clear search button.

- **Category:** Forms
- **Trigger:** focus, then type. It is an ARIA combobox: Arrow keys move a sliding highlight, Enter picks, Escape clears and then closes, and the result count is announced. Reduced motion drops the letter and list motion.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/morph-search
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `morph-search.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { MorphSearch } from "@/components/morph-search";

export default function Page() {
  return (
    <MorphSearch
      placeholder="Search customers"
      items={customers.map((c) => ({ title: c.name, subtitle: c.city }))}
      onSelect={(item) => openCustomer(item.title)}
    />
  );
}
```

Matching is a case-insensitive "contains" on `title`, so the highlight can sit anywhere in the name.

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `items` | `SearchItem[]` | address book | `{ title, subtitle? }`; search runs on `title` |
| `placeholder` | `string` | `"Search people"` | Placeholder and accessible name |
| `limit` | `number` | `5` | Most results shown |
| `onSelect` | `(item) => void` | | A result was picked with a click or Enter |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
