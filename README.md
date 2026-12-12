# Skill-Info

**698 agent skills, categorized and ready to download** — 7,989 files, 113.0 MB. Collected from the owner's workspaces (custom skills, UI skill bundles, video workspaces) plus the ECC reference collection, deduped to one canonical copy per skill. Each skill folder is self-contained: copy it into your agent's skills directory and it works as-is.

Plus component and icon libraries under `Components/` ([Motion Brew](Components/Motion-Brew/README.md) 101; [Velora](Components/Velora/README.md) 132; [React Bits](Components/React-Bits/README.md) 424; [shadcn-ui](Components/shadcn-ui/README.md) 61; [coss-ui](Components/coss-ui/README.md) 76; [Keyline Icons](Components/Keyline-Icons/README.md) 20200), each item with source (where the license allows redistribution), example usage, props and dependencies in its README. Index: [Components/README.md](Components/README.md). Brand-guideline reference boards live in [Inspiration/](Inspiration/README.md).

📖 **[know.md](know.md)** describes every skill: what it does, how it works, what it contains, and where it came from. Machine-readable inventory: [docs/manifest.json](docs/manifest.json).

## Download

```bash
# everything
git clone https://github.com/GeltraxGT/Skill-Info.git

# just the folders you want (sparse checkout)
git clone --filter=blob:none --sparse https://github.com/GeltraxGT/Skill-Info.git
cd Skill-Info
git sparse-checkout set Code/Frontend-UI Video Animations Components
```

Or use GitHub's *Code → Download ZIP* for the whole library.

## Structure

```
Skill-Info/
├── Agents-Workflows/  (155 skills)
├── Animations/  (40 skills)
├── Code/
│   ├── Backend/  (32 skills)
│   ├── Data-AI-ML/  (13 skills)
│   ├── DevOps-Cloud/  (20 skills)
│   ├── Frontend-UI/  (156 skills)
│   ├── Languages-Frameworks/  (21 skills)
│   ├── Mobile/  (47 skills)
│   ├── Security/  (17 skills)
│   └── Testing-QA/  (39 skills)
├── Design/  (23 skills)
├── Life-Productivity/  (3 skills)
├── Product-Business/  (40 skills)
├── Research-Writing/  (35 skills)
├── Video/  (57 skills)
├── Components/     component + icon libraries (20994 items)
│   ├── Motion-Brew/  (101 items)
│   │      ├── Cards/  (33)
│   │      ├── Forms/  (12)
│   │      ├── Navigation/  (9)
│   │      ├── Buttons/  (7)
│   │      ├── Charts/  (14)
│   │      ├── Text/  (10)
│   │      ├── Galleries/  (7)
│   │      ├── Backgrounds/  (7)
│   │      └── Feedback/  (2)
│   ├── Velora/  (132 items)
│   │      ├── 3D/  (2)
│   │      ├── Backgrounds/  (16)
│   │      ├── Blocks/CTA Sections/  (3)
│   │      ├── Blocks/FAQ Sections/  (2)
│   │      ├── Blocks/Feature Sections/  (5)
│   │      ├── Blocks/Footers/  (3)
│   │      ├── Blocks/Hero Sections/  (6)
│   │      ├── Blocks/Login & Sign-up/  (2)
│   │      ├── Blocks/Logo Clouds/  (2)
│   │      ├── Blocks/Navbars/  (2)
│   │      ├── Blocks/Pricing Sections/  (3)
│   │      ├── Blocks/Testimonial Sections/  (3)
│   │      ├── Buttons/  (8)
│   │      ├── Cards & Layout/  (21)
│   │      ├── Carousels/  (3)
│   │      ├── Cursor & Pointer/  (4)
│   │      ├── Data & Maps/  (3)
│   │      ├── Effects/  (4)
│   │      ├── Forms/  (3)
│   │      ├── Loaders/  (2)
│   │      ├── Mockups/  (4)
│   │      ├── Navigation/  (6)
│   │      ├── Overlays/  (1)
│   │      ├── Scroll/  (9)
│   │      ├── Social Proof/  (3)
│   │      └── Text/  (12)
│   ├── React-Bits/  (424 items)
│   │      ├── Text-Animations/  (33)
│   │      ├── Animations/  (39)
│   │      ├── Components/  (48)
│   │      ├── Micro/  (35)
│   │      ├── Backgrounds/  (68)
│   │      └── Sounds/  (201)
│   ├── shadcn-ui/  (61 items)
│   │      ├── Forms/  (19)
│   │      ├── Navigation/  (7)
│   │      ├── Overlays/  (9)
│   │      ├── Data Display/  (10)
│   │      ├── Feedback/  (5)
│   │      ├── Layout/  (6)
│   │      └── Messaging/  (5)
│   ├── coss-ui/  (76 items)
│   │      ├── Forms/  (23)
│   │      ├── Navigation/  (6)
│   │      ├── Overlays/  (9)
│   │      ├── Data Display/  (9)
│   │      ├── Feedback/  (5)
│   │      ├── Layout/  (4)
│   │      └── Chat/  (20)
│   └── Keyline-Icons/  (20200 items)
│          ├── stroke/  (2525)
│          ├── two-tone/  (2525)
│          ├── duotone/  (2525)
│          ├── fill/  (2525)
│          ├── sharp-stroke/  (2525)
│          ├── sharp-two-tone/  (2525)
│          ├── sharp-duotone/  (2525)
│          └── sharp-fill/  (2525)
├── Inspiration/    brand-guideline boards (5 images) + maxxing playbook
├── know.md          every skill + component explained
├── docs/           manifest.json + components-*.json
└── scripts/         build + push tooling
```

