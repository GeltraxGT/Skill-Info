# Machine Content Authoring

This directory contains curated machine-first markdown files for non-doc routes.

## Required Frontmatter

Each file must include:

```md
---
title: <short route title>
description: <one-line summary>
---
```

## Link Style

- Use absolute production links for external consumers: `https://prototyper-ui.com/...`
- Keep route references explicit and stable.
- Prefer one link per line in list sections.

## Update Checklist

- Add or update a markdown file when a top-level page IA changes.
- Keep route summaries aligned with the corresponding human page.
- Ensure `apps/docs/lib/machine-content.ts` route mapping matches any new files.
- Re-run `tsx ./scripts/check-machine-mode.ts` before shipping.
