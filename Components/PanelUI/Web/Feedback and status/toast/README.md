# Toast (`toast`) — PanelUI Web

A short message that leaves on its own, with a title that changes through dither.

- **Category:** Feedback and status
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/toast/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `./dither`, `./dither-text`
- **Exports:** `Toast`, `ToastData`, `ToastEffect`, `ToastPosition`, `ToastProvider`, `ToastProviderProps`, `ToastType`, `createToaster`, `useToast`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/toast
```

Or from npm as `panelui-web/toast`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Toast } from "@/components/panelui/toast"
```

```tsx
<Toast.Provider position="bottom-right" effect="type">
  <App />
</Toast.Provider>

const toast = useToast();

toast.add({ title: 'Invoice sent', description: 'Harbour Bakery will get it in a minute.', type: 'success' });
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