## Notes

- **Muse system skills** are listed in know.md's appendix only; they are Muse built-ins and are not redistributed here.
- **ECC skills** come from the ECC reference collection (MIT License, © Affaan Mustafa); per-skill license info is in know.md where a LICENSE file ships with the skill.
- Duplicate installs of the same skill were deduped to one canonical copy; alternates are recorded in know.md/manifest.
- Nested sub-skills inside bundles (e.g. pstack) are separate entries, not duplicated inside the parent folder.
- Regenerate the library with `python3 scripts/build-library.py` (categorization overrides live in `scripts/category-overrides.json`).

- **Motion Brew** (101 items, MIT) under `Components/Motion-Brew/`. Refresh with `python3 scripts/pull-motion-brew.py`, then re-run `python3 scripts/build-library.py`.

- **Velora** (132 items, MIT) under `Components/Velora/`. Refresh with `python3 scripts/pull-velora.py`, then re-run `python3 scripts/build-library.py`.

- **React Bits** (424 items, MIT + Commons Clause License Condition v1.0 (Copyright (c) 2026 David Haz) — redistribution of the components themselves forbidden; metadata/index only, no source copied) under `Components/React-Bits/`. Refresh with `python3 scripts/pull-react-bits.py`, then re-run `python3 scripts/build-library.py`.

- **shadcn-ui** (61 items, MIT) under `Components/shadcn-ui/`. Refresh with `python3 scripts/pull-shadcn-coss.py`, then re-run `python3 scripts/build-library.py`.

- **coss-ui** (76 items, MIT) under `Components/coss-ui/`. Refresh with `python3 scripts/pull-shadcn-coss.py`, then re-run `python3 scripts/build-library.py`.

- **Keyline Icons** (20200 items, MIT) under `Components/Keyline-Icons/`. Refresh with `python3 scripts/pull-keyline-icons.py`, then re-run `python3 scripts/build-library.py`.

- **ShapeFS** file-workspace MCP is connected to Muse as `custom.shapefs` (OAuth, read tools only; writes blocked until approved) and verified 2026-12-12. Details in know.md.
