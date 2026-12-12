---
name: global-harness
description: Global agent harness for any new project or workspace. ECC first, then pstack, intelligently routing UI, backend, testing, security review, video, game assets, research and writing work to the right downloaded skill bundle. Use when starting a new project, creating a workspace, or when a task spans UI and backend and you need to know which skill to read first, how to delegate, and how to verify before reporting PASS.
---

# Global Harness

Entry router for every project. It does not contain the domain knowledge itself. It decides, in order, what to read, who does it, and what counts as done. Read `ROUTING.md` beside this file for the full index. The full segregated inventory is `~/workspace/your_files/skills-by-what-they-do.md` (567 distinct skills).

## Precedence: ECC first, then pstack

ECC gives structure. pstack gives execution rigour inside that structure. Where they conflict, ECC structure wins; pstack execution wins inside that structure.

- **ECC (structure):** plan before execute, agent-first delegation, test-driven development, security-first review, immutability. Source is a reference clone only: `~/workspace/build-anything/ECC/` (v2.2.3, 314 skills, 71 agents, 98 commands, built for Claude Code). Muse is NOT a listed supported harness for ECC. ECC was NOT installed for Muse. Its install script was NOT run. Do not copy its 314 skills wholesale. Route to it by path, read the one named skill or agent file, adapt its pattern to Muse, and leave the clone untouched.
- **pstack (execution):** prove-it-works, test-behavior-not-implementation, subtract-before-you-add, never-block-on-the-human, outcome-oriented execution, sequence-verifiable-units, fix-root-causes. Source: `~/workspace/skills/pstack/` (v0.15.21, 52 skills, 23 playbooks), Muse adapter `~/workspace/custom-skills/local-pstack/SKILL.md`. Read `skills/poteto-mode/SKILL.md` in full at the start of a rigorous task, then follow the matching playbook.

## Conflicts, flagged and resolved

1. **ECC 80% coverage mandatory vs pstack test-behavior-not-implementation.** Coverage is a check, not the goal. Write behaviour tests first (pstack). Report actual coverage. 80% is the ECC aspiration for backend code; it is not a gate for a small UI demo, prototype, or one-off script. Never pad tests to hit a number.
2. **ECC agent-first delegation vs pstack guard-the-context-window / laziness-protocol.** Delegate only when work is parallel and independent, or when a delegate holds costly local state (checkout, uncommitted changes, running process). Otherwise do it directly. One delegate per coherent scope, consolidated report back. Do not spawn a fleet for a one-file edit.
3. **ECC plan-before-execute vs pstack never-block-on-the-human.** Plan in a todo list first, then execute without waiting for approval on work already delegated. Ask only genuine product or preference calls, via options. A question whose answer is observable by running something is a prototype, not a question.
4. **ECC immutability / many small files vs pstack subtract-before-you-add.** Subtract first. New files only when the change genuinely needs them. Prefer editing the existing file.
5. **ECC slash commands / hooks / `ecc:agent` names vs Muse.** There are no `ecc:` commands here. An ECC agent maps to `subagent.spawn` with a brief that names the ECC agent file by absolute path and tells the delegate to read it in full before working. ECC hooks, MCP configs, and Claude-Code-only commands have no Muse equivalent and are excluded.
6. **pstack model routing / `/setup-pstack` vs Muse.** Single model here. Skip setup-pstack. Note it as not applicable if asked.
7. **pstack reply style vs ECC conventional commits.** Both hold: short declarative replies, evidence or a label (measured / inferred / guess) for every claim, and conventional commit messages (`feat:`, `fix:`, `docs:`, `test:`, `chore:`, `perf:`, `ci:`) when committing.

## How to run any task

1. Classify the task with the routing table below. Read the primary skill in full before acting. Read the fallback only if the primary does not fit.
2. Make a todo list. First item is the plan (ECC). Then the pstack playbook steps for that task type, copied verbatim; a skipped step stays listed with `skip: <reason>`.
3. Delegate by scope (see Delegation). Do the work slice by slice, verifying each slice.
4. Verify before reporting. Build and run the real tests. Report Done / In progress / Left. Mark anything headless-only or untested on real hardware as UNVERIFIED, never PASS.
5. Commit slice by slice or feature by feature when the user says push in that run. Never push on your own word. Never delete a GitHub repo. Local deletions go to recoverable trash first.

