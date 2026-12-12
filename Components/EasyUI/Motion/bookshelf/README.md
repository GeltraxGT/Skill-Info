# Bookshelf

An interactive 3D bookshelf with animated book covers, keyboard navigation, and expandable reading details.

_A shelf of interactive 3D books_

- **Category:** Motion
- **Source:** https://easyui.site/components/bookshelf
- **Registry:** https://easyui.site/r/bookshelf.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/Bookshelf.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-11-25
- **Badges:** 3D, Interactive, Reduced Motion, Responsive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/bookshelf
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/bookshelf.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `bookshelf.tsx` | `src/components/ui/Bookshelf.tsx` | `components/ui/bookshelf.tsx` | registry:ui |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- CSS 3D book covers with generated typography or optional cover images
- Hover and keyboard focus previews a book; activation opens its cover and details
- Arrow keys navigate, Enter opens or closes, and Escape closes the selected book
- Horizontally scrollable layout on narrow screens
- Respects reduced-motion preferences
- Controlled open state and customizable action buttons

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `books` | `BookItem[]` | `required` | Books to display, each with an id, title, author, and cover color. |
| `openId` | `string \| null` | `undefined` | Optional controlled ID of the currently open book. |
| `onOpenChange` | `(id: string \| null, book?: BookItem) => void` | `undefined` | Called when the open book changes. |
| `onRead` | `(book: BookItem) => void` | `undefined` | Called by the default Read action. |
| `actions` | `(book: BookItem, close: () => void) => ReactNode` | `undefined` | Replaces the default Read and Close actions. |
| `ariaLabel` | `string` | `Bookshelf` | Accessible label for the book list. |
| `className` | `string` | `undefined` | Additional classes for the bookshelf root. |

## Accessibility

- Books are keyboard focusable and support Arrow keys, Home, End, Enter, Space, and Escape.
- Each book exposes its open state with aria-expanded and a descriptive accessible label.
- Reduced-motion preferences disable animated transitions.

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import Bookshelf, { type BookItem } from "@/components/ui/Bookshelf";

const books: BookItem[] = [
  { id: "gatsby", title: "The Great Gatsby", author: "F. Scott Fitzgerald", color: "#1f3d36" },
];

export function Demo() {
  return <Bookshelf books={books} />;
}
```
