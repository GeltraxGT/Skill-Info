# Global Harness — Routing Index

Full intelligently-connected index for the global harness. Read `SKILL.md` first; this file is the lookup table.

Total in inventory: **567 distinct skills** (`~/workspace/your_files/skills-by-what-they-do.md`). Bundles stay together by source. A skill is listed once, under its home bundle.

## How to use this index

1. Find the task type, not the skill name.
2. Read the **Primary** in full before acting.
3. Use the **Fallback** only if the primary does not fit.
4. Obey **When NOT to use**. That column is a rule, not a suggestion.

## 1. pstack — 52 skills, kept together

- **Location:** `~/workspace/skills/pstack/`, adapter `~/workspace/custom-skills/local-pstack/SKILL.md`
- **What it is:** Lauren Tan, v0.15.21. Rigorous engineering execution: 28 workflow skills, 24 `principle-*` skills, 23 playbooks, 2 agent wrappers.
- **Primary for:** any rigorous task — feature, bug fix, refactor, investigation, perf, prototype, multi-phase plan, orchestration, authoring a skill, eval, shipping.
- **Playbooks (read the playbook, then follow it):** `feature`, `bug-fix`, `refactoring`, `investigation`, `perf-issue`, `prototype`, `visual-parity`, `multi-phase-plan`, `orchestrate`, `autopilot-full`, `autopilot-stack`, `autonomous-run`, `hillclimb`, `runtime-forensics`, `trace-forensics`, `eval`, `shipping`, `babysit`, `authoring-a-skill`, `session-pickup`, `pause-safely`, `worktree-cleanup`, `opening-a-pr`.
- **Workflow skills:** `poteto-mode` (router, read first), `how`, `why`, `architect`, `arena`, `swarm`, `interrogate`, `tdd`, `unslop`, `reflect`, `correct`, `figure-it-out`, `show-me-your-work`, `teach`, `technical-writing`, `typescript-best-practices`, `automate-me`, `benchmark-checklist`, `blast-radius`, `bro`, `create-verification-skill`, `maintain-verification-skill`, `make-bot-ui`, `no-comments`, `poteto-help`, `recall`, `ketchup`.
- **Principles (all in the same pile):** `prove-it-works`, `test-behavior-not-implementation`, `subtract-before-you-add`, `never-block-on-the-human`, `outcome-oriented-execution`, `sequence-verifiable-units`, `fix-root-causes`, `exhaust-the-design-space`, `attack-the-premise`, `foundational-thinking`, `redesign-from-first-principles`, `laziness-protocol`, `model-the-domain`, `boundary-discipline`, `type-system-discipline`, `make-operations-idempotent`, `migrate-callers-then-delete-legacy-apis`, `separate-before-serializing-shared-state`, `minimize-reader-load`, `experience-first`, `explain-the-number`, `guard-the-context-window`, `build-the-lever`, `encode-lessons-in-structure`.
- **Fallback:** ECC orchestration skills (`orch-add-feature`, `orch-fix-defect`, `plan-orchestrate`) for structure; ECC gives the plan, pstack gives the execution.
- **When NOT to use:** do not use `setup-pstack` (single model here, not applicable). Do not run a playbook inside a delegate. Do not use pstack as a substitute for reading the domain skill first — pstack tells you how to work, not what good UI or a correct API looks like.

## 2. ECC — 314 skills + 1 extra, kept together, reference only

