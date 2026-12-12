# coss ui components

**76 components** (56 UI + 20 chat) from [coss ui](https://coss.com/ui) (`github.com/cosscom/ui`, MIT), the Cal.com design system built on Base UI, pulled from `packages/ui` with upstream's example "particles" and arranged by category. Each component folder holds the exact upstream `.tsx`, an `examples/` subfolder where upstream provides demos, a README (install command, usage, dependencies) and `metadata.json`.

## Setup

coss ui is the Cal.com design system (formerly Origin UI), built on Base UI primitives instead of Radix. Like shadcn/ui it is distributed as source you copy into your project, through the shadcn CLI with the `@coss` registry namespace.

1. Start from a React 19 project with Tailwind CSS v4 (the upstream package peers on `next`, `react`/`react-dom` 19 and `tailwindcss` >= 4.1.17).

2. For a new project, initialise with the coss style preset (documented as text; the pull script never runs it). This installs all UI components, the neutral colour system, sidebar variables, base styles and the default fonts:

   ```bash
   npx shadcn@latest init @coss/style
   ```

   In an existing shadcn project, `npx shadcn@latest add @coss/ui` adds all the UI primitives at once.

3. Add components one at a time; each component README gives its exact command, e.g.:

   ```bash
   npx shadcn@latest add @coss/button
   ```

   The CLI installs the npm dependencies (commonly `@base-ui/react`, `class-variance-authority`, `clsx`, `tailwind-merge` and `lucide-react`) and any sibling `@coss` components the component imports.

4. Or skip the CLI: copy a component's `.tsx` from this folder into your project, install the dependencies its README lists, and bring over the `_shared/` files it imports (the `cn` helper, composer/chat hooks and lib files, and the theme variables in `_shared/styles/globals.css`). Upstream imports read `@coss/ui/components/<name>`, `@coss/ui/lib/<name>` and `@coss/ui/hooks/<name>`; point those at wherever the copies live. The examples in each `examples/` folder are upstream's "particles" and import from `@/registry/default/ui/<name>` in upstream form.

## Index

### Forms (23)

Buttons, inputs, selects, checkboxes, sliders and the field/form scaffolding around them.

| Component | Slug | Dependencies | Examples | What it does |
|---|---|---|---|---|
| [Autocomplete](Forms/autocomplete/) | `autocomplete` | @base-ui/react, lucide-react | 16 | An input that suggests options as you type. |
| [Button](Forms/button/) | `button` | @base-ui/react, class-variance-authority | 40 | A button or a component that looks like a button. |
| [Calendar](Forms/calendar/) | `calendar` | @daypicker/react, lucide-react | 34 | A date picker component with range and multi-select support. |
| [Checkbox](Forms/checkbox/) | `checkbox` | @base-ui/react | 5 | A control allowing the user to toggle between checked and not checked. |
| [Checkbox Group](Forms/checkbox-group/) | `checkbox-group` | @base-ui/react | 5 | Provides shared state to a series of checkboxes. |
| [Combobox](Forms/combobox/) | `combobox` | @base-ui/react, lucide-react | 20 | An input combined with a list of predefined items to select. |
| [Composer](Forms/composer/) | `composer` | @base-ui/react | 13 | A composer for chat and AI assistant interfaces, with a growing input, persistent actions, and optional mentions or slash commands. |
| [Field](Forms/field/) | `field` | @base-ui/react | 18 | A component that provides labelling and validation for form controls. |
| [Fieldset](Forms/fieldset/) | `fieldset` | @base-ui/react | 1 | A native fieldset element with a legend. |
| [Form](Forms/form/) | `form` | @base-ui/react | 2 | A form wrapper component that simplifies validation and submission. |
| [Input](Forms/input/) | `input` | @base-ui/react | 19 | A native input element. |
| [Input Group](Forms/input-group/) | `input-group` | class-variance-authority | 28 | A flexible component for grouping inputs with addons, buttons, and other elements. |
| [Label](Forms/label/) | `label` | @base-ui/react | 0 | Renders an accessible label associated with controls. |
| [Number Field](Forms/number-field/) | `number-field` | @base-ui/react, lucide-react | 11 | A numeric input element with increment and decrement buttons, and a scrub area. |
| [OTP Field](Forms/otp-field/) | `otp-field` | @base-ui/react | 9 | A segmented input for one-time passwords and verification codes. |
| [Radio Group](Forms/radio-group/) | `radio-group` | @base-ui/react | 10 | A set of checkable buttons where no more than one of the buttons can be checked at a time. |
| [Segmented Control](Forms/segmented-control/) | `segmented-control` | @base-ui/react | 3 | A visual pattern for presenting related choices, navigation destinations, filters, or content views. |
| [Select](Forms/select/) | `select` | @base-ui/react, class-variance-authority, lucide-react | 24 | A common form component for choosing a predefined value in a dropdown menu. |
| [Slider](Forms/slider/) | `slider` | @base-ui/react | 23 | An input where the user selects a value from within a given range. |
| [Switch](Forms/switch/) | `switch` | @base-ui/react | 9 | A control that indicates whether a setting is on or off. |
| [Textarea](Forms/textarea/) | `textarea` | @base-ui/react | 15 | A native textarea element. |
| [Toggle](Forms/toggle/) | `toggle` | @base-ui/react, class-variance-authority | 8 | A two-state button that can be toggled on or off. |
| [Toggle Group](Forms/toggle-group/) | `toggle-group` | @base-ui/react, class-variance-authority | 9 | Provides a shared state to a series of toggle buttons. |

### Navigation (6)

Breadcrumbs, menus, pagination, sidebars, tabs and command palettes.

| Component | Slug | Dependencies | Examples | What it does |
|---|---|---|---|---|
| [Breadcrumb](Navigation/breadcrumb/) | `breadcrumb` | @base-ui/react, lucide-react | 7 | Displays the path to the current resource using a hierarchy of links. |
| [Command](Navigation/command/) | `command` | @base-ui/react, lucide-react | 2 | A command palette component built with Dialog and Autocomplete for searching and executing commands. |
| [Pagination](Navigation/pagination/) | `pagination` | @base-ui/react, lucide-react | 3 | A pagination with page navigation, next and previous links. |
| [Sidebar](Navigation/sidebar/) | `sidebar` | @base-ui/react, class-variance-authority, lucide-react | 0 | A composable, collapsible app sidebar with provider, header, content groups, menus and a mobile sheet variant. |
| [Tabs](Navigation/tabs/) | `tabs` | @base-ui/react | 15 | A component for toggling between related panels on the same page. |
| [Toolbar](Navigation/toolbar/) | `toolbar` | @base-ui/react | 1 | A container for grouping a set of buttons and controls. |

### Overlays (9)

Dialogs, drawers, sheets, popovers, menus and tooltips that float above the page.

| Component | Slug | Dependencies | Examples | What it does |
|---|---|---|---|---|
| [Alert Dialog](Overlays/alert-dialog/) | `alert-dialog` | @base-ui/react | 2 | A dialog that requires user response to proceed. |
| [Context Menu](Overlays/context-menu/) | `context-menu` | @base-ui/react, lucide-react | 8 | A menu that appears at the pointer on right click or long press. |
| [Dialog](Overlays/dialog/) | `dialog` | @base-ui/react, lucide-react | 6 | A popup that opens on top of the entire page. |
| [Drawer](Overlays/drawer/) | `drawer` | @base-ui/react, lucide-react | 15 | A panel that slides in from the edge of the screen with swipe gestures, snap points, and nested drawer support. |
| [Menu](Overlays/menu/) | `menu` | @base-ui/react, lucide-react | 9 | A list of actions in a dropdown, enhanced with keyboard navigation. |
| [Popover](Overlays/popover/) | `popover` | @base-ui/react | 4 | An accessible popup anchored to a button. |
| [Preview Card](Overlays/preview-card/) | `preview-card` | @base-ui/react | 1 | A popup that appears when a link is hovered, showing a preview for sighted users. |
| [Sheet](Overlays/sheet/) | `sheet` | @base-ui/react, lucide-react | 3 | A flyout that opens from the side of the screen, based on the dialog component. |
| [Tooltip](Overlays/tooltip/) | `tooltip` | @base-ui/react | 4 | A popup that appears when an element is hovered or focused, showing a hint for sighted users. |

### Data Display (9)

Cards, tables, avatars, badges and other ways to present content.

| Component | Slug | Dependencies | Examples | What it does |
|---|---|---|---|---|
| [Avatar](Data Display/avatar/) | `avatar` | @base-ui/react | 21 | An image element with a fallback for representing the user. |
| [Badge](Data Display/badge/) | `badge` | @base-ui/react, class-variance-authority | 20 | A badge or a component that looks like a badge. |
| [Card](Data Display/card/) | `card` | @base-ui/react | 11 | A content container for grouping related information. |
| [Empty](Data Display/empty/) | `empty` | class-variance-authority | 1 | A container for displaying empty state information. |
| [Frame](Data Display/frame/) | `frame` | - | 4 | A framed container for grouping related information. |
| [Group](Data Display/group/) | `group` | @base-ui/react, class-variance-authority | 22 | A component for visually grouping a series of controls. |
| [Kbd](Data Display/kbd/) | `kbd` | - | 1 | A component for displaying keyboard keys and shortcuts. |
| [Meter](Data Display/meter/) | `meter` | @base-ui/react | 4 | A graphical display of a numeric value within a range. |
| [Table](Data Display/table/) | `table` | @base-ui/react | 8 | A simple table component for displaying tabular data. |

### Feedback (5)

Alerts, progress, skeletons, spinners and toasts that report state back.

| Component | Slug | Dependencies | Examples | What it does |
|---|---|---|---|---|
| [Alert](Feedback/alert/) | `alert` | class-variance-authority | 7 | A callout for displaying important information. |
| [Progress](Feedback/progress/) | `progress` | @base-ui/react | 3 | Displays the status of a task that takes a long time. |
| [Skeleton](Feedback/skeleton/) | `skeleton` | - | 2 | A loading state skeleton for your components. |
| [Spinner](Feedback/spinner/) | `spinner` | lucide-react | 1 | An indicator that can be used to show a loading state. |
| [Toast](Feedback/toast/) | `toast` | @base-ui/react, lucide-react | 13 | A temporary notification that appears on screen to inform users. |

### Layout (4)

Accordions, collapsibles, scroll areas, separators and resizable panes.

| Component | Slug | Dependencies | Examples | What it does |
|---|---|---|---|---|
| [Accordion](Layout/accordion/) | `accordion` | @base-ui/react, lucide-react | 4 | A set of collapsible panels with headings and content. |
| [Collapsible](Layout/collapsible/) | `collapsible` | @base-ui/react | 1 | A collapsible panel controlled by a button trigger. |
| [Scroll Area](Layout/scroll-area/) | `scroll-area` | @base-ui/react | 5 | A native scroll container with custom scrollbars. |
| [Separator](Layout/separator/) | `separator` | @base-ui/react | 1 | A separator element accessible to screen readers. |

### Chat (20)

Conversation, message, reaction and typing-indicator pieces for a chat surface.

| Component | Slug | Dependencies | Examples | What it does |
|---|---|---|---|---|
| [Chat Bubble](Chat/chat-bubble/) | `chat-bubble` | @base-ui/react | 0 | Chat Bubble — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation. |
| [Chat Collapsible Message](Chat/chat-collapsible-message/) | `chat-collapsible-message` | lucide-react | 0 | Chat Collapsible Message — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation. |
| [Chat Conversation](Chat/chat-conversation/) | `chat-conversation` | - | 0 | Chat Conversation — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation. |
| [Chat Date Pill](Chat/chat-date-pill/) | `chat-date-pill` | - | 0 | Chat Date Pill — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation. |
| [Chat Delivery Indicator](Chat/chat-delivery-indicator/) | `chat-delivery-indicator` | lucide-react | 0 | Chat Delivery Indicator — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation. |
| [Chat Jump To Latest Button](Chat/chat-jump-to-latest-button/) | `chat-jump-to-latest-button` | lucide-react | 0 | Chat Jump To Latest Button — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation. |
| [Chat Members](Chat/chat-members/) | `chat-members` | - | 0 | Chat Members — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation. |
| [Chat Message](Chat/chat-message/) | `chat-message` | - | 0 | Chat Message — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation. |
| [Chat Message Actions](Chat/chat-message-actions/) | `chat-message-actions` | lucide-react | 0 | Chat Message Actions — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation. |
| [Chat Message Bubble](Chat/chat-message-bubble/) | `chat-message-bubble` | motion | 0 | Chat Message Bubble — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation. |
| [Chat Message Info](Chat/chat-message-info/) | `chat-message-info` | - | 0 | Chat Message Info — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation. |
| [Chat Message Layout](Chat/chat-message-layout/) | `chat-message-layout` | @base-ui/react | 0 | Chat Message Layout — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation. |
| [Chat Message Text](Chat/chat-message-text/) | `chat-message-text` | - | 0 | Chat Message Text — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation. |
| [Chat Reaction Chip](Chat/chat-reaction-chip/) | `chat-reaction-chip` | motion | 0 | Chat Reaction Chip — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation. |
| [Chat Reaction Picker](Chat/chat-reaction-picker/) | `chat-reaction-picker` | lucide-react | 0 | Chat Reaction Picker — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation. |
| [Chat Reply Preview](Chat/chat-reply-preview/) | `chat-reply-preview` | lucide-react, motion | 0 | Chat Reply Preview — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation. |
| [Chat Reply Reference](Chat/chat-reply-reference/) | `chat-reply-reference` | lucide-react | 0 | Chat Reply Reference — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation. |
| [Chat States](Chat/chat-states/) | `chat-states` | - | 0 | Chat States — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation. |
| [Chat Typing Indicator](Chat/chat-typing-indicator/) | `chat-typing-indicator` | motion | 0 | Chat Typing Indicator — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation. |
| [Chat Unread Divider](Chat/chat-unread-divider/) | `chat-unread-divider` | - | 0 | Chat Unread Divider — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation. |

## Shared files

Support files the components import, kept once in `_shared/` instead of duplicated per component:

- [`_shared/chat-demo/chat-demo-composer.tsx`](_shared/chat-demo/chat-demo-composer.tsx) — from `apps/ui/registry/default/chat-demo/chat-demo-composer.tsx`
- [`_shared/chat-demo/chat-demo-emoji.ts`](_shared/chat-demo/chat-demo-emoji.ts) — from `apps/ui/registry/default/chat-demo/chat-demo-emoji.ts`
- [`_shared/chat-demo/chat-demo-message-info.tsx`](_shared/chat-demo/chat-demo-message-info.tsx) — from `apps/ui/registry/default/chat-demo/chat-demo-message-info.tsx`
- [`_shared/chat-demo/chat-demo-message.tsx`](_shared/chat-demo/chat-demo-message.tsx) — from `apps/ui/registry/default/chat-demo/chat-demo-message.tsx`
- [`_shared/chat-demo/chat-demo-receipts.ts`](_shared/chat-demo/chat-demo-receipts.ts) — from `apps/ui/registry/default/chat-demo/chat-demo-receipts.ts`
- [`_shared/chat-demo/chat-demo-reply-focus.tsx`](_shared/chat-demo/chat-demo-reply-focus.tsx) — from `apps/ui/registry/default/chat-demo/chat-demo-reply-focus.tsx`
- [`_shared/chat-demo/chat-demo-scenarios.tsx`](_shared/chat-demo/chat-demo-scenarios.tsx) — from `apps/ui/registry/default/chat-demo/chat-demo-scenarios.tsx`
- [`_shared/chat-demo/chat-demo-state.ts`](_shared/chat-demo/chat-demo-state.ts) — from `apps/ui/registry/default/chat-demo/chat-demo-state.ts`
- [`_shared/chat-demo/chat-demo.tsx`](_shared/chat-demo/chat-demo.tsx) — from `apps/ui/registry/default/chat-demo/chat-demo.tsx`
- [`_shared/chat/hooks/use-chat-popup-dismissal.ts`](_shared/chat/hooks/use-chat-popup-dismissal.ts) — from `packages/ui/src/chat/hooks/use-chat-popup-dismissal.ts`
- [`_shared/chat/hooks/use-chat-scroll.ts`](_shared/chat/hooks/use-chat-scroll.ts) — from `packages/ui/src/chat/hooks/use-chat-scroll.ts`
- [`_shared/chat/lib/split-chat-message-preview.ts`](_shared/chat/lib/split-chat-message-preview.ts) — from `packages/ui/src/chat/lib/split-chat-message-preview.ts`
- [`_shared/hooks/use-composer-editor.ts`](_shared/hooks/use-composer-editor.ts) — from `packages/ui/src/hooks/use-composer-editor.ts`
- [`_shared/hooks/use-copy-to-clipboard.ts`](_shared/hooks/use-copy-to-clipboard.ts) — from `packages/ui/src/hooks/use-copy-to-clipboard.ts`
- [`_shared/hooks/use-media-query.ts`](_shared/hooks/use-media-query.ts) — from `packages/ui/src/hooks/use-media-query.ts`
- [`_shared/lib/composer-clipboard.ts`](_shared/lib/composer-clipboard.ts) — from `packages/ui/src/lib/composer-clipboard.ts`
- [`_shared/lib/composer-document.ts`](_shared/lib/composer-document.ts) — from `packages/ui/src/lib/composer-document.ts`
- [`_shared/lib/composer-editor.ts`](_shared/lib/composer-editor.ts) — from `packages/ui/src/lib/composer-editor.ts`
- [`_shared/lib/composer-query.ts`](_shared/lib/composer-query.ts) — from `packages/ui/src/lib/composer-query.ts`
- [`_shared/lib/utils.ts`](_shared/lib/utils.ts) — from `packages/ui/src/lib/utils.ts`
- [`_shared/styles/globals.css`](_shared/styles/globals.css) — from `packages/ui/src/styles/globals.css`

## Refresh

```bash
python3 scripts/pull-shadcn-coss.py
```

Pulled 2026-12-12 from https://github.com/cosscom/ui at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`: 76 components, 531 upstream examples. Source files are exact upstream copies, fetched as data; nothing from the repo was executed.

## License

MIT. See [LICENSE-coss-ui.md](LICENSE-coss-ui.md).
