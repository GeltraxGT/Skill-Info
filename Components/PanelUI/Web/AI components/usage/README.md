# Usage (`usage`) — PanelUI Web

How full a model's context or a plan is, as a small indicator that opens into the figures.

- **Category:** AI components
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/usage/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `../rolling-number`
- **Exports:** `Usage`, `UsageBreakdown`, `UsageBreakdownProps`, `UsageContent`, `UsageContentProps`, `UsageFooter`, `UsageFooterProps`, `UsageLevel`, `UsageMeter`, `UsageMeterProps`, `UsageProps`, `UsageSection`, `UsageSectionProps`, `UsageSegment`, `UsageState`, `UsageSummary`, `UsageSummaryProps`, `UsageTrigger`, `UsageTriggerProps`, `UsageVariant`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/usage
```

Or from npm as `panelui-web/usage`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Usage } from "@/components/panelui/usage"
```

```tsx
const context = [
  { label: 'System prompt', value: 9_400 },
  { label: 'Files', value: 41_800 },
  { label: 'Messages', value: 56_600 },
]

<Usage limit={200_000} segments={context}>
  <Usage.Trigger />
  <Usage.Content>
    <Usage.Summary label="Context window" unit="tokens" />
    <Usage.Breakdown />
  </Usage.Content>
</Usage>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
