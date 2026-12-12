# Message (`message`) — PanelUI Web

One turn of a conversation with an assistant: a person's bubble, or an answer set as prose with actions under it.

- **Category:** AI components
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/message/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `../citations`
- **Exports:** `Message`, `MessageAction`, `MessageActionProps`, `MessageActions`, `MessageActionsProps`, `MessageAttachment`, `MessageAttachmentProps`, `MessageAttachments`, `MessageAttachmentsProps`, `MessageAvatar`, `MessageAvatarProps`, `MessageBranch`, `MessageBranchProps`, `MessageBubble`, `MessageBubbleContent`, `MessageBubbleContentProps`, `MessageBubbleProps`, `MessageCitation`, `MessageCitationProps`, `MessageCite`, `MessageCiteProps`, `MessageContent`, `MessageContentProps`, `MessageFooter`, `MessageFooterProps`, `MessageFrom`, `MessageGroup`, `MessageGroupProps`, `MessageHeader`, `MessageHeaderProps`, `MessageProps`, `MessageSourceItem`, `MessageSources`, `MessageSourcesProps`, `MessageStatus`, `MessageStatusProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/message
```

Or from npm as `panelui-web/message`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Message } from "@/components/panelui/message"
```

```tsx
<Message from="user">
  <Message.Content>
    <Message.Bubble>
      <Message.BubbleContent>How do I make it for six?</Message.BubbleContent>
    </Message.Bubble>
  </Message.Content>
</Message>

<Message from="assistant">
  <Message.Content>
    <Message.Bubble>
      <Message.BubbleContent>Multiply by 1.5…</Message.BubbleContent>
    </Message.Bubble>
    <Message.Actions>
      <Message.Action label="Copy" copy={answer} />
    </Message.Actions>
  </Message.Content>
</Message>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
