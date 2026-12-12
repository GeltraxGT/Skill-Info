---
name: pstack
description: poteto's rigorous agent workflows (pstack plugin v0.15.21). Use when the user asks for /poteto-mode, "work like poteto", rigorous engineering work, fearless parallel subagents, or names any pstack playbook (bug fix, feature, perf, hillclimb, refactor, prototype, shipping, babysit, orchestrate, eval) or skill (how, why, architect, arena, swarm, interrogate, tdd, unslop, reflect, correct, figure-it-out, show-me-your-work, create-verification-skill, technical-writing, benchmark-checklist, blast-radius, teach, recall, ketchup, bro, no-comments, automate-me, make-bot-ui).
---

# pstack (adapted for Muse)

pstack is Lauren Tan's (poteto, React core team) agent-workflow plugin: "if you want to go fast, go deep first." It turns an agent into a rigorous engineering team: 23 playbooks, ~31 workflow skills, 24 principles, 2 subagent wrappers. Full bundle lives at `~/workspace/skills/pstack/` (skills in `skills/<name>/`, agents in `agents/`, benny automations in `automations/`, the illustrated guide in `docs/guide/`). This file is the Muse adapter. The original Cursor-oriented README is `~/workspace/skills/pstack/README.md`.

## How to run it here

1. Read `~/workspace/skills/pstack/skills/poteto-mode/SKILL.md` in full at the start of the task. It is the router. Its "Bundled skills live at `../<name>/SKILL.md`" paths resolve to `~/workspace/skills/pstack/skills/<name>/SKILL.md`.
2. Match the task to a playbook (`skills/poteto-mode/playbooks/<title>.md`). Open a todo list whose first items are the playbook's steps, copied verbatim. A step you skip stays listed with `skip: <reason>`.
3. Route to sub-skills as the steps fire, reading each leaf SKILL.md (and any leaf `principle-*` skill you apply) in full before using it. Name each principle that shaped a decision and the specific choice it changed.
4. Delegates: poteto-mode says `subagent_type: "poteto-agent"`. Here that means `subagent.spawn` with a brief that starts with the wrapper at `~/workspace/skills/pstack/agents/poteto-agent.md` plus the absolute path of the poteto-mode SKILL.md, which the delegate must read in full before working. Never run the playbook inside a delegate; the receiving chat owns it. Routed workflow skills (`how`, `why`, `interrogate`, `reflect`, `swarm`) name their own delegate wrapper; respect the skill, don't override to poteto-agent. Give new work to a fresh delegate with consolidated scope (original brief + later directives + prior report); resume one only when it holds costly local state (checkout, uncommitted changes, a running process).
5. Write replies per poteto-mode's "Writing the reply": short declarative sentences, no long dashes, no mid-sentence colons (a colon before a list is fine), keep every section the playbook's reply names, frame impact for the consumer and the maintainer, every claim carries its evidence or its label (measured / inferred / guess), never fabricate a link or citation.
6. Comments rule: keep a comment only for a non-obvious *why* the code can't show. No phase-narrating comments; the assertion or log string documents the step.

## Cursor -> Muse translation

