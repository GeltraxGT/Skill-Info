# Canonical Component Page Template

This document defines the standard 10-section template that every component MDX page in `apps/docs/content/docs/components/` must follow. It is the single source of truth for agents rewriting component documentation during Task 4.4.

---

## Table of Contents

1. [Template Overview](#template-overview)
2. [Section-by-Section Specification](#section-by-section-specification)
3. [Complete Example: Button (Simple Component)](#complete-example-button-simple-component)
4. [Complete Example: Dialog (Compound Component)](#complete-example-dialog-compound-component)
5. [Anatomy Reference (All 19 Components)](#anatomy-reference-all-19-components)
6. [Formatting Conventions](#formatting-conventions)

---

## Template Overview

Every component MDX page follows this exact section order. Sections marked "conditional" may be omitted when not applicable.

```
Section  Name                 Required?      Notes
------   ----                 ---------      -----
 1       Frontmatter          Always         YAML block with title, description, links
 2       Primary Demo         Always         Single <ComponentPreview> for the default demo
 3       Installation         Always         CLI command + manual file list
 4       Usage                Always         Import + minimal JSX snippet
 5       Anatomy              Conditional    Compound components only
 6       Examples             Always         All remaining <ComponentPreview> demos
 7       Styling              Always         data-slot table, CSS utilities, customization
 8       API Reference        Always         Props tables for every exported component
 9       Accessibility        Always         Keyboard table, ARIA, screen reader notes
10       Related Components   Always         <RelatedComponents> at bottom
```

---

## Section-by-Section Specification

### Section 1: Frontmatter

The YAML frontmatter block at the top of every MDX file.

```yaml
---
title: ComponentName
description: One-line description of what this component does.
links:
  source: registry/ui/component-name.tsx
  baseui: https://base-ui.com/react/components/component-name
---
```

**Rules:**

- `title`: PascalCase component name exactly as it appears in the sidebar (e.g., `Button`, `Radio Group`, `NumberField`).
- `description`: Taken from `registry.ts` description field. One sentence, no period at the end.
- `links.source`: Relative path from the registry root to the component source file. Always `registry/ui/{component-name}.tsx`.
- `links.baseui`: URL to the corresponding Base UI documentation page. Use the Base UI component name in the URL slug (e.g., `button`, `dialog`, `checkbox`, `select`).

---

### Section 2: Primary Demo

A single `<ComponentPreview>` showing the component in its default state.

```mdx
<ComponentPreview name="{component}-demo" />
```

**Rules:**

- Always immediately after frontmatter (no heading above it).
- The demo name follows the pattern `{component}-demo` (e.g., `button-demo`, `dialog-demo`).
- No heading, no descriptive text above or below. The demo speaks for itself.

---

### Section 3: Installation

How to install the component via CLI and what files are involved.

````mdx
## Installation

```bash
npx shadcn@latest add https://prototyper-ui.com/r/{component}.json
```
````

This will add the following files to your project:

- `components/ui/{component}.tsx`

````

**Rules:**
- The CLI command always uses `npx shadcn@latest add https://prototyper-ui.com/r/{component}.json`.
- The component name in the URL must match the `name` field in `registry.ts` (e.g., `button`, `radio-group`, `numberfield`).
- List all files that get installed. For most components this is a single file. Check `registry.ts` for the `files` array.
- If the component has `registryDependencies` in `registry.ts` (other than `utils`), mention them:
  ```mdx
  > **Note:** This component depends on [Field](/docs/components/field). It will be installed automatically.
````

---

### Section 4: Usage

A minimal, copy-pasteable code snippet showing the most basic usage.

````mdx
## Usage

```tsx
import { ComponentName } from "@/components/ui/component-name";

<ComponentName>Content</ComponentName>;
```
````

````

**Rules:**
- Import path is always `@/components/ui/{component-name}` (the target path after installation, NOT the registry path).
- For compound components, import all sub-components that are needed for the minimal example.
- Show the absolute minimum JSX to render a working component. No extra props, no styling, no state management unless required.
- The snippet must be valid JSX that compiles as-is (not inside a function body, just the JSX).

---

### Section 5: Anatomy (Conditional)

**Include this section only for compound components** (components with multiple exported sub-components). Skip entirely for simple components like Button and Toggle.

```mdx
## Anatomy

```tsx
<ComponentRoot>
  <ComponentTrigger />
  <ComponentContent>
    <ComponentItem />
  </ComponentContent>
</ComponentRoot>
````

| Sub-component      | `data-slot`         | Purpose                    | Required |
| ------------------ | ------------------- | -------------------------- | -------- |
| `ComponentRoot`    | `component`         | Context provider and root  | Yes      |
| `ComponentTrigger` | `component-trigger` | Activates the component    | Yes      |
| `ComponentContent` | `component-content` | Container for items        | Yes      |
| `ComponentItem`    | `component-item`    | Individual selectable item | Yes      |

````

**Rules:**
- The JSX tree shows the nesting structure. Use only component names (no props, no content text).
- The table must include every exported sub-component, its `data-slot` value, a one-line purpose, and whether it is required or optional.
- Look up `data-slot` values from the component source in `apps/docs/registry/ui/{component}.tsx`.
- Required means the component will not render or function correctly without it.

---

### Section 6: Examples

All remaining demo previews, grouped under `### ` subheadings.

```mdx
## Examples

### Variant Name
<ComponentPreview name="{component}-{variant}" />

### Another Variant
<ComponentPreview name="{component}-{variant}" />
````

**Rules:**

- Each example gets a `### ` (h3) heading with a descriptive name.
- The heading name should be human-readable: "Destructive", "With Icon", "Disabled", "Validation", etc.
- Order examples logically: variants first, then sizes, then states (disabled, loading, readonly), then compositions.
- Do NOT add descriptive paragraphs between the heading and the `<ComponentPreview>` unless the example needs an explanation that is not obvious from the demo itself.
- Only include demos that exist in `apps/docs/registry/example/{component}/`. Do not reference non-existent demos.

---

### Section 7: Styling

How to customize the component's appearance using `data-slot` attributes and Tailwind classes.

````mdx
## Styling

### Data Slots

Use `data-slot` attributes to target specific parts of the component:

| Slot name           | Element           |
| ------------------- | ----------------- |
| `component`         | Root wrapper      |
| `component-trigger` | Trigger element   |
| `component-content` | Content container |

### Customization Examples

```css
/* Make all buttons rounded-full */
[data-slot="button"] {
  @apply rounded-full;
}
```
````

```tsx
{
  /* Override styles via className */
}
<Button className="rounded-full px-8">Pill Button</Button>;
```

````

**Rules:**
- List every `data-slot` value from the component source file.
- The "Element" column should be a short, plain-English description of what that DOM element is.
- Include 1-2 practical customization examples showing both CSS (`[data-slot="..."]` selectors) and inline `className` overrides.
- If the component uses CSS custom properties or tokens that can be overridden, mention them.

---

### Section 8: API Reference

Manual markdown props tables for every exported function component.

```mdx
## API Reference

### ComponentName

The root component wrapping all content.

| Prop        | Type                                       | Default     | Description                          |
| ----------- | ------------------------------------------ | ----------- | ------------------------------------ |
| `variant`   | `"default" \| "destructive" \| "outline"`  | `"default"` | Visual style variant                 |
| `size`      | `"default" \| "sm" \| "lg" \| "icon"`     | `"default"` | Size of the component                |
| `className` | `string`                                   | -           | Additional CSS classes               |
| `children`  | `React.ReactNode`                          | -           | Content to render inside             |
| `...props`  | `ButtonPrimitive.Props`                    | -           | All Base UI Button props are passed  |
````

**Rules:**

- One subsection (`### SubComponentName`) per exported component/function.
- Include a one-line description below each subsection heading explaining the component's role.
- Columns are always: Prop, Type, Default, Description. Use this exact order.
- Only document props that are explicitly defined in the component source. Do not invent props.
- For spread props (`...props`), add a single row indicating which Base UI primitive's props are passed through.
- Use `\|` to escape pipe characters inside type unions.
- Default column shows the default value or `-` if none.
- For `VariantProps` from CVA, list each variant key as its own prop with the union of valid values.
- Read the actual TypeScript types from the source file in `apps/docs/registry/ui/`.

---

### Section 9: Accessibility

Keyboard interactions, ARIA attributes, and screen reader considerations.

```mdx
## Accessibility

### Keyboard Interactions

| Key     | Action                          |
| ------- | ------------------------------- |
| `Space` | Activates the button            |
| `Enter` | Activates the button            |
| `Tab`   | Moves focus to the next element |

### ARIA Attributes

- The component renders as a `<button>` element by default.
- `aria-disabled` is set when the button is pending.
- Screen readers announce the button label from its text content.
```

**Rules:**

- The keyboard table should list all keyboard interactions that the component supports. These come from the Base UI primitive's built-in behavior.
- Only include keyboard interactions that are actually implemented. Check Base UI docs if unsure.
- ARIA attributes section should list notable `aria-*` attributes and `role` values, especially any set automatically by Base UI.
- Mention screen reader behavior when relevant (e.g., "announces as a checkbox with checked/unchecked state").
- For compound components with multiple interactive parts (e.g., Dialog, Menu), document keyboard interactions for each interactive sub-component.

---

### Section 10: Related Components

The `<RelatedComponents>` block at the bottom of every page.

```mdx
## Related

<RelatedComponents name="{component}" />
```

**Rules:**

- Always the last section on the page.
- The `name` prop must match the component's `name` in `registry.ts`.
- This component auto-discovers related components from `registryDependencies` and reverse lookups.

---

## Complete Example: Button (Simple Component)

This is the reference implementation for a simple (non-compound) component page. Button has no Anatomy section.

````mdx
---
title: Button
description: A button with gradient variants built on Base UI
links:
  source: registry/ui/button.tsx
  baseui: https://base-ui.com/react/components/button
---

<ComponentPreview name="button-demo" />

## Installation

```bash
npx shadcn@latest add https://prototyper-ui.com/r/button.json
```
````

This will add the following files to your project:

- `components/ui/button.tsx`

## Usage

```tsx
import { Button } from "@/components/ui/button";

<Button>Click me</Button>;
```

## Examples

### Destructive

<ComponentPreview name="button-destructive" />

### Outline

<ComponentPreview name="button-outline" />

### Secondary

<ComponentPreview name="button-secondary" />

### Ghost

<ComponentPreview name="button-ghost" />

### Link

<ComponentPreview name="button-link" />

### Icon

<ComponentPreview name="button-icon" />

### With Icon

<ComponentPreview name="button-with-icon" />

### Loading

<ComponentPreview name="button-loading" />

## Styling

### Data Slots

Use `data-slot` attributes to target the button in CSS:

| Slot name | Element             |
| --------- | ------------------- |
| `button`  | The `<button>` root |

### Customization Examples

```css
/* Make all buttons pill-shaped */
[data-slot="button"] {
  @apply rounded-full;
}
```

```tsx
{
  /* Use className for one-off overrides */
}
<Button className="rounded-full px-8">Pill Button</Button>;
```

## API Reference

### Button

A clickable button element with gradient variants.

| Prop        | Type                                                                                 | Default     | Description                                  |
| ----------- | ------------------------------------------------------------------------------------ | ----------- | -------------------------------------------- |
| `variant`   | `"default" \| "destructive" \| "outline" \| "secondary" \| "ghost" \| "link"`        | `"default"` | Visual style variant                         |
| `size`      | `"default" \| "xs" \| "sm" \| "lg" \| "icon" \| "icon-xs" \| "icon-sm" \| "icon-lg"` | `"default"` | Size of the button                           |
| `isPending` | `boolean`                                                                            | -           | Shows pending state and sets `aria-disabled` |
| `className` | `string`                                                                             | -           | Additional CSS classes                       |
| `children`  | `React.ReactNode`                                                                    | -           | Button content                               |
| `...props`  | `ButtonPrimitive.Props`                                                              | -           | All Base UI Button props are forwarded       |

### buttonVariants

A `cva` helper exported for use outside of the `<Button>` component (e.g., applying button styles to links).

```tsx
import { buttonVariants } from "@/components/ui/button";

<a className={buttonVariants({ variant: "outline" })}>Link styled as button</a>;
```

## Accessibility

### Keyboard Interactions

| Key     | Action                                |
| ------- | ------------------------------------- |
| `Space` | Activates the button                  |
| `Enter` | Activates the button                  |
| `Tab`   | Moves focus to / away from the button |

### ARIA Attributes

- Renders as a native `<button>` element by default via Base UI.
- `aria-disabled="true"` is set when `isPending` is `true`.
- `data-pending` attribute is set during the pending state for styling.

## Related

<RelatedComponents name="button" />
```

---

## Complete Example: Dialog (Compound Component)

This is the reference implementation for a compound component page. Dialog includes the Anatomy section.

````mdx
---
title: Dialog
description: A modal dialog with sheet variant built on Base UI
links:
  source: registry/ui/dialog.tsx
  baseui: https://base-ui.com/react/components/dialog
---

<ComponentPreview name="dialog-demo" />

## Installation

```bash
npx shadcn@latest add https://prototyper-ui.com/r/dialog.json
```
````

This will add the following files to your project:

- `components/ui/dialog.tsx`

## Usage

```tsx
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

<Dialog>
  <DialogTrigger>Open</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog Title</DialogTitle>
      <DialogDescription>Dialog description.</DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>;
```

## Anatomy

```tsx
<Dialog>
  <DialogTrigger />
  <DialogContent>
    <DialogHeader>
      <DialogTitle />
      <DialogDescription />
    </DialogHeader>
    {/* your content */}
    <DialogFooter>
      <DialogClose />
    </DialogFooter>
  </DialogContent>
</Dialog>
```

| Sub-component       | `data-slot`          | Purpose                                  | Required |
| ------------------- | -------------------- | ---------------------------------------- | -------- |
| `Dialog`            | `dialog`             | Root provider, manages open/close state  | Yes      |
| `DialogTrigger`     | `dialog-trigger`     | Button that opens the dialog             | Yes      |
| `DialogPortal`      | `dialog-portal`      | Renders children into a portal           | No       |
| `DialogOverlay`     | `dialog-overlay`     | Backdrop behind the dialog               | No       |
| `DialogContent`     | `dialog-content`     | The dialog popup panel                   | Yes      |
| `DialogHeader`      | `dialog-header`      | Flex container for title and description | No       |
| `DialogTitle`       | `dialog-title`       | Accessible title for the dialog          | Yes      |
| `DialogDescription` | `dialog-description` | Accessible description for the dialog    | No       |
| `DialogFooter`      | `dialog-footer`      | Flex container for action buttons        | No       |
| `DialogClose`       | `dialog-close`       | Button that closes the dialog            | No       |

## Examples

### Alert Dialog

<ComponentPreview name="dialog-alert-demo" />

### Popover

<ComponentPreview name="dialog-popover" />

### Sheet

<ComponentPreview name="dialog-sheet" />

## Styling

### Data Slots

Use `data-slot` attributes to target specific parts of the dialog:

| Slot name            | Element                                 |
| -------------------- | --------------------------------------- |
| `dialog`             | Root provider (no DOM element rendered) |
| `dialog-trigger`     | The trigger button                      |
| `dialog-portal`      | Portal wrapper                          |
| `dialog-overlay`     | Backdrop overlay                        |
| `dialog-content`     | The popup panel                         |
| `dialog-header`      | Header container (title + description)  |
| `dialog-title`       | Title heading                           |
| `dialog-description` | Description paragraph                   |
| `dialog-footer`      | Footer container (action buttons)       |
| `dialog-close`       | Close button(s)                         |

### Customization Examples

```css
/* Make dialogs wider by default */
[data-slot="dialog-content"] {
  @apply sm:max-w-lg;
}

/* Custom overlay color */
[data-slot="dialog-overlay"] {
  @apply bg-black/30;
}
```

```tsx
{
  /* Override width via className */
}
<DialogContent className="sm:max-w-2xl">{/* ... */}</DialogContent>;
```

## API Reference

### Dialog

Root component that manages open/close state.

| Prop           | Type                         | Default | Description                                 |
| -------------- | ---------------------------- | ------- | ------------------------------------------- |
| `open`         | `boolean`                    | -       | Controlled open state                       |
| `onOpenChange` | `(open: boolean) => void`    | -       | Callback when open state changes            |
| `defaultOpen`  | `boolean`                    | `false` | Initial open state for uncontrolled usage   |
| `modal`        | `boolean`                    | `true`  | Whether the dialog is modal                 |
| `...props`     | `DialogPrimitive.Root.Props` | -       | All Base UI Dialog.Root props are forwarded |

### DialogTrigger

Button that opens the dialog when clicked.

| Prop        | Type                            | Default | Description                      |
| ----------- | ------------------------------- | ------- | -------------------------------- |
| `className` | `string`                        | -       | Additional CSS classes           |
| `...props`  | `DialogPrimitive.Trigger.Props` | -       | All Base UI Dialog.Trigger props |

### DialogContent

The popup panel rendered inside a portal with an overlay backdrop.

| Prop              | Type                                     | Default | Description                                  |
| ----------------- | ---------------------------------------- | ------- | -------------------------------------------- |
| `showCloseButton` | `boolean`                                | `true`  | Whether to show the X close button           |
| `side`            | `"top" \| "bottom" \| "left" \| "right"` | -       | Turns the dialog into a sheet from this side |
| `className`       | `string`                                 | -       | Additional CSS classes                       |
| `children`        | `React.ReactNode`                        | -       | Dialog content                               |
| `...props`        | `DialogPrimitive.Popup.Props`            | -       | All Base UI Dialog.Popup props               |

### DialogHeader

Flex column container for title and description.

| Prop        | Type                          | Default | Description            |
| ----------- | ----------------------------- | ------- | ---------------------- |
| `className` | `string`                      | -       | Additional CSS classes |
| `children`  | `React.ReactNode`             | -       | Header content         |
| `...props`  | `React.ComponentProps<"div">` | -       | Standard div props     |

### DialogFooter

Flex row container for action buttons.

| Prop              | Type                          | Default | Description                        |
| ----------------- | ----------------------------- | ------- | ---------------------------------- |
| `showCloseButton` | `boolean`                     | `false` | Whether to render a "Close" button |
| `className`       | `string`                      | -       | Additional CSS classes             |
| `children`        | `React.ReactNode`             | -       | Footer content                     |
| `...props`        | `React.ComponentProps<"div">` | -       | Standard div props                 |

### DialogTitle

Accessible title for the dialog, rendered as a heading.

| Prop        | Type                          | Default | Description                    |
| ----------- | ----------------------------- | ------- | ------------------------------ |
| `className` | `string`                      | -       | Additional CSS classes         |
| `...props`  | `DialogPrimitive.Title.Props` | -       | All Base UI Dialog.Title props |

### DialogDescription

Accessible description rendered below the title.

| Prop        | Type                                | Default | Description                          |
| ----------- | ----------------------------------- | ------- | ------------------------------------ |
| `className` | `string`                            | -       | Additional CSS classes               |
| `...props`  | `DialogPrimitive.Description.Props` | -       | All Base UI Dialog.Description props |

### DialogClose

Button that closes the dialog when clicked.

| Prop       | Type                          | Default | Description                    |
| ---------- | ----------------------------- | ------- | ------------------------------ |
| `...props` | `DialogPrimitive.Close.Props` | -       | All Base UI Dialog.Close props |

### DialogOverlay

Backdrop overlay behind the dialog.

| Prop        | Type                             | Default | Description                       |
| ----------- | -------------------------------- | ------- | --------------------------------- |
| `className` | `string`                         | -       | Additional CSS classes            |
| `...props`  | `DialogPrimitive.Backdrop.Props` | -       | All Base UI Dialog.Backdrop props |

## Accessibility

### Keyboard Interactions

| Key         | Action                                                          |
| ----------- | --------------------------------------------------------------- |
| `Escape`    | Closes the dialog                                               |
| `Tab`       | Moves focus to the next focusable element within the dialog     |
| `Shift+Tab` | Moves focus to the previous focusable element within the dialog |

### ARIA Attributes

- `DialogContent` receives `role="dialog"` (or `role="alertdialog"` when used as an alert dialog).
- `aria-modal="true"` is set when the dialog is modal.
- `aria-labelledby` is automatically linked to `DialogTitle`.
- `aria-describedby` is automatically linked to `DialogDescription`.
- Focus is trapped inside the dialog while it is open.
- Focus returns to the trigger element when the dialog closes.

## Related

<RelatedComponents name="dialog" />
```

---

## Anatomy Reference (All 19 Components)

This table lists every component, its exported sub-components (with their `data-slot` values), and whether it is a compound component requiring an Anatomy section.

| Component       | Exports (`data-slot` values)                                                                                                                                                   | Compound? |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------- |
| **Button**      | `button`                                                                                                                                                                       | No        |
| **Checkbox**    | `checkbox`, `checkbox-control`, `checkbox-indicator`, `checkbox-content`                                                                                                       | Yes       |
| **Combobox**    | `combobox`, `combobox-trigger`, `combobox-input`, `combobox-popup`, `combobox-item`, `combobox-group`, `combobox-group-label`                                                  | Yes       |
| **Dialog**      | `dialog`, `dialog-trigger`, `dialog-portal`, `dialog-overlay`, `dialog-content`, `dialog-header`, `dialog-title`, `dialog-description`, `dialog-footer`, `dialog-close`        | Yes       |
| **Field**       | `field`, `field-label`, `field-description`, `field-error`, `field-group`                                                                                                      | Yes       |
| **Menu**        | `menu-trigger`, `menu-popup`, `menu-item`, `menu-group`, `menu-group-label`, `menu-separator`, `menu-checkbox-item`, `menu-radio-group`, `menu-radio-item`, `menu-sub-trigger` | Yes       |
| **Meter**       | `meter`, `meter-track`, `meter-indicator`, `meter-label`                                                                                                                       | Yes       |
| **NumberField** | `numberfield`, `numberfield-group`, `numberfield-input`, `numberfield-increment`, `numberfield-decrement`                                                                      | Yes       |
| **Popover**     | `popover-trigger`, `popover-popup`                                                                                                                                             | Yes       |
| **Progress**    | `progress`, `progress-track`, `progress-indicator`, `progress-label`                                                                                                           | Yes       |
| **Radio Group** | `radio-group`, `radio-group-item`, `radio-group-indicator`                                                                                                                     | Yes       |
| **Select**      | `select`, `select-trigger`, `select-value`, `select-icon`, `select-popup`, `select-item`, `select-item-indicator`, `select-group`, `select-group-label`, `select-separator`    | Yes       |
| **Slider**      | `slider`, `slider-control`, `slider-track`, `slider-indicator`, `slider-thumb`, `slider-output`                                                                                | Yes       |
| **Switch**      | `switch`, `switch-thumb`                                                                                                                                                       | Yes       |
| **Tabs**        | `tabs`, `tabs-list`, `tabs-trigger`, `tabs-content`, `tabs-indicator`                                                                                                          | Yes       |
| **TextField**   | `text-field`, `input`, `textarea`                                                                                                                                              | Yes       |
| **Toggle**      | `toggle`                                                                                                                                                                       | No        |
| **Toolbar**     | `toolbar`, `toolbar-button`, `toolbar-link`, `toolbar-separator`, `toolbar-group`                                                                                              | Yes       |
| **Tooltip**     | `tooltip-trigger`, `tooltip-popup`                                                                                                                                             | Yes       |

### How to Use This Table

When writing a component page:

1. Look up the component in this table.
2. If **Compound? = Yes**, include the **Anatomy** section (Section 5) with all the listed sub-components.
3. If **Compound? = No**, skip the Anatomy section entirely.
4. Use the `data-slot` values in the **Styling** section's slot table.
5. Create an **API Reference** subsection for each exported function component.

### Source Files

All component sources are in `apps/docs/registry/ui/`. When writing API Reference tables, read the actual TypeScript source to determine:

- Props defined in the component function signature
- `VariantProps` from CVA definitions (these become variant/size props)
- The Base UI primitive type that `...props` spreads into
- Default values in destructured parameters

### Demo Files

All demo files are in `apps/docs/registry/example/{component}/`. Each demo follows the naming pattern `{component}-{variant}.tsx`. Only reference demos that exist as files in this directory.

---

## Formatting Conventions

### Markdown Tables

- Always use the `| --- |` separator row.
- Left-align all columns.
- Use backticks for code values in table cells (prop names, types, slot names).
- Use `\|` to escape pipe characters in union types.

### Code Blocks

- Use `tsx` language for JSX/React code.
- Use `bash` language for CLI commands.
- Use `css` language for CSS customization examples.
- Code in the Usage section should be valid JSX that works standalone.

### Headings

- `##` (h2) for main sections: Installation, Usage, Anatomy, Examples, Styling, API Reference, Accessibility, Related.
- `###` (h3) for subsections: individual examples, individual component API tables, Keyboard Interactions, ARIA Attributes, Data Slots, Customization Examples.
- Do not use `#` (h1) in the MDX body -- the frontmatter `title` renders as h1.

### ComponentPreview Names

Demo names in `<ComponentPreview name="..." />` must match an entry in `apps/docs/registry/example/`. The naming pattern is:

- Default demo: `{component}-demo`
- Variant demos: `{component}-{variant-name}` (e.g., `button-destructive`, `dialog-sheet`)

### Import Paths in Code Snippets

- In **Usage** snippets: `@/components/ui/{component}` (the user's target path).
- In **Anatomy** snippets: Use only component names, no import statement.
- In **Styling** customization snippets: Same as Usage imports.

### Props Tables

- Always include `className` and `children` where applicable.
- Always include a `...props` row showing the Base UI primitive type.
- Union types: `"default" \| "sm" \| "lg"` (escape pipes).
- Boolean defaults: show `true` or `false`, not a dash.
- No default: show `-`.
- Do not document internal implementation details or private props.
