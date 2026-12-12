# Prompt (`prompt`) — PanelUI Web

A field for writing to an assistant, with its files, model and tools in one card.

- **Category:** AI components
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/prompt/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `../button`, `../menu`, `../select`, `../textarea`
- **Exports:** `Prompt`, `PromptAttach`, `PromptAttachItem`, `PromptAttachItemProps`, `PromptAttachProps`, `PromptAttachment`, `PromptAttachments`, `PromptAttachmentsProps`, `PromptBandMode`, `PromptBanner`, `PromptBannerAction`, `PromptBannerActionProps`, `PromptBannerProps`, `PromptCommandItem`, `PromptCommands`, `PromptCommandsProps`, `PromptContext`, `PromptContextItem`, `PromptContextItemProps`, `PromptContextProps`, `PromptField`, `PromptFieldProps`, `PromptFooter`, `PromptFooterProps`, `PromptHint`, `PromptHintProps`, `PromptMenu`, `PromptMenuProps`, `PromptMessage`, `PromptModel`, `PromptModelItem`, `PromptModelProps`, `PromptProps`, `PromptRecorder`, `PromptRecorderProps`, `PromptRejectReason`, `PromptState`, `PromptStatus`, `PromptStatusProps`, `PromptSubmit`, `PromptSubmitProps`, `PromptTask`, `PromptTaskApproval`, `PromptTaskApprovalProps`, `PromptTaskProps`, `PromptTaskStatus`, `PromptTaskStep`, `PromptTaskStepProps`, `PromptTasks`, `PromptTasksProps`, `PromptTasksVariant`, `PromptTextarea`, `PromptTextareaProps`, `PromptTool`, `PromptToolProps`, `PromptTools`, `PromptToolsProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/prompt
```

Or from npm as `panelui-web/prompt`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Prompt } from "@/components/panelui/prompt"
```

```tsx
<Prompt onSubmit={send} status={status} onStop={stop}>
  <Prompt.Field>
    <Prompt.Attachments />
    <Prompt.Textarea placeholder="Ask anything" />
    <Prompt.Footer>
      <Prompt.Tools>
        <Prompt.Menu>
          <Prompt.AttachItem />
          <Menu.Separator />
          <Menu.CheckboxItem checked={search} onCheckedChange={setSearch}>
            <GlobeIcon />
            Search the web
          </Menu.CheckboxItem>
        </Prompt.Menu>
        <Prompt.Model items={models} />
      </Prompt.Tools>
      <Prompt.Submit />
    </Prompt.Footer>
  </Prompt.Field>
  <Prompt.Status>Writing the answer</Prompt.Status>
</Prompt>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
