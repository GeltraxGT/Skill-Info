# shadcn/ui components

**61 UI components** from [shadcn/ui](https://ui.shadcn.com) (`github.com/shadcn-ui/ui`, MIT), pulled from the canonical `apps/v4/registry/new-york-v4` registry with their upstream examples, and arranged by category. Each component folder holds the exact upstream `.tsx`, an `examples/` subfolder where upstream provides demos, a README (install command, usage, dependencies) and `metadata.json`.

## Setup

shadcn/ui is not a component library you install as a package: the CLI copies component source into your project, and you own the code. The files here are that same source, vendored for reference and offline copying.

1. Start from a React project with Tailwind CSS (Next.js, Vite, Remix, Astro and others are supported).

2. Initialise shadcn in the project (documented as text; the pull script never runs it):

   ```bash
   npx shadcn@latest init
   ```

   `init` asks about style, base colour and CSS variables, then writes `components.json`, the theme variables in your global CSS, and the `cn` utility. Pick the Radix base to match the components vendored here (upstream also ships Base UI and React Aria variants of the same components; those are not vendored).

3. Add components one at a time; each component README gives its exact command, e.g.:

   ```bash
   npx shadcn@latest add button
   ```

   The CLI installs the npm dependencies (commonly `radix-ui`, `class-variance-authority`, `lucide-react` and `cn`) and any sibling registry components the component imports.

4. Or skip the CLI: copy a component's `.tsx` from this folder into your project's `components/ui/`, install the dependencies its README lists, and wire up the `cn` helper from `_shared/lib/utils.ts` plus the theme CSS variables from step 2. Components import siblings as `@/registry/new-york-v4/ui/<name>` in upstream form; point those at wherever the copies live (the CLI rewrites them to `@/components/ui/<name>`).

## Index

### Forms (19)

Buttons, inputs, selects, checkboxes, sliders and the field/form scaffolding around them.

| Component | Slug | Dependencies | Examples | What it does |
|---|---|---|---|---|
| [Button](Forms/button/) | `button` | class-variance-authority, cn, radix-ui | 13 | Displays a button or a component that looks like a button. |
| [Button Group](Forms/button-group/) | `button-group` | class-variance-authority, cn, radix-ui | 11 | A container that groups related buttons together with consistent styling. |
| [Calendar](Forms/calendar/) | `calendar` | cn, lucide-react, react-day-picker | 5 | A calendar component that allows users to select a date or a range of dates. |
| [Checkbox](Forms/checkbox/) | `checkbox` | cn, lucide-react, radix-ui | 3 | A control that allows the user to toggle between checked and not checked. |
| [Combobox](Forms/combobox/) | `combobox` | @base-ui/react, cn, lucide-react | 4 | Autocomplete input with a list of suggestions. |
| [Field](Forms/field/) | `field` | class-variance-authority, cn | 12 | Combine labels, controls, and help text to compose accessible form fields and grouped inputs. |
| [Form](Forms/form/) | `form` | cn, radix-ui, react-hook-form | 30 | Form scaffolding built on react-hook-form: Form, FormField, FormItem, FormLabel, FormControl, FormDescription and FormMessage wiring validation state and accessibility attributes together. |
| [Input](Forms/input/) | `input` | cn | 6 | A text input component for forms and user data entry with built-in styling and accessibility features. |
| [Input Group](Forms/input-group/) | `input-group` | class-variance-authority, cn | 11 | Add addons, buttons, and helper content to inputs. |
| [Input OTP](Forms/input-otp/) | `input-otp` | cn, input-otp, lucide-react | 4 | Accessible one-time password component with copy-paste functionality. |
| [Label](Forms/label/) | `label` | cn, radix-ui | 1 | Renders an accessible label associated with controls. |
| [Native Select](Forms/native-select/) | `native-select` | cn, lucide-react | 4 | A styled native HTML select element with consistent design system integration. |
| [Radio Group](Forms/radio-group/) | `radio-group` | cn, lucide-react, radix-ui | 1 | A set of checkable buttons—known as radio buttons—where no more than one of the buttons can be checked at a time. |
| [Select](Forms/select/) | `select` | cn, lucide-react, radix-ui | 2 | Displays a list of options for the user to pick from—triggered by a button. |
| [Slider](Forms/slider/) | `slider` | cn, radix-ui | 1 | An input where the user selects a value from within a given range. |
| [Switch](Forms/switch/) | `switch` | cn, radix-ui | 1 | A control that allows the user to toggle between checked and not checked. |
| [Textarea](Forms/textarea/) | `textarea` | cn | 5 | Displays a form textarea or a component that looks like a textarea. |
| [Toggle](Forms/toggle/) | `toggle` | class-variance-authority, cn, radix-ui | 6 | A two-state button that can be either on or off. |
| [Toggle Group](Forms/toggle-group/) | `toggle-group` | class-variance-authority, cn, radix-ui | 7 | A set of two-state buttons that can be toggled on or off. |

### Navigation (7)

Breadcrumbs, menus, pagination, sidebars, tabs and command palettes.

| Component | Slug | Dependencies | Examples | What it does |
|---|---|---|---|---|
| [Breadcrumb](Navigation/breadcrumb/) | `breadcrumb` | cn, lucide-react, radix-ui | 6 | Displays the path to the current resource using a hierarchy of links. |
| [Command](Navigation/command/) | `command` | cmdk, cn, lucide-react | 2 | Command menu for search and quick actions. |
| [Menubar](Navigation/menubar/) | `menubar` | cn, lucide-react, radix-ui | 1 | A visually persistent menu common in desktop applications that provides quick access to a consistent set of commands. |
| [Navigation Menu](Navigation/navigation-menu/) | `navigation-menu` | class-variance-authority, cn, lucide-react, radix-ui | 1 | A collection of links for navigating websites. |
| [Pagination](Navigation/pagination/) | `pagination` | cn, lucide-react | 1 | Pagination with page navigation, next and previous links. |
| [Sidebar](Navigation/sidebar/) | `sidebar` | class-variance-authority, cn, lucide-react, radix-ui | 13 | A composable, themeable and customizable sidebar component. |
| [Tabs](Navigation/tabs/) | `tabs` | class-variance-authority, cn, radix-ui | 1 | A set of layered sections of content—known as tab panels—that are displayed one at a time. |

### Overlays (9)

Dialogs, drawers, sheets, popovers, menus and tooltips that float above the page.

| Component | Slug | Dependencies | Examples | What it does |
|---|---|---|---|---|
| [Alert Dialog](Overlays/alert-dialog/) | `alert-dialog` | cn, radix-ui | 1 | A modal dialog that interrupts the user with important content and expects a response. |
| [Context Menu](Overlays/context-menu/) | `context-menu` | cn, lucide-react, radix-ui | 1 | Displays a menu of actions triggered by a right click. |
| [Dialog](Overlays/dialog/) | `dialog` | cn, lucide-react, radix-ui | 2 | A window overlaid on either the primary window or another dialog window, rendering the content underneath inert. |
| [Drawer](Overlays/drawer/) | `drawer` | cn, vaul | 2 | A drawer component for React. |
| [Dropdown Menu](Overlays/dropdown-menu/) | `dropdown-menu` | cn, lucide-react, radix-ui | 4 | Displays a menu to the user — such as a set of actions or functions — triggered by a button. |
| [Hover Card](Overlays/hover-card/) | `hover-card` | cn, radix-ui | 1 | For sighted users to preview content available behind a link. |
| [Popover](Overlays/popover/) | `popover` | cn, radix-ui | 1 | Displays rich content in a portal, triggered by a button. |
| [Sheet](Overlays/sheet/) | `sheet` | cn, lucide-react, radix-ui | 2 | Extends the Dialog component to display content that complements the main content of the screen. |
| [Tooltip](Overlays/tooltip/) | `tooltip` | cn, radix-ui | 1 | A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it. |

### Data Display (10)

Cards, tables, avatars, badges and other ways to present content.

| Component | Slug | Dependencies | Examples | What it does |
|---|---|---|---|---|
| [Aspect Ratio](Data Display/aspect-ratio/) | `aspect-ratio` | radix-ui | 1 | Displays content within a desired ratio. |
| [Avatar](Data Display/avatar/) | `avatar` | cn, radix-ui | 1 | An image element with a fallback for representing the user. |
| [Badge](Data Display/badge/) | `badge` | class-variance-authority, cn, radix-ui | 4 | Displays a badge or a component that looks like a badge. |
| [Card](Data Display/card/) | `card` | cn | 2 | Displays a card with header, content, and footer. |
| [Carousel](Data Display/carousel/) | `carousel` | cn, embla-carousel-react, lucide-react | 6 | A carousel with motion and swipe built using Embla. |
| [Chart](Data Display/chart/) | `chart` | cn, recharts | 6 | Beautiful charts. Built using Recharts. Copy and paste into your apps. |
| [Empty](Data Display/empty/) | `empty` | class-variance-authority, cn | 7 | Use the Empty component to display an empty state. |
| [Item](Data Display/item/) | `item` | class-variance-authority, cn, radix-ui | 10 | A versatile component for displaying content with media, title, description, and actions. |
| [Kbd](Data Display/kbd/) | `kbd` | cn | 5 | Used to display textual user input from keyboard. |
| [Table](Data Display/table/) | `table` | cn | 2 | A responsive table component. |

### Feedback (5)

Alerts, progress, skeletons, spinners and toasts that report state back.

| Component | Slug | Dependencies | Examples | What it does |
|---|---|---|---|---|
| [Alert](Feedback/alert/) | `alert` | class-variance-authority, cn | 2 | Displays a callout for user attention. |
| [Progress](Feedback/progress/) | `progress` | cn, radix-ui | 1 | Displays an indicator showing the completion progress of a task, typically displayed as a progress bar. |
| [Skeleton](Feedback/skeleton/) | `skeleton` | cn | 2 | Use to show a placeholder while content is loading. |
| [Sonner](Feedback/sonner/) | `sonner` | lucide-react, next-themes, sonner | 2 | An opinionated toast component for React. |
| [Spinner](Feedback/spinner/) | `spinner` | cn, lucide-react | 10 | An indicator that can be used to show a loading state. |

### Layout (6)

Accordions, collapsibles, scroll areas, separators and resizable panes.

| Component | Slug | Dependencies | Examples | What it does |
|---|---|---|---|---|
| [Accordion](Layout/accordion/) | `accordion` | cn, lucide-react, radix-ui | 1 | A vertically stacked set of interactive headings that each reveal a section of content. |
| [Collapsible](Layout/collapsible/) | `collapsible` | radix-ui | 1 | An interactive component which expands/collapses a panel. |
| [Direction](Layout/direction/) | `direction` | radix-ui | 0 | A provider component that sets the text direction for your application. |
| [Resizable](Layout/resizable/) | `resizable` | cn, lucide-react, react-resizable-panels | 4 | Accessible resizable panel groups and layouts with keyboard support. |
| [Scroll Area](Layout/scroll-area/) | `scroll-area` | cn, radix-ui | 2 | Augments native scroll functionality for custom, cross-browser styling. |
| [Separator](Layout/separator/) | `separator` | cn, radix-ui | 1 | Visually or semantically separates content. |

### Messaging (5)

Chat bubbles, messages, attachments and the scroller that holds a conversation.

| Component | Slug | Dependencies | Examples | What it does |
|---|---|---|---|---|
| [Attachment](Messaging/attachment/) | `attachment` | class-variance-authority, cn, radix-ui | 0 | Displays a file or image attachment with media, metadata, upload state, and actions. |
| [Bubble](Messaging/bubble/) | `bubble` | class-variance-authority, cn, radix-ui | 0 | Displays conversational content in a message bubble. Supports variants, alignment, grouping, reactions, and collapsible content. |
| [Marker](Messaging/marker/) | `marker` | class-variance-authority, cn, radix-ui | 0 | Displays an inline status, system note, bordered row, or labeled separator in a conversation. |
| [Message](Messaging/message/) | `message` | cn | 0 | Displays a message in a conversation, with optional avatar, header, footer, and alignment. |
| [Message Scroller](Messaging/message-scroller/) | `message-scroller` | @shadcn/react, cn, lucide-react | 0 | A chat scroll container that anchors turns, opens saved transcripts, follows streamed responses, loads history without jumping, and jumps to any message. |

## Shared files

Support files the components import, kept once in `_shared/` instead of duplicated per component:

- [`_shared/hooks/use-mobile.ts`](_shared/hooks/use-mobile.ts) — from `apps/v4/registry/new-york-v4/hooks/use-mobile.ts`
- [`_shared/lib/utils.ts`](_shared/lib/utils.ts) — from `apps/v4/registry/new-york-v4/lib/utils.ts`

## Refresh

```bash
python3 scripts/pull-shadcn-coss.py
```

Pulled 2026-12-12 from https://github.com/shadcn-ui/ui at commit `c666d3cf934de461faf5ebfb24717cf06ab3bbd5`: 61 components, 237 upstream examples. Source files are exact upstream copies, fetched as data; nothing from the repo was executed.

## License

MIT. See [LICENSE-shadcn-ui.md](LICENSE-shadcn-ui.md).