- `/poteto-mode` at task start -> read the poteto-mode SKILL.md and follow this file.
- Cursor custom mode (option+enter) -> re-read this skill + poteto-mode SKILL.md when starting a rigorous task in a fresh chat; there is no persistent mode here.
- `Task` tool with `subagent_type` -> `subagent.spawn`; `run_in_background: true` is the default here.
- Per-role model routing and `/setup-pstack` (`~/.cursor/rules/pstack-models.mdc`, grok-4.7 vs opus-5.5 panels) -> single model here. All roles run on the current model. Skip `/setup-pstack`; note it as not applicable if asked.
- `AskQuestion` -> `muse.create_options`. Classify before asking: if the answer is observable by running something, prototype it (Prototype playbook) instead of asking. Reserve questions for genuine product/preference calls.
- Cursor `/loop` for long hunts -> a spawned subagent with an explicit completion predicate, or a cron that polls a condition.
- Todo lists -> `todo.write`, one item `in_progress` at a time.
- `deslop` (cursor-team-kit) -> not installed; use `unslop` + `technical-writing` here.
- `control-cli` / `control-ui` (cursor-team-kit) for driving surfaces -> use the live browser tools and `muse.exec` here; reproduce bugs on the real surface yourself.
- `create-skill` (Cursor built-in) -> the workspace `skill_creator` skill.
- Cursor built-in `/babysit` -> the pstack Babysit playbook supersedes it for PR-status requests.
- Bugbot / agentic security review triage (`references/bugbot-triage.md`) -> triage review comments manually with the same skeptical posture.
- MCP discovery in the `why` skill -> `tool_search.load_tool_namespace` + `muse.skill_search`.
- `show-me-your-work` TSV decision trail -> keep it as a workspace file and commit it when stakes need an auditable record.
- `/create-verification-skill` and `/maintain-verification-skill` work here as written (they generate project-local verify skills).
- `automations/benny/` (Slack issue triage + reproduce-and-fix) is dormant by design; set up per its `FOR_AGENTS.md` only if the user asks.
- `/automate-me` drafts a personal `<name>-mode` skill from transcript history; works here, routes through pstack underneath.

## Playbooks (in skills/poteto-mode/playbooks/)

investigation, bug-fix, perf-issue, hillclimb, runtime-forensics, trace-forensics, feature, refactoring, prototype, visual-parity, authoring-a-skill, eval, babysit, shipping, autonomous-run, orchestrate, autopilot-full, autopilot-stack, session-pickup, pause-safely, multi-phase-plan, worktree-cleanup, opening-a-pr (invoked at the end of every other playbook).

## Situational skills (in skills/<name>/)

poteto-help (unsure which skill fits), how (subsystem walkthrough), why (motivation/regression history), recall (rebuild context from history), ketchup (catch up on this chat), blast-radius (what else a small change could break), architect (settle cross-boundary design first), arena (N parallel attempts, pick/graft best), swarm (N parallel workers, one report), interrogate (adversarial multi-model review), automate-me, make-bot-ui (Grok Bot dashboards), setup-pstack (not applicable here, see above), reflect (capture the recipe after a long task), correct (mine history for mistake classes, fix at the highest level), teach (actually understand a subsystem), tdd, benchmark-checklist, no-comments (strip comments pre-review via Comment Sicko), typescript-best-practices, figure-it-out (design a bespoke playbook when none fits), show-me-your-work, create-verification-skill, maintain-verification-skill, unslop, bro (plain-language restatement), technical-writing.

## Principles (in skills/principle-<name>/, indexed inline by poteto-mode)

Core: laziness-protocol, foundational-thinking, redesign-from-first-principles, attack-the-premise, subtract-before-you-add, minimize-reader-load, outcome-oriented-execution, experience-first, exhaust-the-design-space, build-the-lever. Architecture: model-the-domain, boundary-discipline, type-system-discipline, make-operations-idempotent, migrate-callers-then-delete-legacy-apis, separate-before-serializing-shared-state. Verification: prove-it-works, fix-root-causes, sequence-verifiable-units, test-behavior-not-implementation, explain-the-number. Delegation: guard-the-context-window, never-block-on-the-human. Meta: encode-lessons-in-structure.

## Notes

- poteto-mode's reply rules reinforce the house style (no em-dashes, short sentences); where they conflict with an explicit user request, the user's request wins.
- The guide at `docs/guide/` walks a first real task end to end (setup, poteto-mode, understand, design, build, verify, overnight runs, principles, recipes).
- Not bundled here on purpose: `/deslop`, `control-cli`, `control-ui` ship in the separate `cursor-team-kit` plugin; `why`'s MCP discovery and bugbot triage assume Cursor. Everything else runs.