- **Location:** `~/workspace/build-anything/ECC/` (v2.2.3). Skills at `skills/`, agents at `agents/`, commands at `commands/`.
- **What it is:** "Agent harness operating system". 314 skills, 71 agents, 98 commands. Built for Claude Code. Muse is NOT a listed supported harness. **Not installed for Muse. Install script NOT run. Do not copy wholesale.**
- **How to use here:** route by path, read the one named skill or agent file, adapt its pattern to Muse (`ecc:agent` → `subagent.spawn` with the agent file path in the brief). Leave the clone untouched.
- **Primary for:** structure — plan before execute, agent-first delegation, TDD, security-first review, immutability, per-language reviewers and patterns.
- **Sub-piles (inside ECC only):**
  - **Agent workflow, orchestration & rigour (31):** `orch-add-feature`, `orch-build-mvp`, `orch-change-feature`, `orch-fix-defect`, `orch-pipeline`, `orch-refine-code`, `plan-canvas`, `plan-orchestrate`, `team-agent-orchestration`, `autonomous-loops`, `council`, `git-workflow`, `mle-workflow`, `dmux-workflows`. Primary for planning and orchestration structure. Fallback: pstack `multi-phase-plan` / `orchestrate`.
  - **Backend, frameworks & engineering patterns (184):** `backend-patterns`, `api-design`, `database-migrations`, `postgres-patterns`, `mysql-patterns`, `redis-patterns`, `python-patterns`, `fastapi-patterns`, `django-patterns`, `laravel-patterns`, `springboot-patterns`, `golang-patterns`, `rust-patterns`, `kotlin-patterns`, `typescript-patterns`, `react-patterns`, `dotnet-patterns`, `deployment-patterns`, `docker-patterns`, `kubernetes-patterns`, `hexagonal-architecture`, `contract-first`, `architecture-decision-records`, `coding-standards`, and the per-language pattern / testing / security skills. Primary for backend and API design. Fallback: pstack `architect`.
  - **Frontend & web dev (26, ECC reference):** `frontend-patterns`, `frontend-a11y`, `frontend-design-direction`, `react-patterns`, `vue-patterns`, `angular-developer`, `nextjs-turbopack`, `vite-patterns`, `swiftui-patterns`, `liquid-glass-design`, `motion-foundations`, `motion-advanced`, `motion-patterns`, `design-system`, `taste`, `taste-application`, `taste-distillation`. Primary for frontend patterns only when the UI bundles below do not cover it. Fallback: `local-skills` / `local-emil-design-eng`. When NOT to use: do not use ECC `taste*` as a substitute for the jakubkrehel / emil UI review — the UI bundles are primary for UI.
  - **Testing, QA & debugging (35):** `tdd-workflow`, `e2e-testing`, `verification-loop`, `eval-harness`, `benchmark-methodology`, `browser-qa`, plus per-language `*-testing`, `*-tdd`, `*-verification`. Primary for test structure and coverage checks. Fallback: pstack `tdd`.
  - **Security, recon & audit, defensive only (19):** `security-review`, `security-scan`, `security-bounty-hunter`, `agent-security-hardening`, `production-audit`, `repo-scan`, `workspace-surface-audit`, plus per-framework `*-security`. Primary for defensive review. Fallback: `security-audit` skill. When NOT to use: never for offensive work; see Exclusions.
  - **Research, writing, content & business (15):** `deep-research`, `article-writing`, `market-research`, `content-engine`, `seo`, `marketing-campaign`, `investor-materials`, `investor-outreach`, `brand-discovery`, `brand-voice`. Primary for research and business content. Fallback: pstack `how` / `why` / `technical-writing`.
  - **Video, media & image (4, ECC reference):** `video-editing`, `fal-ai-media`, `manim-video`, `videodb`. Primary only as reference. Fallback and actual primary: `claude-video-studio`. When NOT to use: do not use ECC video skills to build a video; use `claude-video-studio`.
- **Extra:** `ecc-conventions` (in `.agents/skills/` only, not in `skills/`).
- **When NOT to use ECC at all:** ECC hooks, slash commands, MCP configs assuming Claude Code, ECC Pro / hosted parts, and anything that requires running its install script. ECC agents are patterns to read, not commands to invoke.

## 3. designer-skills — 111 skills, kept together

- **Location:** `~/workspace/ui-skills/designer-skills/`
- **What it is:** Owl-Listener/designer-skills. UI / UX design knowledge, in 9 groups: `design-ops` (9), `design-research` (14), `design-systems` (11), `designer-toolkit` (7), `interaction-design` (22), `prototyping-testing` (10), `ui-design` (19), `ux-strategy` (12), `visual-critique` (7).
- **Primary for:** deep UI knowledge — a specific law, pattern, or audit (e.g. `design-qa-checklist`, `fitts-law`, `color-system`, `typography-scale`, `accessibility-audit`, `form-design`, `onboarding-design`).
- **Fallback:** `local-skills` `better-interface` for a whole-screen review; `local-emil-design-eng` for polish.
- **When NOT to use:** do not read the whole 111. Read the one sub-skill the task names. Do not use it as a substitute for building — it is knowledge, not a build procedure.

## 4. jakubkrehel/skills — 13 skills, kept together

