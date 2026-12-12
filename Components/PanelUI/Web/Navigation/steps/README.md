# Steps (`steps`) — PanelUI Web

A flow that moves one stop at a time, its numbered stops joined by a line that fills as far as you have got.

- **Category:** Navigation
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/steps/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `../spinner`, `./steps-state`
- **Exports:** `Steps`, `StepsDescription`, `StepsDescriptionProps`, `StepsIndicator`, `StepsIndicatorProps`, `StepsItem`, `StepsItemProps`, `StepsProps`, `StepsSeparator`, `StepsSeparatorProps`, `StepsTitle`, `StepsTitleProps`, `StepsTrigger`, `StepsTriggerProps`, `deriveStepState`, `stepAnnouncement`, `stepsVariants`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/steps
```

Or from npm as `panelui-web/steps`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Steps } from "@/components/panelui/steps"
```

```tsx
<Steps value={step} onValueChange={setStep}>
  <Steps.Item step={0}>
    <Steps.Trigger>
      <Steps.Indicator />
      <Steps.Title>Basket</Steps.Title>
    </Steps.Trigger>
  </Steps.Item>
  <Steps.Item step={1}>
    <Steps.Trigger>
      <Steps.Indicator />
      <Steps.Title>Delivery</Steps.Title>
    </Steps.Trigger>
  </Steps.Item>
  <Steps.Item step={2}>
    <Steps.Trigger>
      <Steps.Indicator />
      <Steps.Title>Payment</Steps.Title>
    </Steps.Trigger>
  </Steps.Item>
</Steps>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