## Routing table

| Task | Read first | Then / fallback | Playbook |
|---|---|---|---|
| New project / workspace | This skill + `~/workspace/harness/bootstrap-new-project.sh` | `ROUTING.md` | pstack feature / prototype |
| New feature | ECC `skills/orch-add-feature/` or `skills/plan-orchestrate/` (read-only, by path) + pstack `feature` | ECC `skills/api-design/` or `skills/frontend-patterns/` for the layer | pstack feature |
| Bug fix | pstack `bug-fix` | ECC `skills/orch-fix-defect/` | pstack bug-fix |
| Refactor | pstack `refactoring` | ECC `skills/orch-refine-code/` | pstack refactoring |
| UI / frontend, build a screen | `~/workspace/custom-skills/local-skills/` (`better-interface` routes the 13 jakubkrehel skills) | `local-emil-design-eng`, `local-apple-design-skill`, `~/workspace/ui-skills/designer-skills/` (read the one sub-skill, not the whole 111) | pstack visual-parity / prototype |
| UI polish / feel | `~/workspace/custom-skills/interface_polish/` | `local-emil-design-eng`, `local-make-interfaces-feel-better` | pstack visual-parity |
| UI review / audit | `local-skills` `better-interface` (model-invoked) | designer-skills `design-qa-checklist` | pstack investigation |
| Backend / API | ECC `skills/backend-patterns/` or the language pattern (`python-patterns`, `fastapi-patterns`, `django-patterns`, `springboot-patterns`, `golang-patterns`, `rust-patterns`, etc., read-only by path) | pstack `architect` | pstack feature |
| Database / migrations | ECC `skills/database-migrations/`, `skills/postgres-patterns/` or `skills/mysql-patterns/` | pstack `architect` | pstack feature |
| Testing / QA | pstack `tdd` | ECC `skills/tdd-workflow/`, `skills/e2e-testing/`, `skills/verification-loop/` | pstack feature / bug-fix |
| Security review, defensive only | ECC `skills/security-review/` (read-only, by path) | `~/workspace/Github/security-audit-skill/skills/security-audit/` | pstack investigation |
| Performance | pstack `perf-issue` | ECC `skills/benchmark-methodology/` | pstack perf-issue |
| Animation / motion | `local-animate`, `local-accessible-animation`, `local-12-principles-of-animation` | `~/workspace/skills/animate/`, `~/workspace/skills/blueprint-animation/` | pstack prototype |
| Video / motion graphics | `~/workspace/Video/claude-video-2/SKILL.md` (`claude-video-studio`: 21 looks, 5 questions, 3 stills) | ECC `skills/video-editing/` (reference only) | pstack prototype |
| Game assets / sprites | `~/workspace/custom-skills/free_game_asset_sourcing/`, `generated_sprite_verification/` | ECC `skills/blender-motion-state-inspection/` (reference only) | pstack prototype |
| Research / writing / content | ECC `skills/deep-research/`, `skills/article-writing/`, `skills/market-research/` (read-only, by path) | pstack `how`, `why`, `technical-writing`, `unslop` | pstack investigation |
| Figma / components | `~/workspace/custom-skills/local-component-contracts-figma/` | `local-prototyper-ui`, `~/workspace/skills/shadcn/` | pstack build-design via local-skills |
| React design system, Meta | `~/workspace/custom-skills/local-astryx/` — Astryx, 174 components, 7 themes | `local-skills`, `shadcn` | pstack feature |
| React copy-paste components | `~/workspace/custom-skills/local-opensourceui/` — OpenSourceUI, 200+ components, copy the file + `lib/cn.ts` | `shadcn`, `local-prototyper-ui` | pstack feature |
| React Native / web components | `~/workspace/custom-skills/local-panelui/` — PanelUI: native 143 modules (Expo) or web 79 files (shadcn tokens); pick native vs web first | `local-emil-design-eng`, `local-apple-design-skill` | pstack feature |
| Illustration / diagrams | `~/workspace/Github/anatomy/SKILL.md` | — | pstack prototype |
| Long / multi-phase work | pstack `multi-phase-plan`, `orchestrate` | ECC `skills/plan-orchestrate/` | pstack multi-phase-plan |
| Stuck / unknown subsystem | pstack `how`, `why`, `figure-it-out` | ECC `skills/code-tour/`, `skills/codebase-onboarding/` | pstack investigation |