- **Location:** `~/workspace/skills/skills/skills/`, adapter `~/workspace/custom-skills/local-skills/` (entry `local-skills/SKILL.md`)
- **What it is:** Interface review bundle. Domain skills: `better-accessibility`, `better-colors`, `better-interface`, `better-layout`, `better-typography`, `better-ui`, `better-writing`. Verb skills: `build-design`, `explain-interface`, `interface-review`, `variant`, `break`, `state-machine`.
- **Primary for:** any whole-screen or whole-flow UI review — send it to `better-interface` first; it routes to every domain skill.
- **Fallback:** designer-skills for a single deep topic; `local-emil-design-eng` for polish.
- **When NOT to use — user-invoked only:** `interface-review`, `variant`, `break`, `state-machine`, `explain-interface` are user-invoked. Never auto-fire them. Ask the user to run them. `better-interface` cannot start `interface-review`.

## 5. emilkowalski/skills — 17 skills, kept together

- **Location:** `~/workspace/ui-skills/emil-skills/skills/`, installed copy `~/workspace/skills/emil-design-eng/`, adapter `~/workspace/custom-skills/local-emil-design-eng/`
- **What it is:** Emil Kowalski design engineering: `emil-design-eng`, `apple-design`, `animate`, `animate-expo`, `animation-performance`, `animation-vocabulary`, `choreograph`, `find-animation-opportunities`, `improve-animations`, `review-animations`, `remove-animations`, `break-ui`, `ask-sonner`, `pick-ui-library`, `prototype`, `mobile-native`, `write-swift`.
- **Primary for:** UI polish, animation decisions, and the invisible details that make software feel great. Also `apple-design-skill` (`~/workspace/custom-skills/local-apple-design-skill/`) for Apple HIG review.
- **Fallback:** `local-skills` for a full review; `local-animate` / `local-accessible-animation` for motion specifics.
- **When NOT to use:** do not use it as a full accessibility or layout audit — route those to `better-accessibility` / `better-layout`.

## 6. iart-ai/web-animation-skills — 4 skills, kept together

- **Location:** `~/workspace/skills/` (`micro-interaction`, `ascii-animation`, `accessible-animation`, `animate`), adapters `~/workspace/custom-skills/local-*`
- **Primary for:** web animation — micro-interactions, ASCII animation, accessible / reduced-motion animation, building animations.
- **Fallback:** `local-12-principles-of-animation`, `~/workspace/skills/blueprint-animation/`, emil `animate` / `choreograph`.
- **When NOT to use:** do not use animation to hide a broken interaction. Fix the interaction first (ECC / pstack), then animate.

## 7. ARTEX — 10 skills, EXCLUDED from the global harness

- **Location:** `~/workspace/Github/ARTEX/skills/`
- **Skills:** `api-recon`, `api-security`, `bbot-recon`, `codeaudit`, `edr-bypass-re`, `patch-diff`, `php2shell`, `playwright-cli`, `rea`, `scopesentry`.
- **Status:** excluded, whole directory. Offensive / recon work is not in the harness. Defensive review uses ECC `security-review` and `security-audit` only. Listed here only so the exclusion is explicit and auditable.

## 8. Coding / Crazy_Wallpaper .agents set — 13 unique skills

- **Location:** `~/workspace/Coding/.agents/skills/`, copied into Crazy_Wallpaper, IND-SepakTraw, Lamazon, Portfolio2, Uniminute_Web_Only.
- **Skills:** `brandkit`, `design-taste-frontend`, `design-taste-frontend-v1`, `full-output-enforcement`, `gpt-taste`, `high-end-visual-design`, `image-to-code`, `imagegen-frontend-mobile`, `imagegen-frontend-web`, `industrial-brutalist-ui`, `minimalist-ui`, `redesign-existing-projects`, `stitch-design-taste`. (`better-typography`, `better-ui`, `shadcn`, `impeccable` also live there, but are already counted under their home bundles.)
- **Primary for:** taste / visual-direction work on those projects.
- **Fallback:** `local-skills` / `local-emil-design-eng`.
- **When NOT to use:** do not copy this set into a new project wholesale. New projects get symlinks to the central bundles via the bootstrap (see `~/workspace/harness/README.md`), not copies of this set.

## 9. fun2 .agents set — 6 skills

- **Location:** `~/workspace/fun2/.agents/skills/`
- **Skills:** `brainstorming`, `browser`, `figma`, `figma-implement-design`, `systematic-debugging`, `writing-plans`.
- **Primary for:** planning and debugging inside fun2-style work.
- **Fallback:** pstack `how` / `why` / `figure-it-out` for investigation; pstack `bug-fix` for debugging.

