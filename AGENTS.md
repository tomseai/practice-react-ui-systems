# Agent guidance - practice-react-ui-systems

Source of truth: `docs/project-plan.md` (imported below).
Project plan, work log, and per-feature logs are committed under `docs/`; private agent memory lives in gitignored `hidden/agent-context.md`.

## Logging discipline

After every git commit:
- Update or create `docs/logs/<feature>.md` (detail: what changed, decisions, open questions)
- Update `docs/work-log.md` (current state header + index pointer)

New feature/phase = new log file + new index entry.

## Drill and verification discipline

Default bug-kata flow is strict:
- Prepare commit: add broken repro + failing Playwright test, keep the focused drill spec red, and stop for user diagnosis.
- Fix commit: only after user diagnosis or concrete user direction, apply the fix, make the focused spec green, update `notes/ui-bug-catalog.md`, update logs, and commit.
- Do not combine prepare and fix in one commit.
- Commit names must follow `phase c: prepare <drill name> drill` and `phase c: fix <drill name> drill` during Phase C.
- Do not write "after user diagnosis" unless the user actually diagnosed it in the chat.

Verification order:
- Use `pnpm.cmd run build`, `pnpm.cmd run lint`, focused Playwright specs, and relevant baseline Playwright specs as the primary proof.
- Browser/DevTools checks are optional smoke checks, not the main workflow. Do not spend time bouncing between Browser, DevTools, Node REPL, screenshots, temp logs, and escalated dev servers when Playwright already proves the behavior.
- If browser tooling cannot connect after one or two attempts, stop chasing it and report the Playwright/build verification instead.
- Do not leave dev servers running or temporary screenshots/logs in the repo unless the user explicitly requested them.

## Imports

@docs/project-plan.md
@docs/work-log.md
@hidden/agent-context.md
@tickets/AGENTS.md
