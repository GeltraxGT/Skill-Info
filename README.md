# Skill-Info

**674 agent skills, categorized and ready to download** — 7,922 files, 112.8 MB. Collected from the owner's workspaces (custom skills, UI skill bundles, video workspaces) plus the ECC reference collection, deduped to one canonical copy per skill. Each skill folder is self-contained: copy it into your agent's skills directory and it works as-is.

📖 **[know.md](know.md)** describes every skill: what it does, how it works, what it contains, and where it came from. Machine-readable inventory: [docs/manifest.json](docs/manifest.json).

## Download

```bash
# everything
git clone https://github.com/GeltraxGT/Skill-Info.git

# just the folders you want (sparse checkout)
git clone --filter=blob:none --sparse https://github.com/GeltraxGT/Skill-Info.git
cd Skill-Info
git sparse-checkout set Code/Frontend-UI Video Animations
```

Or use GitHub's *Code → Download ZIP* for the whole library.

## Structure

```
Skill-Info/
├── Agents-Workflows/  (139 skills)
├── Animations/  (40 skills)
├── Code/
│   ├── Backend/  (32 skills)
│   ├── Data-AI-ML/  (13 skills)
│   ├── DevOps-Cloud/  (20 skills)
│   ├── Frontend-UI/  (153 skills)
│   ├── Languages-Frameworks/  (21 skills)
│   ├── Mobile/  (47 skills)
│   ├── Security/  (17 skills)
│   └── Testing-QA/  (37 skills)
├── Design/  (23 skills)
├── Life-Productivity/  (3 skills)
├── Product-Business/  (40 skills)
├── Research-Writing/  (32 skills)
├── Video/  (57 skills)
├── know.md          every skill explained
├── docs/manifest.json
└── scripts/         build + push tooling
```

## Notes

- **Muse system skills** are listed in know.md's appendix only; they are Muse built-ins and are not redistributed here.
- **ECC skills** come from the ECC reference collection (MIT License, © Affaan Mustafa); per-skill license info is in know.md where a LICENSE file ships with the skill.
- Duplicate installs of the same skill were deduped to one canonical copy; alternates are recorded in know.md/manifest.
- Nested sub-skills inside bundles (e.g. pstack) are separate entries, not duplicated inside the parent folder.
- Regenerate the library with `python3 scripts/build-library.py` (categorization overrides live in `scripts/category-overrides.json`).
