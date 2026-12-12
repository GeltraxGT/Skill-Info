# Citations (`citations`) — PanelUI Web

An answer with the sites it was taken from at its foot, as their own marks that open into a list.

- **Category:** AI components
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/citations/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `,
  backLabel = `, `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `. */
  children?: ReactNode;
  /** Whether it has risen, when the caller holds it. */
  open?: boolean;
  /** Whether it starts risen, when the caller does not hold it. Default `false`. */
  defaultOpen?: boolean;
  /** Called when it is pressed, or Escape puts it down. */
  onOpenChange?: (open: boolean) => void;
  /** Shows it while the answer is still arriving, for marks that land as they are found. Default `false`. */
  early?: boolean;
}

/**
 * A strip at the bubble`, `. */
  label?: ReactNode;
  /** The line on the back`, `../thinking-orbs`
- **Exports:** `CitationMark`, `CitationSource`, `Citations`, `CitationsBubble`, `CitationsBubbleProps`, `CitationsCitation`, `CitationsCitationProps`, `CitationsCite`, `CitationsCiteProps`, `CitationsContent`, `CitationsContentProps`, `CitationsDock`, `CitationsDockProps`, `CitationsFlip`, `CitationsFlipProps`, `CitationsMargin`, `CitationsMarginProps`, `CitationsProps`, `CitationsProvider`, `CitationsProviderProps`, `CitationsStatus`, `CitationsStatusProps`, `CitationsTray`, `CitationsTrayProps`, `citationDomain`, `useCitations`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/citations
```

Or from npm as `panelui-web/citations`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Citations } from "@/components/panelui/citations"
```

```tsx
const sources = [
  { id: 'git', site: 'Git', title: 'Pro Git: Rebasing', url: 'https://git-scm.com/book/en/v2/Git-Branching-Rebasing', icon: <GitLogo /> },
  { id: 'mdn', site: 'MDN', title: 'View Transition API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API', icon: <MdnLogo /> },
]

<Citations sources={sources}>
  <Citations.Bubble>
    <Citations.Content stream>
      <p>
        <Citations.Cite source="git">A rebased branch reads as one line.</Citations.Cite>
      </p>
    </Citations.Content>
    <Citations.Tray>Taken from</Citations.Tray>
  </Citations.Bubble>
</Citations>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
