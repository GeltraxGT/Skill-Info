# Global Harness — Phase 1 verification (2026-11-09)

## What was checked

1. **skill_search:** `muse.skill_search` for "global harness ECC pstack", "global agent harness new project", and "ECC pstack harness router" all returned `global_harness` (`~/workspace/custom-skills/global-harness/SKILL.md`) as the top hit.
2. **Bootstrap:** `~/workspace/harness/bootstrap-new-project.sh test-harness-demo` created `~/workspace/test-harness-demo/` with `assets/`, `exports/`, `renders/`, `scripts/`, `README.md`, `AGENTS.md`. Linked 17 symlinks, skipped 0, broken links 0 (`find .agents/skills/ -xtype l` = 0). No ECC link, no ARTEX link.
3. **End-to-end routing check on the dummy project:** followed the harness routing table — UI routed to `local-skills` (`better-interface`), backend routed to ECC `skills/backend-patterns/` (read-only, by path) with pstack `feature` playbook structure. Built a tiny demo: `index.html` (counter button) + `scripts/server.py` (Python stdlib, `/api/health`).
   - Static checks (`scripts/test_demo.py`): PASS — UI file, harness files, and `local-skills` / `local-pstack` symlinks all resolve.
   - Live server: `GET /api/health` → `{"ok": true, "service": "harness-demo"}` HTTP 200. `GET /index.html` → HTTP 200.
4. **Untouched:** `git status --porcelain` in `~/workspace/build-anything/ECC/` was clean after the run. No ECC install script run, no files copied into ECC or pstack, nothing pushed to GitHub.

## What passed / what is UNVERIFIED

- PASS: skill discovery, bootstrap creation, symlink resolution, AGENTS.md content, static checks, backend health endpoint, index serving.
- UNVERIFIED: live-browser look at the demo page (never loaded in a real browser), real-hardware feel, and the full pstack `feature` playbook run end-to-end (the demo used its structure, not a full playbook run). A full ECC skill-by-skill adaptation was not attempted — Phase 2.

## Dummy project

`~/workspace/test-harness-demo/` was left in place for inspection (88K). Delete it with the trash flow when no longer needed; it is not a real project.
