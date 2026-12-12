# Github Contribution (`github-contribution`)

GitHub-style contribution heatmap with year selector, total count, and Less/More legend. Pulls real data when you pass a username.

- **Category:** Socials
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/socials/github-contribution.tsx
- **Live catalog:** https://opensourceui.in/components/github-contribution
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `ContributionDay`, `ContributionLevel`, `GithubContributionCard`, `GithubContributionCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `github-contribution.tsx` from this folder into
your project (upstream path `components/socials/github-contribution.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { GithubContributionCard } from "@/components/socials/github-contribution";

<GithubContributionCard username="your-handle" year={2026} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