## Delegation

- ECC agent name → `subagent.spawn`, brief starts with the absolute ECC agent path (e.g. `~/workspace/build-anything/ECC/agents/planner.md`) and instructs the delegate to read it in full first. Never run a playbook inside a delegate; the receiving chat owns it.
- pstack delegate → `subagent.spawn`, brief starts with `~/workspace/custom-skills/local-pstack/agents/poteto-agent.md` plus the absolute poteto-mode path, which the delegate must read in full before working. Routed workflow skills (`how`, `why`, `interrogate`, `reflect`, `swarm`) name their own delegate wrapper; respect the skill.
- Give new work to a fresh delegate with consolidated scope. Resume one only when it holds costly local state.
- Parallel only for independent work. Report in aggregate. Keep every fleet stoppable at a single word: the user's `stop it.` halts all background workers immediately, with no relaunch until the next instruction.

## Verification rules

- Build passes, tests pass, with the actual numbers. A claim without evidence is a guess; label it.
- Headless verification proves correctness, never feel. Frame rate, parry feel, animation feel, and live-browser look are UNVERIFIED until checked on real hardware / in a real browser.
- AI illustrations are credited as illustrations everywhere, never presented as real photos. Supplied lyrics / supplied footage stay authoritative. No AI-generated frames of a real person in supplied footage.
- Do not claim a skill is installed for Muse when it is only a reference clone (ECC), or a Claude-Code-only skill with no Muse equivalent.

## User-invoked only — never auto-fire

jakubkrehel `interface-review`, `variant`, `break`, `state-machine`, `explain-interface` are user-invoked. The harness must ask the user to run them, never start one on their behalf. `better-interface` may route to the domain skills, but it cannot start `interface-review`.

## Exclusions — not in the global harness

- **ARTEX offensive / recon skills, all of them:** `edr-bypass-re`, `php2shell`, `api-recon`, `bbot-recon`, `scopesentry`, `rea`, `patch-diff`, `codeaudit`, `api-security`, `playwright-cli`. The whole `~/workspace/Github/ARTEX/skills/` directory is excluded. Defensive review uses ECC `security-review` and `security-audit` only.
- **ECC Pro / hosted parts:** any paid ECC Pro GitHub App, hosted ECC, and ECC install script. Never run ECC's install script.
- **Claude-Code-only with no Muse equivalent:** ECC hooks, ECC slash commands (`commands/`), ECC MCP configs that assume Claude Code, pstack `/setup-pstack` model routing, pstack `deslop` / `control-cli` / `control-ui` (use `unslop` + live browser tools instead), Cursor-only Benny automations (dormant unless the user asks).
- **Not skills:** `Campfire_Cooking/Content/skills/skills.json` is the game's in-world skill system, not an agent skill.

## Where things live

- Global harness: `~/workspace/custom-skills/global-harness/` (`SKILL.md`, `ROUTING.md`)
- Bootstrap: `~/workspace/harness/bootstrap-new-project.sh`, `~/workspace/harness/README.md`
- ECC reference: `~/workspace/build-anything/ECC/` — read-only, never modify
- pstack: `~/workspace/skills/pstack/`, adapter `~/workspace/custom-skills/local-pstack/`
- UI central: `~/workspace/custom-skills/local-skills/`, `local-emil-design-eng/`, `local-apple-design-skill/`, `~/workspace/ui-skills/designer-skills/`
- Component libraries, Muse-adapted: `local-astryx/` (Meta Astryx, React), `local-opensourceui/` (copy-paste React), `local-panelui/` (PanelUI native + web)
- Inventory: `~/workspace/your_files/skills-by-what-they-do.md`
