# Feedback (`feedback`) — PanelUI Web

A dialog with a well to write in and two actions in the band around it.

- **Category:** Feedback and status
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/feedback/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Feedback`, `FeedbackActionProps`, `FeedbackCancel`, `FeedbackClose`, `FeedbackCloseProps`, `FeedbackContent`, `FeedbackContentProps`, `FeedbackDescription`, `FeedbackDescriptionProps`, `FeedbackField`, `FeedbackFieldProps`, `FeedbackFooter`, `FeedbackFooterProps`, `FeedbackMessage`, `FeedbackMessageProps`, `FeedbackPanel`, `FeedbackPanelProps`, `FeedbackProps`, `FeedbackRating`, `FeedbackRatingProps`, `FeedbackSubmit`, `FeedbackSubmitProps`, `FeedbackTitle`, `FeedbackTitleProps`, `FeedbackTrigger`, `FeedbackTriggerProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/feedback
```

Or from npm as `panelui-web/feedback`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Feedback } from "@/components/panelui/feedback"
```

```tsx
<Feedback>
  <Feedback.Trigger>Send feedback</Feedback.Trigger>
  <Feedback.Content>
    <Feedback.Panel>
      <Feedback.Title>What should we fix first?</Feedback.Title>
      <Feedback.Close />
      <Feedback.Field placeholder="Tell us what got in your way" />
    </Feedback.Panel>
    <Feedback.Footer>
      <Feedback.Cancel />
      <Feedback.Submit onSubmit={(message) => send(message)} />
    </Feedback.Footer>
  </Feedback.Content>
</Feedback>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
