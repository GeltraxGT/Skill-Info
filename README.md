# Skill-Info

**One downloadable library: agent skills, UI components, icons, fonts and design inspiration.** Collected from the owner's workspaces and upstream sources, deduped, categorized, and documented item by item in **[know.md](know.md)**.

| | Count | Where |
|---|---:|---|
| Agent skills | 716 | category folders below |
| Component + icon items | 21,779 | [Components/](Components/README.md) |
| Fontshare families | 100 (926 styles) | [Inspiration/Fonts/](Inspiration/Fonts/README.md) |
| Inspo archive sites indexed | 832 | [Inspiration/Inspo/](Inspiration/Inspo/README.md) |
| Inspiration screens & pins | 93 images + overviews | [Inspiration/](Inspiration/README.md) |

## Quick start

```bash
# everything
git clone https://github.com/GeltraxGT/Skill-Info.git

# just the folders you want (sparse checkout)
git clone --filter=blob:none --sparse https://github.com/GeltraxGT/Skill-Info.git
cd Skill-Info
git sparse-checkout set Code/Frontend-UI Video Animations Components
```

Or GitHub's *Code → Download ZIP*. **Use a skill:** copy its folder into your agent's skills directory (`.agents/skills/`, `~/.claude/skills/`…) — it is self-contained and works as-is. **Use a component:** copy the item folder into your project and follow its README (example, props, dependencies). **Find anything:** [know.md](know.md) explains every skill, component, font and collection; `docs/` holds the machine-readable manifests.

## Skills

