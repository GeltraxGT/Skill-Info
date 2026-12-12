# Form

A modular, composable form system with accessible inputs, textareas, custom selects, checkboxes, radio groups, switches, and animated validation messages.

_Composable, accessible form primitives and controls_

- **Category:** Forms
- **Source:** https://easyui.site/components/form
- **Registry:** https://easyui.site/r/form.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/Form.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-19
- **Badges:** Forms, Accessible, Spring Motion, Tailwind

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/form
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/form.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `form.tsx` | `src/components/ui/Form.tsx` | `components/ui/form.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Modular layout primitives: Form, FormItem, FormLabel, FormControl, FormDescription, FormMessage
- Comprehensive controls: Input, Textarea, Select, Checkbox, RadioGroup, Switch
- Spring-animated validation errors and password visibility toggle
- Tactile check, radio dot, and toggle switch spring physics
- Accessible ARIA semantics, required asterisks, and keyboard navigation
- Strict monochrome dark styling matching EasyUI surface elevation tokens

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `onSubmit` | `(e: FormEvent) => void` | `undefined` | Form submission handler |
| `error` | `string \| boolean` | `undefined` | Validation error text or boolean trigger |
| `showPasswordToggle` | `boolean` | `false` | Enables eye icon toggle for password inputs |
| `required` | `boolean` | `false` | Displays red asterisk and enforces requirement |
| `leftIcon` | `React.ReactNode` | `undefined` | Leading icon inside input fields |
| `rightIcon` | `React.ReactNode` | `undefined` | Trailing icon inside input fields |

## Accessibility

- Semantic label-input association with generated IDs
- ARIA role="alert" on animated validation messages
- role="switch" and role="radiogroup" with proper aria-checked attributes
- Sky-400 focus ring on all interactive focusable elements

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { Form, FormItem, FormLabel, FormControl, FormDescription, FormMessage, Input, Button } from "@/components/ui/form";
import { useState } from "react";

export function Demo() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
    } else {
      setError("");
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="max-w-sm">
      <FormItem>
        <FormLabel required>Email Address</FormLabel>
        <FormControl>
          <Input
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={!!error}
          />
        </FormControl>
        <FormDescription>We will never share your email.</FormDescription>
        <FormMessage error={error} />
      </FormItem>
      <Button type="submit" variant="primary" fullWidth>
        Submit
      </Button>
    </Form>
  );
}
```