## 10. Astryx — Meta design system, 1 adapter skill, 174 components

- **Location:** repo `~/workspace/ui-skills/astryx/` (HEAD `d0ab3cb2`, 638M, untouched), adapter `~/workspace/custom-skills/local-astryx/SKILL.md`, installed copy `~/workspace/skills/astryx/SKILL.md`
- **What it is:** Meta's open-source design system, Beta, MIT. React 19+, StyleX (no build plugin for consumers), TypeScript. 174 components, 7 themes (`neutral`, `butter`, `chocolate`, `matcha`, `stone`, `gothic`, `y2k`), page templates, agent-friendly CLI (`astryx docs`, `component`, `template`, `swizzle`, `upgrade`). Packages `@astryxdesign/core` 0.7.12, `@astryxdesign/cli` 0.7.12.
- **Primary for:** a React app that should use a full Meta design system — install `@astryxdesign/core` + a theme + `@stylexjs/stylex` in the consumer project, run the published CLI (`npx @astryxdesign/cli`, unscoped `astryx` is an unrelated package), read `astryx component <Name> --dense` before using any component.
- **Fallback:** `local-skills` for a UI review, `shadcn` for single components.
- **When NOT to use:** do not use the repo-checkout CLI without dependencies (it will not run); use the published CLI in the consumer project. Do not use `@canary` `vega`/`charts` without the user's word. Live-browser look at a built Astryx UI is UNVERIFIED.

## 11. OpenSourceUI — copy-paste React components, 1 adapter skill, 200+ components

- **Location:** repo `~/workspace/ui-skills/opensourceui/` (HEAD `892f486`, 12M, untouched), adapter `~/workspace/custom-skills/local-opensourceui/SKILL.md`, installed copy `~/workspace/skills/opensourceui/SKILL.md`
- **What it is:** Bidyut Kundu, MIT. Copy-paste React / Next.js UI library + showcase + agent skill kit, not an npm package. Next.js 16, React 19, TypeScript, Tailwind v4, `cn()` from `clsx` + `tailwind-merge`, `lucide-react`. 210 `.tsx` files across 32 folders; biggest: widgets (27), background-gradient (26), buttons (22), inputs (14). Design: paper-white, ink `#171717`, hairline borders, Instrument Serif / Geist, no purple / gradients / glassmorphism in site chrome.
- **Primary for:** picking a single ready component to copy into a React/Next project — search upstream `references/catalog.md`, copy the component file + `lib/cn.ts` + icons, adapt `@/` imports, keep `"use client"` where present.
- **Fallback:** `shadcn`, `local-prototyper-ui`.
- **When NOT to use:** do not install it as a package (there is none). Full build / test gate UNVERIFIED — upstream `npm run verify` was not run, and a copied component in a real target project was not live-browser checked.

## 12. PanelUI — React Native + web, 4 own skills, kept together

- **Location:** repo `~/workspace/ui-skills/PanelUI/` (HEAD `7f5b59a`, 255M, untouched), adapter `~/workspace/custom-skills/local-panelui/SKILL.md`, installed copy `~/workspace/skills/PanelUI/SKILL.md`
- **What it is:** Khalid Abdi, MIT. React + React Native. Native: `panelui-native` 1.3.0, 143 accessible typed modules for Expo (Tailwind v4 via Uniwind, Reanimated 4, pure TypeScript, Expo Go). Web: `panelui-web` 0.15.0, 79 files in `skills/panelui-web/components/`, shadcn/ui tokens + Tailwind v4. CLI: `panelui-cli` 0.8.0 (`init`, `add`, `remove`, `update`, `doctor`, `diff`, `patch`, `mcp`). Own skills: `panelui`, `panelui-web`, `apparatus` (interactive isometric explainers), `logo-maker`.
- **Primary for:** Expo / React Native UI — pick native first; for web, pick `panelui-web`. Read the owning sub-skill + `components.md` + the component file before use. Colour is a role, never a value.
- **Fallback:** `local-emil-design-eng`, `local-apple-design-skill` for mobile-native polish.
- **When NOT to use:** `panelui-cli mcp` has no Muse attach — read the skill files directly. CLI tests were 80 pass / 2 fail (workspace packages not linked without `npm install`, not a code defect). No live-browser, Expo Go, or real-device run yet — UNVERIFIED.

## 13. Standalone singles — segregated by what they do

