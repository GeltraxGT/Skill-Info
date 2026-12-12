# Resilient Long Runs

- Design every long job for an unreliable VM.

- Expect replacements and service restarts to kill long sessions without warning.

- Make an interruption cost minutes instead of hours.

## Chunk the work into checkpointed passes

- Split any job longer than a few minutes into passes that each finish in minutes.

- Write each pass result to disk as you go.

- Treat files as the checkpoint.

- Do not treat chat text as the checkpoint.

- Make each pass idempotent.

- Re-run a pass by skipping finished units and resuming from the checkpoint file.

- Keep the checkpoint next to the output it describes.

- Prefer several short passes over one long run.

- Split capture from analysis when screenshots or renders make a run long.

- Avoid letting heavy steps make a run long enough to be killed.

## Check before you rerun

- Inspect what a background run produced on disk before relaunching it.

- Resume from the checkpoint when output exists.

- Distinguish a hang from a kill.

- Treat no output with the process alive as a hang.

- Kill a hung run and switch approach.

- Treat output that stops mid-stream with the session gone as a VM replacement.

- Resume after a VM replacement and do not redesign.

- Never replay a whole write blindly when part of it already landed.

- Reconcile created artifacts first and then continue.

- Verify any external side effect against its remote source before reporting it done.

- Treat a local commit, a started background process, or a log line as not proof a push, upload, or post landed.

- Check the remote state directly and report that result.

## Size timeouts to the job

- Never wrap a long step in a short timeout.

- Treat a timeout that fires mid-work as a wasted run, not as a failure of the work itself.

- Run genuinely long steps in the background without a kill cap.

- Poll for the checkpoint file instead of watching the process.

## Keep every fleet stoppable

- Track parallel workers handles in one place.

- Stop all workers on a single stop command.

- Report Done, In progress, and Left for each worker when halted.

- Relaunch nothing until told.

- Report Done, In progress, and Left unprompted during long silent runs.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- For rigorous multi-step engineering with delegation checklists, run local-pstack (poteto-mode) underneath these execution rules.

- For work that must run on a schedule rather than now, use cron with an idempotent body instead of a long-lived session.