716 skills (8,379 files, 118.0 MB), deduped to one canonical copy each. Full descriptions, contents and provenance in [know.md](know.md#skill-categories).

| Category | Skills | What belongs here |
|---|---:|---|
| [Code/Frontend-UI](know.md#codefrontend-ui-159-skills) | 159 | Web/desktop UI: React, CSS, components, design systems, accessibility |
| [Code/Backend](know.md#codebackend-32-skills) | 32 | APIs, servers, databases, auth, payments |
| [Code/Mobile](know.md#codemobile-47-skills) | 47 | iOS, Android, Flutter, React Native |
| [Code/DevOps-Cloud](know.md#codedevops-cloud-20-skills) | 20 | Docker, Kubernetes, CI/CD, cloud, observability |
| [Code/Testing-QA](know.md#codetesting-qa-41-skills) | 41 | Unit/E2E testing, QA, debugging, verification |
| [Code/Security](know.md#codesecurity-17-skills) | 17 | AppSec, audits, threat modeling, hardening |
| [Code/Data-AI-ML](know.md#codedata-ai-ml-13-skills) | 13 | ML, LLMs, RAG, data engineering and analysis |
| [Code/Languages-Frameworks](know.md#codelanguages-frameworks-23-skills) | 23 | Language/framework patterns, refactoring, architecture, game dev |
| [Agents-Workflows](know.md#agents-workflows-159-skills) | 159 | Agent harnesses, orchestration, prompting, skill authoring, automation |
| [Video](know.md#video-57-skills) | 57 | Video editing/generation, Remotion, HyperFrames, ffmpeg, captions |
| [Animations](know.md#animations-41-skills) | 41 | UI/motion animation, easing, transitions, micro-interactions |
| [Design](know.md#design-24-skills) | 24 | Brand, graphics, illustration, typography, non-UI design |
| [Product-Business](know.md#product-business-40-skills) | 40 | Product, marketing, sales, finance, operations |
| [Research-Writing](know.md#research-writing-40-skills) | 40 | Research, writing, documentation, knowledge work |
| [Life-Productivity](know.md#life-productivity-3-skills) | 3 | Travel, health, shopping, scheduling, personal productivity |

## Components & icons

21,779 items across 13 libraries, arranged `Components/<Library>/<Category>/<item>/`, each with source (where the licence allows), example usage, props and dependencies. Index: [Components/README.md](Components/README.md).

| Library | Items | What it is | Licence |
|---|---:|---|---|
| [Motion Brew](Components/Motion-Brew/README.md) | 101 | Animated React components (cards, charts, galleries) via public MCP | MIT |
| [Velora](Components/Velora/README.md) | 132 | Animated components + landing-page blocks (Colorlib) | MIT |
| [React Bits](Components/React-Bits/README.md) | 424 | Text/animation/background components — index only, licence gate | MIT + Commons Clause License Condition v1.0 (Copyright (c) 2026 David Haz) —… |
| [shadcn-ui](Components/shadcn-ui/README.md) | 61 | shadcn/ui registry components + upstream examples | MIT |
| [coss-ui](Components/coss-ui/README.md) | 76 | coss ui components + examples (incl. chat set) | MIT |
| [Keyline Icons](Components/Keyline-Icons/README.md) | 20,200 | 2,525 icons x 8 style variants, SVG + TSX each | MIT |
| [EasyUI](Components/EasyUI/README.md) | 142 | Micro-animated React components with examples | MIT |
| [PinUI](Components/PinUI/README.md) | 46 | Physics-y components + Blocx blocks | MIT |
| [OpenSourceUI](Components/OpenSourceUI/README.md) | 208 | Copy-paste React components across 31 categories | MIT |
| [PanelUI](Components/PanelUI/README.md) | 240 | React web + React Native components and blocks | MIT |
| [Liquid-Glass](Components/Liquid-Glass/README.md) | 1 | Headless liquid-glass lens refracting the live DOM | MIT |
| [Toolcraft](Components/Toolcraft/README.md) | 110 | Toolcraft UI primitives, runtime and starter | MIT |
| [Penpot](Components/Penpot/README.md) | 38 | Penpot design-tool index (monorepo not vendored) | MPL-2.0 |

## Inspiration

| Collection | Contents |
|---|---|
| [Brand guidelines](Inspiration/README.md) | Arbiter guideline boards, nine-brand collage, font posters, and `brand-guideline-maxxing.md` — the deep extraction + reusable template |
| [Uizze screens](Inspiration/Uizze/README.md) | 12 mobile apps (36 screens) + 12 web design packs (24 screens) with palette/type specs |
| [Pinterest pins](Inspiration/Pinterest/README.md) | 16 phone-UI + 17 web-UI pins with source links |
| [Fontshare fonts](Inspiration/Fonts/README.md) | 100 families indexed; 36 OFL families in full, 64 ITF index-only |
| [Inspo archive](Inspiration/Inspo/README.md) | 832 production sites indexed (palette, fonts, structure); screenshots local-only |

## Licence gates

Some sources cannot be redistributed in a public repo, so they are indexed instead of copied. Everything else ships with source and attribution.

| Source | In this repo | Why |
|---|---|---|
| React Bits (424) | Index, metadata, install commands — **no source** | MIT + Commons Clause forbids redistributing the components themselves |
| Fontshare ITF families (64) | Index, CSS imports, download links — **no font files** | ITF Free Font License forbids redistribution via a repository |
| Fontshare OFL families (36) | **Full packages** with `License/OFL.txt` | SIL OFL 1.1 allows redistribution with licence |
| Muse system skills (57) | Appendix listing only | Muse built-ins, no redistribution licence |
| Penpot (38) | Index entries with paths | MPL-2.0 design-tool monorepo, not vendored |
| Inspo archive (832 sites) | Site index, palettes, structure | Screenshots are third-party site captures, kept local-only |
| Inspiration screens/pins | Curated reference images with source links | Third-party design work, inspiration only — credit creators, do not reuse commercially |
| Everything else | Full source with licence/attribution | MIT or similarly permissive |

## Repo map

```
Skill-Info/
├── Code/                 Frontend-UI, Backend, Mobile, DevOps-Cloud,
│                         Testing-QA, Security, Data-AI-ML, Languages-Frameworks
├── Agents-Workflows/     agent harnesses, orchestration, skill authoring
├── Video/  Animations/  Design/  Product-Business/
├── Research-Writing/  Life-Productivity/
├── Components/           13 libraries, 21,779 items
├── Inspiration/          brand boards, Uizze/Pinterest screens,
│                         Fonts/, Inspo/ archive index
├── know.md               complete index of everything
├── docs/                 manifest.json + per-library manifests
└── scripts/              pull-*.py refreshers + build + push
```

## Maintaining

Everything here is generated. Refresh a source with its pull script, then rebuild — never edit README.md or know.md by hand, they are regenerated (categorization overrides live in `scripts/category-overrides.json`). Pull scripts fetch as data only: no install commands are run and no third-party code is executed; secret-scanned before every push.

| Refresh | Command |
|---|---|
| Motion Brew | `python3 scripts/pull-motion-brew.py` |
| Velora | `python3 scripts/pull-velora.py` |
| React Bits | `python3 scripts/pull-react-bits.py` |
| shadcn-ui | `python3 scripts/pull-shadcn-coss.py` |
| Keyline Icons | `python3 scripts/pull-keyline-icons.py` |
| EasyUI | `python3 scripts/pull-easyui-pinui.py` |
| OpenSourceUI | `python3 scripts/pull-opensourceui-panelui.py` |
| Liquid-Glass | `python3 scripts/pull-liquid-glass-toolcraft.py` |
| Penpot | `python3 scripts/pull-penpot-index.py` |
| Fontshare fonts | `python3 scripts/pull-fontshare.py` |
| Inspo archive | `python3 scripts/pull-inspo.py` |
| Rebuild docs + library | `python3 scripts/build-library.py` |

## Connected MCPs

- **ShapeFS** file-workspace MCP — connected to Muse as `custom.shapefs` (OAuth, 15 read tools allowed, writes blocked until approved), verified 2026-12-12. Details in [know.md](know.md#shapefs-shape-mcp).
- **Inspo** design-archive MCP — connected to Muse as `custom.inspo` (public hosted MCP, 15 read-only tools), verified 2026-12-12. Details in [know.md](know.md#inspo-mcp).
- **Motion Brew** MCP — public, read-only; the 101 components above were pulled through it.

## Credits

Skills keep their original authorship and licences (per-skill info in know.md); ECC skills are MIT © Affaan Mustafa. Component libraries credit their authors in each library README (Motion Brew © Md Eftakher, Velora/Colorlib, React Bits © David Haz, shadcn, coss, Keyline, EasyUI, PinUI, OpenSourceUI, PanelUI, liquid-glass, Toolcraft, Penpot). Inspiration images are third-party design work collected as reference only — follow the source links and credit the creators. Muse system skills are listed in know.md's appendix only and are not redistributed here.
