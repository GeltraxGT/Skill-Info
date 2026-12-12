# Form (`form`)

Form scaffolding built on react-hook-form: Form, FormField, FormItem, FormLabel, FormControl, FormDescription and FormMessage wiring validation state and accessibility attributes together.

- **Category:** Forms
- **Library:** shadcn-ui/ui (MIT)
- **Source:** https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/registry/new-york-v4/ui/form.tsx
- **Fetched:** 2026-12-12 at commit `c666d3cf934de461faf5ebfb24717cf06ab3bbd5`
- **npm dependencies:** `cn`, `radix-ui`, `react-hook-form`
- **Imports from this library:** `@/registry/new-york-v4/ui/label`
- **Exports:** `useFormField`, `Form`, `FormItem`, `FormLabel`, `FormControl`, `FormDescription`, `FormMessage`, `FormField`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add form
```

Or copy `form.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared `cn` helper (`_shared/lib/utils.ts`, backed by the `cn` package) and any sibling components named in the imports resolve in your project.

## Usage

From the upstream example `examples/form-formisch-array.tsx` ([source](https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/registry/new-york-v4/examples/form-formisch-array.tsx)):

```tsx
"use client"

import * as React from "react"
import {
  FieldArray,
  Form,
  Field as FormischField,
  insert,
  remove,
  reset,
  useForm,
} from "@formisch/react"
import type { SubmitHandler } from "@formisch/react"
import { XIcon } from "lucide-react"
import { toast } from "sonner"
import * as v from "valibot"

import { Button } from "@/registry/new-york-v4/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/new-york-v4/ui/card"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSet,
} from "@/registry/new-york-v4/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/registry/new-york-v4/ui/input-group"

const FormSchema = v.object({
  emails: v.pipe(
    v.array(
```

30 upstream examples are in `examples/`: `form-formisch-array.tsx`, `form-formisch-checkbox.tsx`, `form-formisch-complex.tsx`, `form-formisch-demo.tsx`, `form-formisch-input.tsx`, `form-formisch-radiogroup.tsx`, `form-formisch-select.tsx`, `form-formisch-switch.tsx`, `form-formisch-textarea.tsx`, `form-next-complex.tsx`, `form-next-demo.tsx`, `form-rhf-array.tsx`, `form-rhf-checkbox.tsx`, `form-rhf-complex.tsx`, `form-rhf-demo.tsx`, `form-rhf-input.tsx`, `form-rhf-password.tsx`, `form-rhf-radiogroup.tsx`, `form-rhf-select.tsx`, `form-rhf-switch.tsx`, `form-rhf-textarea.tsx`, `form-tanstack-array.tsx`, `form-tanstack-checkbox.tsx`, `form-tanstack-complex.tsx`, `form-tanstack-demo.tsx`, `form-tanstack-input.tsx`, `form-tanstack-radiogroup.tsx`, `form-tanstack-select.tsx`, `form-tanstack-switch.tsx`, `form-tanstack-textarea.tsx`.

## License

MIT, from [shadcn-ui/ui](https://github.com/shadcn-ui/ui). See `../../LICENSE-shadcn-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
