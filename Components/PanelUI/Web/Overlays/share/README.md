# Share (`share`) — PanelUI Web

Invite people by email, choose what they can do, and copy the link.

- **Category:** Overlays
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/share/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Share`, `ShareAccess`, `ShareAccessProps`, `ShareContent`, `ShareContentProps`, `ShareCopyLink`, `ShareCopyLinkProps`, `ShareFace`, `ShareFooter`, `ShareFooterProps`, `ShareInvitation`, `ShareInvite`, `ShareInviteProps`, `SharePeople`, `SharePeopleProps`, `SharePerson`, `SharePersonProps`, `ShareProps`, `ShareRole`, `ShareRoleSelect`, `ShareRoleSelectProps`, `ShareSend`, `ShareSendProps`, `ShareTrigger`, `ShareTriggerProps`, `isEmail`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/share
```

Or from npm as `panelui-web/share`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Share } from "@/components/panelui/share"
```

```tsx
<Share link={url} onInvite={({ emails, role }) => invite(emails, role)}>
  <Share.Trigger people={members} />
  <Share.Content title="Share “Spring lookbook”">
    <Share.Invite roles={ROLES} />
    <Share.People>
      {members.map((member) => (
        <Share.Person key={member.email} name={member.name} role={member.role} />
      ))}
    </Share.People>
    <Share.Footer>
      <Share.CopyLink />
      <Share.Send />
    </Share.Footer>
  </Share.Content>
</Share>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
