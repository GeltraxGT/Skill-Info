# Prototyper UI

The UI framework for the AI era. 56 accessible components that agents can read, compose, and render.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![npm](https://img.shields.io/npm/v/@prototyperco/cli)](https://www.npmjs.com/package/@prototyperco/cli)

<p align="center">
  <img src=".github/hero.png" alt="Prototyper UI — two-column hero with generative UI demo" width="800" />
</p>

---

## Features

- **Base UI primitives** -- Built on [`@base-ui/react`](https://base-ui.com), the successor to Radix from the creators of Material UI. WCAG 2.1 AA compliance, keyboard navigation, and ARIA out of the box.
- **OKLCH color system** -- Perceptually uniform design tokens using OKLCH and `color-mix()`. One set of tokens controls your entire theme, including dark mode.
- **56 components** -- Actions, forms, overlays, navigation, feedback, layout, and data display categories, all production-ready.
- **CSS-first animations** -- Smooth transitions with signature easing curves. No runtime animation library required.
- **LLM-friendly** -- Components are plain files that LLMs can read and modify. Dedicated endpoints (`/llms.txt`, `/llms-full.txt`) and an MCP server for AI-assisted workflows.
- **shadcn-compatible Bun CLI** -- Copy-paste distribution model with scripted commands and a full-screen terminal app. Components live in your project with no runtime dependency or lock-in.

## Quick Start

The Prototyper UI CLI requires [Bun](https://bun.sh) 1.1 or newer.

Initialize Prototyper UI in your project:

```bash
bunx @prototyperco/cli init
```

This scaffolds the design tokens, utility functions, and Tailwind CSS configuration. Then add components:

```bash
bunx @prototyperco/cli add button
```

After `init`, open the terminal app or jump directly into the component browser:

```bash
bunx @prototyperco/cli
bunx @prototyperco/cli browse
```

Or use the shadcn CLI directly:

```bash
npx shadcn@latest add https://prototyper-ui.com/r/button.json
```

Import and use:

```tsx
import { Button } from "@/components/ui/button";

export default function App() {
  return <Button variant="outline">Click me</Button>;
}
```

## Components

| Category     | Components                                                                                                                                                                          |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Actions      | Button, SegmentedControl, Toggle, ToggleGroup, Toolbar                                                                                                                              |
| Forms        | Autocomplete, Checkbox, CheckboxGroup, ColorPicker, Combobox, Field, Fieldset, Form, Input, InputGroup, Label, NumberField, RadioGroup, Select, Slider, Switch, TextField, Textarea |
| Overlays     | AlertDialog, CommandPalette, ContextMenu, Dialog, Drawer, Menu, Menubar, Popover, PreviewCard, Tooltip                                                                              |
| Navigation   | Breadcrumb, NavigationMenu, Tabs                                                                                                                                                    |
| Layout       | Accordion, Card, Collapsible, ResizablePanel, ScrollArea, Separator                                                                                                                 |
| Data Display | Avatar, Badge, TreeView                                                                                                                                                             |
| Feedback     | Alert, Meter, Progress, Skeleton, Spinner, Toast                                                                                                                                    |

## Documentation

- [Docs](https://prototyper-ui.com/docs) -- Full component documentation with live examples
- [Live Canvas](https://prototyper-ui.com/design) -- Interactive OKLCH theme editor and AI-to-browser design workspace
- [Gallery](https://prototyper-ui.com/gallery) -- All components at a glance

## MCP Server

Add the Prototyper UI MCP server to Claude for AI-assisted component discovery:

```bash
claude mcp add prototyper-ui -- npx -y @prototyperco/mcp@latest
```

The server provides tools for listing components, retrieving docs and source code, fetching themes, and searching documentation.

## Credits

Built on [`@base-ui/react`](https://base-ui.com) by the MUI team. Uses [Tailwind CSS v4](https://tailwindcss.com), [class-variance-authority](https://cva.style), and [Lucide](https://lucide.dev) icons.

## License

MIT -- [Protochase, Inc.](https://prototyper-ui.com)