- **UI / UX design:** `taste-skill` (Leonxlnx), `impeccable` (pbakaus), `ui-ux-pro-max-skill` (nextlevelbuilder — real entry is `~/workspace/ui-skills/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/SKILL.md`; there is no `SKILL.md` at the repo root), `apple-design-skill`, `interface_polish` (locally created). Primary: use the one the task names; fallback `local-skills`.
- **Figma, components & design systems:** `shadcn`, `component-contracts-figma` (`cc-figma-component`, `cc-figma-tokens`), `prototyper-ui` (adapter `local-prototyper-ui`). Primary for Figma-to-code and component contracts. Fallback: `local-skills` `build-design`.
- **Animation & motion:** `12-principles-of-animation`, `blueprint-animation`, `design-motion-principles`, `motion_design` (locally created). Primary: the named one. Fallback: web-animation pile.
- **Video, media & image:** `claude-video-studio` (`~/workspace/Video/claude-video-2/SKILL.md` — 21 looks, 5 questions, 3 stills, MP4 render), `pixelfx`. Primary for video: `claude-video-studio`, always. Fallback: ECC `video-editing` as reference only.
- **Illustration & diagrams:** `anatomy` (`~/workspace/Github/anatomy/SKILL.md` — isometric SVG figures). Primary for explanatory diagrams. Fallback: none in the bundles.
- **Security, recon & audit, defensive only:** `security-audit` (`~/workspace/Github/security-audit-skill/skills/security-audit/`). Primary for a defensive audit. Fallback: ECC `security-review`.
- **Game dev & assets:** `free_game_asset_sourcing`, `generated_sprite_verification` (both locally created). Primary for sourcing free assets with a verified licence and for verifying generated sprites before integrating. Fallback: ECC `blender-motion-state-inspection` as reference only.
- **Agent workflow & rigour, locally created:** `resilient_long_runs`, `recovered-skill-notes`. Primary for long background work that must survive restarts. Fallback: pstack `autonomous-run` / `orchestrate`.

## Cross-pile connections — how the piles talk to each other

- **New feature:** ECC structure (`orch-add-feature` / `plan-orchestrate`) → pstack `feature` playbook → domain primary (UI: `local-skills`; backend: ECC language pattern) → pstack `tdd` → ECC `security-review` → verify → report.
- **Bug fix:** pstack `bug-fix` → ECC `orch-fix-defect` for structure if large → domain primary → verify with a regression test → report.
- **UI + backend in one task:** split by layer. UI delegate reads `local-skills` first; backend delegate reads the ECC language pattern first; both follow the same pstack playbook and todo list. Never let one delegate invent the other layer's rules.
- **Review:** `better-interface` (model-invoked) → domain skills → designer-skills for a deep topic → user-invoked skills only if the user runs them.
- **Video:** `claude-video-studio` owns the whole flow (look → questions → stills → render). Do not route video through UI or backend piles.
- **Research → build:** ECC `deep-research` / pstack `how` / `why` first, then the feature flow above. Research does not authorise building beyond inspection without the user's choice.

## Bundle locations, quick reference

| Bundle | Location |
|---|---|
| global-harness | `~/workspace/custom-skills/global-harness/` |
| harness bootstrap | `~/workspace/harness/` |
| ECC (reference only) | `~/workspace/build-anything/ECC/` |
| pstack | `~/workspace/skills/pstack/`, adapter `~/workspace/custom-skills/local-pstack/` |
| jakubkrehel/skills | `~/workspace/skills/skills/skills/`, adapter `~/workspace/custom-skills/local-skills/` |
| emilkowalski/skills | `~/workspace/ui-skills/emil-skills/`, adapter `~/workspace/custom-skills/local-emil-design-eng/` |
| designer-skills | `~/workspace/ui-skills/designer-skills/` |
| web-animation | `~/workspace/skills/` (`micro-interaction`, `ascii-animation`, `accessible-animation`, `animate`) |
| claude-video-studio | `~/workspace/Video/claude-video-2/` |
| inventory | `~/workspace/your_files/skills-by-what-they-do.md` |
| Astryx | `~/workspace/ui-skills/astryx/`, adapter `~/workspace/custom-skills/local-astryx/` |
| OpenSourceUI | `~/workspace/ui-skills/opensourceui/`, adapter `~/workspace/custom-skills/local-opensourceui/` |
| PanelUI | `~/workspace/ui-skills/PanelUI/`, adapter `~/workspace/custom-skills/local-panelui/` |
